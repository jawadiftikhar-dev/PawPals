import { icons } from '../components/icons.js';
import { pageIntro } from '../components/templates.js';
import { formatPrice } from '../data/products.js';
import { site } from '../data/site.js';
import { getCart, removeFromCart, setQty, subscribe } from '../lib/cart.js';
import { refreshPage } from '../lib/navigate.js';
import { withBase } from '../lib/paths.js';

function emptyMarkup() {
  return `<div class="empty-state">
    <h2>Your basket is empty</h2>
    <p>Add something from the shelf and it will show up here. Pickup at the front desk is free.</p>
    <a class="btn btn--primary" href="${withBase('/shop')}" data-link style="margin-top: 1rem">Browse the shop</a>
  </div>`;
}

function lineMarkup(line) {
  return `<div class="cart-page-line" data-cart-page-line="${line.slug}">
    <a class="cart-page-line__media" href="${withBase(`/shop/${line.slug}`)}" data-link aria-label="View ${line.product.name}">
      <img src="${withBase(line.product.image)}" alt="" width="180" height="180" loading="lazy" />
    </a>
    <div class="cart-page-line__copy">
      <a class="cart-page-line__name" href="${withBase(`/shop/${line.slug}`)}" data-link>${line.product.name}</a>
      <span class="cart-page-line__category">${line.product.categoryLabel}</span>
      <span class="cart-page-line__unit">${formatPrice(line.product.price)} each</span>
    </div>
    <div class="cart-page-line__qty">
      <div class="qty-stepper">
        <button type="button" data-cart-page-qty data-delta="-1" aria-label="One fewer ${line.product.name}">-</button>
        <output aria-label="Quantity">${line.qty}</output>
        <button type="button" data-cart-page-qty data-delta="1" aria-label="One more ${line.product.name}">+</button>
      </div>
    </div>
    <span class="cart-page-line__total" data-cart-line-total>${formatPrice(line.product.price * line.qty)}</span>
    <button class="cart-line__remove" type="button" data-cart-page-remove>Remove</button>
  </div>`;
}

export function cartPage() {
  const lines = getCart();
  const intro = pageIntro({
    title: 'Your basket',
    lede: `A last look before checkout. Pickup at the front desk is free; local delivery is ${formatPrice(site.deliveryFee)} and is chosen at checkout.`,
    crumbs: [{ label: 'Basket' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Saved on this device · No account needed</p>',
  });

  if (!lines.length) {
    return `${intro}<div class="container" style="padding-top: 24px">${emptyMarkup()}</div>`;
  }

  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  return `${intro}
  <div class="container">
    <div class="cart-page-layout">
      <div class="cart-page-main">
        <div class="cart-page-head">
          <h2>${lines.length} ${lines.length === 1 ?'item' : 'items'} in your basket</h2>
          <a class="section-head__link" href="${withBase('/shop')}" data-link>Continue shopping ${icons.arrowRight}</a>
        </div>
        <div class="cart-page-lines" id="cart-page-lines">
          ${lines.map(lineMarkup).join('')}
        </div>
      </div>

      <aside class="order-summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <div class="order-line"><span>Subtotal</span><span data-cart-subtotal>${formatPrice(subtotal)}</span></div>
        <div class="order-line"><span>Delivery</span><span>Calculated at checkout</span></div>
        <div class="order-total"><span>Total</span><span data-cart-total>${formatPrice(subtotal)}</span></div>
        <a class="btn btn--primary btn--block" href="${withBase('/checkout')}" data-link>Proceed to checkout</a>
        <p class="field__hint">Pickup is free. Local delivery is ${formatPrice(site.deliveryFee)} and is selected at checkout.</p>
      </aside>
    </div>
  </div>`;
}

export function mountCartPage() {
  const wrap = document.querySelector('.cart-page-layout');
  const linesEl = document.getElementById('cart-page-lines');
  if (!wrap || !linesEl) return;

  function render() {
    const lines = getCart();
    if (!lines.length) {
      refreshPage();
      return;
    }
    linesEl.innerHTML = lines.map(lineMarkup).join('');
    const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
    wrap.querySelector('[data-cart-subtotal]').textContent = formatPrice(subtotal);
    wrap.querySelector('[data-cart-total]').textContent = formatPrice(subtotal);
    wrap.querySelector('.cart-page-head h2').textContent =
      `${lines.length} ${lines.length === 1 ?'item' : 'items'} in your basket`;
  }

  wrap.addEventListener('click', (event) => {
    const qtyBtn = event.target.closest('[data-cart-page-qty]');
    if (qtyBtn) {
      const row = qtyBtn.closest('[data-cart-page-line]');
      const line = getCart().find((entry) => entry.slug === row.dataset.cartPageLine);
      if (line) setQty(line.slug, line.qty + Number(qtyBtn.dataset.delta));
      return;
    }
    const remove = event.target.closest('[data-cart-page-remove]');
    if (remove) {
      const row = remove.closest('[data-cart-page-line]');
      removeFromCart(row.dataset.cartPageLine);
    }
  });

  const unsubscribe = subscribe(() => {
    if (!wrap.isConnected) {
      unsubscribe();
      return;
    }
    render();
  });
}
