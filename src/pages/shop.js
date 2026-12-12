import { icons } from '../components/icons.js';
import { pageIntro, productCard } from '../components/templates.js';
import { categories, formatPrice, products } from '../data/products.js';
import { site } from '../data/site.js';
import { savedCount, savedSlugs, subscribe as subscribeWishlist } from '../lib/wishlist.js';
import { syncWishlist } from '../ui/wishlist.js';
import { watchReveals } from '../lib/dom.js';

export function shopPage() {
  const pills = categories
    .map(
      (category) =>
        `<button class="filter-pill" type="button" data-filter="${category.id}" aria-pressed="${category.id === 'all'}">${category.label}</button>`
    )
    .join('');

  return `
  ${pageIntro({
    title: 'The shop shelf',
    lede: 'A small, considered shelf. Every item is chosen by the clinic team — nothing we would not use on our own pets. Pickup at the front desk is free.',
    crumbs: [{ label: 'Shop' }],
    aside: `<p style="margin-top: 10px; font-size: 0.78125rem;">Free local pickup · ${formatPrice(site.deliveryFee)} delivery · 30-day returns</p>`,
  })}

  <div class="shop-toolbar">
    <div class="container shop-toolbar__inner">
      <div class="filter-pills" role="group" aria-label="Filter by category">${pills}</div>
      <button class="saved-filter" type="button" data-saved-filter aria-pressed="false">
        ${icons.heart}
        Saved
        <span class="saved-filter__count" data-saved-count>${savedCount()}</span>
      </button>
      <div class="shop-toolbar__search">
        ${icons.search}
        <label class="visually-hidden" for="shop-search">Search products</label>
        <input type="search" id="shop-search" placeholder="Search the shelf" autocomplete="off" />
      </div>
      <label class="shop-toolbar__sort">Sort
        <select id="shop-sort">
          <option value="featured">Featured</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
          <option value="name">Name</option>
        </select>
      </label>
    </div>
  </div>

  <div class="container">
    <p class="shop-count" id="shop-count" role="status" aria-live="polite"></p>
    <div class="product-grid" id="product-grid">${products.map(productCard).join('')}</div>
  </div>
  `;
}

export function mountShop() {
  const grid = document.getElementById('product-grid');
  const count = document.getElementById('shop-count');
  const search = document.getElementById('shop-search');
  const sort = document.getElementById('shop-sort');
  const pills = [...document.querySelectorAll('[data-filter]')];
  const savedFilter = document.querySelector('[data-saved-filter]');
  const savedCountEl = document.querySelector('[data-saved-count]');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get('category') ?? 'all',
    query: params.get('q') ?? '',
    sort: params.get('sort') ?? 'featured',
    saved: params.get('saved') === '1',
  };

  if (!categories.some((category) => category.id === state.category)) state.category = 'all';
  search.value = state.query;
  sort.value = state.sort;

  function syncUrl() {
    const next = new URLSearchParams();
    if (state.category !== 'all') next.set('category', state.category);
    if (state.query) next.set('q', state.query);
    if (state.sort !== 'featured') next.set('sort', state.sort);
    if (state.saved) next.set('saved', '1');
    const qs = next.toString();
    window.history.replaceState({}, '', `${window.location.pathname}${qs ?`?${qs}` : ''}`);
  }

  function render() {
    const query = state.query.trim().toLowerCase();
    const saved = new Set(savedSlugs());

    let list = products.filter((product) => {
      const inCategory = state.category === 'all' || product.category === state.category;
      const inSaved = !state.saved || saved.has(product.slug);
      const inQuery =
        !query ||
        `${product.name} ${product.blurb} ${product.categoryLabel}`.toLowerCase().includes(query);
      return inCategory && inSaved && inQuery;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    pills.forEach((pill) =>
      pill.setAttribute('aria-pressed', String(pill.dataset.filter === state.category))
    );
    savedFilter.setAttribute('aria-pressed', String(state.saved));
    savedCountEl.textContent = String(saved.size);

    count.textContent = state.saved
      ?`${list.length} saved ${list.length === 1 ?'item' : 'items'}`
      : `${list.length} ${list.length === 1 ?'item' : 'items'} on the shelf`;

    if (list.length) {
      grid.innerHTML = list.map(productCard).join('');
    } else if (state.saved) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1">
          <h2>Nothing saved yet</h2>
          <p>Tap the heart on anything you like and it will wait for you here.</p>
          <button class="btn btn--ghost" type="button" data-clear-filters style="margin-top: 1rem">Browse everything</button>
        </div>`;
    } else {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1">
          <h2>Nothing on this shelf</h2>
          <p>Try another word, or clear the filters and browse everything.</p>
          <button class="btn btn--ghost" type="button" data-clear-filters style="margin-top: 1rem">Clear filters</button>
        </div>`;
    }

    syncWishlist(grid);
    watchReveals(grid);
    syncUrl();
  }

  pills.forEach((pill) =>
    pill.addEventListener('click', () => {
      state.category = pill.dataset.filter;
      render();
    })
  );

  savedFilter.addEventListener('click', () => {
    state.saved = !state.saved;
    render();
  });

  let searchTimer;
  search.addEventListener('input', () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      state.query = search.value;
      render();
    }, 120);
  });

  sort.addEventListener('change', () => {
    state.sort = sort.value;
    render();
  });

  grid.addEventListener('click', (event) => {
    if (!event.target.closest('[data-clear-filters]')) return;
    state.category = 'all';
    state.query = '';
    state.saved = false;
    search.value = '';
    render();
  });

  const unsubscribe = subscribeWishlist(() => {
    if (!grid.isConnected) {
      unsubscribe();
      return;
    }
    savedCountEl.textContent = String(savedCount());
    if (state.saved) render();
  });

  render();
}
