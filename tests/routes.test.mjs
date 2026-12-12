import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchPath, prerenderPaths } from '../src/routes.js';
import { escapeHtml } from '../src/lib/dom.js';
import { findProduct, formatPrice, products } from '../src/data/products.js';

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
  assert.ok(paths.includes('/journal/first-visit'));
  assert.ok(paths.includes('/journal/play-enrichment'));
  assert.ok(paths.includes('/template'));
  assert.ok(paths.includes('/cart'));
  assert.ok(paths.includes('/wishlist'));
  assert.equal(new Set(paths).size, paths.length, 'paths are unique');
});

test('product helpers behave', () => {
  assert.equal(findProduct('rope-tug')?.name, 'Rope Tug Toy');
  assert.equal(findProduct('nope'), undefined);
  assert.equal(formatPrice(12), '$12');
});

test('escapeHtml neutralises markup', () => {
  assert.equal(
    escapeHtml(`<img src=x onerror="alert('x')">`),
    '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;'
  );
});
