/**
 * Minimal History API router with pattern matching, per-route metadata,
 * focus management and mount hooks. Route definitions live in routes.js so
 * the prerender script can reuse them in Node.
 */
import { applySeo } from './lib/seo.js';
import { watchReveals } from './lib/dom.js';
import { matchPath } from './routes.js';

const BASE = import.meta.env.BASE_URL;

function toInternalPath(rawPath) {
  let path = rawPath;
  const base = BASE.replace(/\/$/, '');
  if (base && path.startsWith(base)) path = path.slice(base.length) || '/';
  path = path.replace(/\/+$/, '');
  return path || '/';
}

function toFullPath(internalPath) {
  const base = BASE.replace(/\/$/, '');
  return internalPath === '/' ? `${base}/` : `${base}${internalPath}`;
}

function updateActiveLinks(path) {
  document.querySelectorAll('[data-link]').forEach((link) => {
    if (link.closest('.breadcrumb')) return;
    const url = new URL(link.href, window.location.origin);
    const linkPath = toInternalPath(url.pathname);
    let active;
    if (url.search) {
      active = path === linkPath && window.location.search === url.search;
    } else {
      active =
        linkPath === '/' ? path === '/' : path === linkPath || path.startsWith(`${linkPath}/`);
    }
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

let currentPath = null;
let initial = true;

export function render({ scroll = false } = {}) {
  const outlet = document.querySelector('#app');
  if (!outlet) return;

  const path = toInternalPath(window.location.pathname);
  const { route, params } = matchPath(path);
  if (!route) return;

  currentPath = path;
  outlet.innerHTML = route.view(params);

  const meta = typeof route.meta === 'function' ? route.meta(params) : route.meta;
  applySeo({ ...meta, path });

  updateActiveLinks(path);

  if (route.mount) route.mount(params);

  watchReveals(outlet);
  document.dispatchEvent(new CustomEvent('route:rendered', { detail: { path, params } }));

  if (scroll) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'instant' });
  }

  if (!initial) {
    const heading = outlet.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }
  initial = false;
}

export function navigate(path) {
  const fullPath = toFullPath(path);
  if (fullPath === window.location.pathname) return;
  window.history.pushState({}, '', fullPath);
  render({ scroll: true });
}

function interceptLinks() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-link]');
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (link.target === '_blank') return;

    event.preventDefault();
    const url = new URL(link.href, window.location.origin);
    const internal = toInternalPath(url.pathname);
    navigate(internal);
    if (url.hash) {
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        window.history.replaceState({}, '', `${toFullPath(internal)}${url.hash}`);
      }
    }
  });
}

export function startRouter() {
  interceptLinks();
  window.addEventListener('popstate', () => render());
  window.addEventListener('app:navigate', (event) => navigate(event.detail));
  window.addEventListener('app:refresh', () => render());
  render();
}

export function getCurrentPath() {
  return currentPath;
}
