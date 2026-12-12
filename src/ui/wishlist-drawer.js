/** Saved-items drawer: markup, rendering, focus handling. */
import { icons } from '../components/icons.js';
import { findProduct, formatPrice } from '../data/products.js';
import { addToCart } from '../lib/cart.js';
import { withBase } from '../lib/paths.js';
import { savedSlugs, subscribe, toggleSaved } from '../lib/wishlist.js';
import { closeCart } from './cart-drawer.js';
import { showToast } from './toast.js';

let drawer = null;
let backdrop = null;
let lastFocused = null;

function lineTemplate(product) {
  return `<li class="cart-line wishlist-line">
    <span class="cart-line__media" aria-hidden="true">
      <img src="${withBase(product.image)}" alt="" width="64" height="64" loading="lazy" />
    </span>
    <span>
      <span class="cart-line__name">${product.name}</span>
      <span class="cart-line__price">${formatPrice(product.price)}</span>
    </span>
    <span class="wishlist-line__actions">
      <button class="wishlist-line__add" type="button" data-wishlist-add="${product.slug}">Add</button>
      <button class="cart-line__remove" type="button" data-wishlist-remove="${product.slug}">Remove</button>
    </span>
  </li>`;
}

function render() {
  if (!drawer) return;
  const products = savedSlugs().map(findProduct).filter(Boolean);
  const body = drawer.querySelector('[data-wishlist-body]');
  const foot = drawer.querySelector('[data-wishlist-foot]');
  const count = products.length;

  document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
    el.textContent = String(count);
    el.hidden = count === 0;
  });
  document.querySelectorAll('[data-wishlist-open]').forEach((button) => {
    button.setAttribute('aria-label', count ? `Open saved items (${count})` : 'Open saved items');
  });

  if (!products.length) {
    body.innerHTML = `<div class="cart-empty wishlist-empty">
      ${icons.heart}
      <p>Nothing saved yet.</p>
      <p>Tap the heart on anything you like.</p>
    </div>`;
    foot.innerHTML = `<a class="btn btn--ghost btn--block" href="${withBase('/shop')}" data-link>Browse the shop</a>`;
    return;
  }

  body.innerHTML = `<ul>${products.map(lineTemplate).join('')}</ul>`;
  foot.innerHTML = `
    <a class="btn btn--primary btn--block" href="${withBase('/wishlist')}" data-link>View all saved</a>
    <a class="btn btn--ghost btn--block" href="${withBase('/shop')}" data-link>Continue shopping</a>
    <p class="field__hint">Saved on this device. No account needed.</p>`;
}

export function openWishlist() {
  if (!drawer) return;
  closeCart();
  lastFocused = document.activeElement;
  drawer.classList.add('is-open');
  backdrop.classList.add('is-open');
  drawer.removeAttribute('inert');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  drawer.querySelector('[data-wishlist-close]').focus();
}

export function closeWishlist() {
  if (!drawer) return;
  drawer.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  drawer.setAttribute('inert', '');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocused?.focus?.();
}

function trapFocus(event) {
  if (event.key === 'Escape') {
    closeWishlist();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusables = [...drawer.querySelectorAll('a[href], button:not([disabled])')];
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function initWishlistDrawer() {
  drawer = document.createElement('aside');
  drawer.className = 'cart-drawer wishlist-drawer';
  drawer.id = 'wishlist-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-labelledby', 'wishlist-title');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  drawer.innerHTML = `
    <div class="cart-drawer__head">
      <h2 id="wishlist-title">Saved items</h2>
      <button class="icon-btn" type="button" data-wishlist-close aria-label="Close saved items">${icons.close}</button>
    </div>
    <div class="cart-drawer__body" data-wishlist-body></div>
    <div class="cart-drawer__foot" data-wishlist-foot></div>`;

  backdrop = document.createElement('div');
  backdrop.className = 'cart-backdrop wishlist-backdrop';

  document.body.append(backdrop, drawer);

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-wishlist-open]')) {
      openWishlist();
      return;
    }
    if (event.target.closest('[data-wishlist-close]') || event.target === backdrop) {
      closeWishlist();
      return;
    }
    const add = event.target.closest('[data-wishlist-add]');
    if (add) {
      const product = findProduct(add.dataset.wishlistAdd);
      if (product) {
        addToCart(product.slug, 1);
        showToast(`${product.name} added to your basket`);
      }
      return;
    }
    const remove = event.target.closest('[data-wishlist-remove]');
    if (remove) {
      toggleSaved(remove.dataset.wishlistRemove);
      showToast('Removed from your saved items');
    }
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('.wishlist-drawer a[data-link]')) closeWishlist();
  });

  window.addEventListener('wishlist:close', closeWishlist);
  drawer.addEventListener('keydown', trapFocus);
  subscribe(render);
  render();
}
