/** Quick add-to-basket from product cards. */
import { icons } from '../components/icons.js';
import { findProduct } from '../data/products.js';
import { addToCart } from '../lib/cart.js';
import { showToast } from './toast.js';

export function initCardAddToCart() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.product-card [data-add-to-cart]');
    if (!button) return;

    event.preventDefault();
    const product = findProduct(button.dataset.addToCart);
    if (!product) return;

    addToCart(product.slug, 1);
    showToast(`${product.name} added to your basket`);

    button.classList.add('is-added');
    button.innerHTML = icons.check;
    window.setTimeout(() => {
      button.classList.remove('is-added');
      button.innerHTML = icons.basket;
    }, 1100);
  });
}
