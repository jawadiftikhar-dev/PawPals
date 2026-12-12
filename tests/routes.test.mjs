import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchPath, prerenderPaths } from '../src/routes.js';
import { escapeHtml } from '../src/lib/dom.js';
import { findProduct, formatPrice, products } from '../src/data/products.js';
import { collections } from '../src/data/collections.js';
import { findPass, passes } from '../src/data/passes.js';

test('matchPath resolves the home route', () => {
  const { route, params } = matchPath('/');
  assert.equal(route.path, '/');
  assert.deepEqual(params, {});
});

test('matchPath resolves a nested product route with params', () => {
  const { route, params } = matchPath('/shop/rope-tug');
  assert.equal(route.path, '/shop/:slug');
  assert.equal(params.slug, 'rope-tug');
});

test('matchPath falls back to the wildcard route', () => {
  const { route } = matchPath('/does-not-exist/at-all');
  assert.equal(route.path, '*');
});

test('matchPath resolves a journal article route', () => {
  const { route, params } = matchPath('/journal/first-visit');
  assert.equal(route.path, '/journal/:slug');
  assert.equal(params.slug, 'first-visit');
});

test('prerenderPaths covers static routes and every product, never the wildcard', () => {
  const paths = prerenderPaths();
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/services'));
  assert.ok(paths.includes('/shop'));
  assert.ok(!paths.includes('*'));
  for (const product of products) {
    assert.ok(paths.includes(`/shop/${product.slug}`), product.slug);
  }
  assert.ok(paths.includes('/membership'));
  assert.ok(paths.includes('/collections'));
  assert.ok(paths.includes('/visit'));
  assert.ok(paths.includes('/grooming'));
  assert.ok(paths.includes('/delivery'));
  assert.ok(paths.includes('/gift-cards'));
  assert.ok(paths.includes('/passes'));
  for (const collection of collections) {
    assert.ok(paths.includes(`/collections/${collection.slug}`), collection.slug);
  }
  for (const pass of passes) {
    assert.ok(paths.includes(`/passes/${pass.slug}`), pass.slug);
  }
  assert.ok(paths.includes('/journal/first-visit'));
  assert.ok(paths.includes('/journal/play-enrichment'));
  assert.ok(paths.includes('/template'));
  assert.ok(paths.includes('/cart'));
  assert.ok(paths.includes('/wishlist'));
  assert.equal(new Set(paths).size, paths.length, 'paths are unique');
});

test('product helpers behave', () => {
  assert.equal(findProduct('rope-tug')?.name, 'Double-Knot Braided Cotton Rope Tug');
  assert.equal(findProduct('nope'), undefined);
  assert.equal(formatPrice(2400), 'Rs 2,400');
  assert.equal(products.length, 18);
});

test('collections and passes have detail pages and complete data', () => {
  assert.equal(collections.length, 4);
  assert.equal(passes.length, 8);
  assert.equal(findPass('annual-wellness')?.type, 'Clinic pass');
  assert.equal(findPass('gift-card-20000')?.price, 'Rs 20,000');
  for (const collection of collections) {
    assert.ok(collection.productSlugs.length > 0, collection.slug);
  }
});

test('escapeHtml neutralises markup', () => {
  assert.equal(
    escapeHtml(`<img src=x onerror="alert('x')">`),
    '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;'
  );
});
