/** Basket store: localStorage-backed, with a tiny subscription API. */
import { findProduct, formatPrice } from '../data/products.js';

const KEY = 'pawpals-cart';
const listeners = new Set();

function read() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((line) => line && typeof line.slug === 'string')
      .map((line) => ({ slug: line.slug, qty: Math.max(1, Math.min(99, Number(line.qty) || 1)) }))
      .filter((line) => findProduct(line.slug));
  } catch {
    return [];
  }
}

let items = read();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable: keep the in-memory basket */
  }
  listeners.forEach((fn) => fn(items));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getCart() {
  return items.map((line) => ({ ...line, product: findProduct(line.slug) }));
}

export function cartCount() {
  return items.reduce((sum, line) => sum + line.qty, 0);
}

export function cartTotal() {
  return items.reduce((sum, line) => sum + (findProduct(line.slug)?.price ?? 0) * line.qty, 0);
}

export function cartTotalLabel() {
  return formatPrice(cartTotal());
}

export function addToCart(slug, qty = 1) {
  if (!findProduct(slug)) return;
  const line = items.find((entry) => entry.slug === slug);
  if (line) line.qty = Math.min(99, line.qty + qty);
  else items.push({ slug, qty: Math.min(99, Math.max(1, qty)) });
  persist();
}

export function setQty(slug, qty) {
  const line = items.find((entry) => entry.slug === slug);
  if (!line) return;
  if (qty <= 0) {
    items = items.filter((entry) => entry.slug !== slug);
  } else {
    line.qty = Math.min(99, qty);
  }
  persist();
}

export function removeFromCart(slug) {
  items = items.filter((entry) => entry.slug !== slug);
  persist();
}

export function clearCart() {
  items = [];
  persist();
}

/* Keep multiple tabs in sync. */
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY) return;
    items = read();
    listeners.forEach((fn) => fn(items));
  });
}
