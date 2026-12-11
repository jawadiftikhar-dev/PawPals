/** Per-route document metadata for the client-side router. */
import { site } from '../data/site.js';

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function applySeo({ title, description, path = '/', noindex = false }) {
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} Pet Clinic`;
  const url = `${site.url}${path === '/' ? '/' : path}`;

  document.title = fullTitle;
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[name="robots"]', 'content', noindex ? 'noindex,follow' : 'index,follow');
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:title"]', 'content', fullTitle);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[name="twitter:title"]', 'content', fullTitle);
  setMeta('meta[name="twitter:description"]', 'content', description);
}
