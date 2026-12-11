import { icons } from '../components/icons.js';
import { productCard, sectionHead } from '../components/templates.js';
import { findProduct, formatPrice, products } from '../data/products.js';
import { site } from '../data/site.js';
import { addToCart } from '../lib/cart.js';
import { openCart } from '../ui/cart-drawer.js';
import { withBase } from '../lib/paths.js';
import { notFoundPage } from './notFound.js';

function productSchema(product) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${site.url}${product.image}`,
    category: product.categoryLabel,
    offers: {
      '@type': 'Offer',
      price: product.price.toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${site.url}/shop/${product.slug}`,
    },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function productPage(params) {
  const product = findProduct(params.slug);
  if (!product) return notFoundPage();

  const sameCategory = products.filter(
    (entry) => entry.category === product.category && entry.slug !== product.slug
  );
  const related = (sameCategory.length ? sameCategory : products.filter((entry) => entry.slug !== product.slug)).slice(0, 3);

  return `
  <div class="container">
    <div class="product-shell">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${withBase('/')}" data-link>Home</a>
        <span aria-hidden="true">/</span>
        <a href="${withBase('/shop')}" data-link>Shop</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${product.name}</span>
      </nav>

      <div class="product-detail">
        <div class="product-detail__media">
          <img src="${withBase(product.image)}" alt="${product.imageAlt}" width="900" height="900" fetchpriority="high" decoding="async" />
        </div>

        <div class="product-detail__info">
          <span class="tag tag--${product.badgeTone ?? 'sage'}">${product.categoryLabel}</span>
          <h1>${product.name}</h1>
          <div class="product-detail__price-row">
            <p class="product-detail__price">${formatPrice(product.price)}</p>
            <button class="round-btn" type="button" data-wishlist="${product.slug}" data-name="${product.name}" aria-pressed="false" aria-label="Save ${product.name} to your list">${icons.heart}</button>
          </div>
          <p class="product-detail__desc">${product.description}</p>

          <ul class="product-meta">
            <li>${icons.check} In stock at the clinic</li>
            <li>${icons.truck} Free local pickup · $4 delivery</li>
            <li>${icons.returns} 30-day returns on unopened items</li>
          </ul>

          <div class="add-to-cart">
            <div class="qty-stepper">
              <button type="button" data-qty-down aria-label="Decrease quantity">−</button>
              <output id="qty-value" aria-live="polite">1</output>
              <button type="button" data-qty-up aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn--primary btn--large" type="button" data-add-to-cart-detail="${product.slug}">Add to basket</button>
          </div>

          <p class="product-notes">
            <span>${icons.shield} Vet-approved picks</span>
            <span>${icons.paw} Help choosing? Call the clinic</span>
          </p>
        </div>
      </div>
    </div>
  </div>

  ${
    related.length
      ? `<section class="section">
          <div class="container">
            ${sectionHead({
              title: 'More from the shelf',
              subtitle: 'A few other things the clinic team keeps close.',
              href: '/shop',
              label: 'All products',
            })}
            <div class="shelf-grid">${related.map(productCard).join('')}</div>
          </div>
        </section>`
      : ''
  }
  ${productSchema(product)}
  `;
}

export function mountProduct(params) {
  const product = findProduct(params.slug);
  if (!product) return;

  let qty = 1;
  const output = document.getElementById('qty-value');

  document.querySelector('[data-qty-down]')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    output.textContent = qty;
  });

  document.querySelector('[data-qty-up]')?.addEventListener('click', () => {
    qty = Math.min(99, qty + 1);
    output.textContent = qty;
  });

  document.querySelector('[data-add-to-cart-detail]')?.addEventListener('click', () => {
    addToCart(product.slug, qty);
    openCart();
  });
}
