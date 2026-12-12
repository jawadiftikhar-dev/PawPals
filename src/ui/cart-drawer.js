/** Global basket drawer: markup, rendering, focus handling. */
import { icons } from '../components/icons.js';
import { formatPrice } from '../data/products.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';
import {
  cartCount,
  cartTotalLabel,
  getCart,
  removeFromCart,
  setQty,
  subscribe,
} from '../lib/cart.js';

let drawer = null;
let backdrop = null;
let lastFocused = null;

function lineTemplate(line) {
  return `<li class="cart-line">
    <span class="cart-line__media" aria-hidden="true">
      <img src="${withBase(line.product.image)}" alt="" width="64" height="64" loading="lazy" />
    </span>
    <span>
      <span class="cart-line__name">${line.product.name}</span>
      <span class="cart-line__price">${formatPrice(line.product.price)} each</span>
    </span>
    <span class="cart-line__actions">
      <button class="qty-btn" type="button" data-cart-qty="${line.slug}" data-delta="-1" aria-label="One fewer ${line.product.name}">-</button>
      <span class="qty-value" aria-label="Quantity">${line.qty}</span>
      <button class="qty-btn" type="button" data-cart-qty="${line.slug}" data-delta="1" aria-label="One more ${line.product.name}">+</button>
      <button class="cart-line__remove" type="button" data-cart-remove="${line.slug}">Remove</button>
    </span>
  </li>`;
}

function render() {
  if (!drawer) return;
  const lines = getCart();
  const body = drawer.querySelector('[data-cart-body]');
  const foot = drawer.querySelector('[data-cart-foot]');
  const countEls = document.querySelectorAll('[data-cart-count]');

  countEls.forEach((el) => {
    el.textContent = cartCount();
    el.hidden = cartCount() === 0;
  });

  if (!lines.length) {
    body.innerHTML = `<div class="cart-empty">
      ${icons.paw}
      <p>Your basket is empty.</p>
      <p>Everything on the shelf is one paw away.</p>
    </div>`;
    foot.innerHTML = `<a class="btn btn--ghost btn--block" href="${withBase('/shop')}" data-link>Browse the shop</a>`;
    return;
  }

  body.innerHTML = `<ul>${lines.map(lineTemplate).join('')}</ul>`;
  foot.innerHTML = `
    <div class="cart-total"><span>Total</span><span>${cartTotalLabel()}</span></div>
    <a class="btn btn--primary btn--block" href="${withBase('/checkout')}" data-link>Checkout</a>
    <a class="btn btn--ghost btn--block" href="${withBase('/cart')}" data-link>View basket</a>
    <p class="field__hint">Pickup at the clinic is free. Local delivery is ${formatPrice(site.deliveryFee)}.</p>`;
}

export function openCart() {
  if (!drawer) return;
  window.dispatchEvent(new CustomEvent('wishlist:close'));
  lastFocused = document.activeElement;
  drawer.classList.add('is-open');
  backdrop.classList.add('is-open');
  drawer.removeAttribute('inert');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  drawer.querySelector('[data-cart-close]').focus();
}

export function closeCart() {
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
    closeCart();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusables = [...drawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea')];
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

export function initCartDrawer() {
  drawer = document.createElement('aside');
  drawer.className = 'cart-drawer';
  drawer.id = 'cart-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-labelledby', 'cart-title');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  drawer.innerHTML = `
    <div class="cart-drawer__head">
      <h2 id="cart-title">Your basket</h2>
      <button class="icon-btn" type="button" data-cart-close aria-label="Close basket">${icons.close}</button>
    </div>
    <div class="cart-drawer__body" data-cart-body></div>
    <div class="cart-drawer__foot" data-cart-foot></div>`;

  backdrop = document.createElement('div');
  backdrop.className = 'cart-backdrop';

  document.body.append(backdrop, drawer);

  document.addEventListener('click', (event) => {
    const openBtn = event.target.closest('[data-cart-open]');
    if (openBtn) {
      openCart();
      return;
    }
    if (event.target.closest('[data-cart-close]') || event.target === backdrop) {
      closeCart();
      return;
    }
    const qtyBtn = event.target.closest('[data-cart-qty]');
    if (qtyBtn) {
      const line = getCart().find((entry) => entry.slug === qtyBtn.dataset.cartQty);
      if (line) setQty(line.slug, line.qty + Number(qtyBtn.dataset.delta));
      return;
    }
    const removeBtn = event.target.closest('[data-cart-remove]');
    if (removeBtn) removeFromCart(removeBtn.dataset.cartRemove);
  });

  // Close the drawer when an internal link inside it is followed.
  document.addEventListener('click', (event) => {
    if (event.target.closest('.cart-drawer:not(.wishlist-drawer) a[data-link]')) closeCart();
  });

  drawer.addEventListener('keydown', trapFocus);
  subscribe(render);
  render();
}
