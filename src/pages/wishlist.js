import { icons } from '../components/icons.js';
import { pageIntro, productCard } from '../components/templates.js';
import { findProduct } from '../data/products.js';
import { withBase } from '../lib/paths.js';
import {
  clearSaved,
  savedSlugs,
  subscribe as subscribeWishlist,
} from '../lib/wishlist.js';
import { addToCart } from '../lib/cart.js';
import { syncWishlist } from '../ui/wishlist.js';
import { showToast } from '../ui/toast.js';

function emptyMarkup() {
  return `<div class="empty-state wishlist-empty">
    ${icons.heart}
    <h2>Nothing saved yet</h2>
    <p>Tap the heart on anything you like and it will wait for you here. Saved items live on this device.</p>
    <a class="btn btn--primary" href="${withBase('/shop')}" data-link>Browse the shop</a>
  </div>`;
}

export function wishlistPage() {
  return `
  ${pageIntro({
    title: 'Saved items',
    lede: 'The things you have put aside for later. Saved on this device, ready when you are — no account needed.',
    crumbs: [{ label: 'Saved items' }],
    aside: '<div id="wishlist-actions" class="wishlist-intro-actions"></div>',
  })}

  <div class="container">
    <div id="wishlist-page">
      ${emptyMarkup()}
    </div>
  </div>
  `;
}

export function mountWishlistPage() {
  const container = document.getElementById('wishlist-page');
  const actions = document.getElementById('wishlist-actions');
  if (!container) return;

  function render() {
    const products = savedSlugs().map(findProduct).filter(Boolean);
    if (!products.length) {
      container.innerHTML = emptyMarkup();
      actions.innerHTML = '<p class="wishlist-hint">Tap a heart on any product to start a list.</p>';
      return;
    }

    actions.innerHTML = `
      <button class="btn btn--primary" type="button" data-wishlist-add-all>Add all to basket</button>
      <button class="btn btn--ghost" type="button" data-wishlist-clear>Clear saved</button>`;

    container.innerHTML = `<p class="shop-count">${products.length} saved ${products.length === 1 ? 'item' : 'items'}</p>
      <div class="product-grid">${products.map(productCard).join('')}</div>`;
    syncWishlist(container);
  }

  container.addEventListener('click', (event) => {
    if (event.target.closest('[data-wishlist-add-all]')) {
      savedSlugs().map(findProduct).filter(Boolean).forEach((product) => addToCart(product.slug, 1));
      showToast('Saved items added to your basket');
      return;
    }
    if (event.target.closest('[data-wishlist-clear]')) {
      clearSaved();
      showToast('Saved list cleared');
    }
  });

  const unsubscribe = subscribeWishlist(() => {
    if (!container.isConnected) {
      unsubscribe();
      return;
    }
    render();
  });

  render();
}
