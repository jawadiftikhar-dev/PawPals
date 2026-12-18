/**
 * Static prerender: after Vite writes the bundle, render every route into
 * its own HTML file (with route-specific metadata) and emit the sitemap.
 * Runs as a Vite plugin (before VitePWA generates the service worker) so
 * every page is precached for offline use.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { matchPath, prerenderPaths } from '../src/routes.js';
import { site } from '../src/data/site.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');

const escapeAttr = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function replaceOnce(source, pattern, replacement, label) {
  if (!pattern.test(source)) throw new Error(`prerender: could not find ${label}`);
  return source.replace(pattern, () => replacement);
}

function metaFor(route, params) {
  const meta = (typeof route.meta === 'function' ? route.meta(params) : route.meta) ?? {};
  return {
    title: meta.title ? `${meta.title} · ${site.name}` : `${site.name} Pet Clinic`,
    description: meta.description ?? site.description,
    noindex: Boolean(meta.noindex),
  };
}

function renderDocument(template, { html, path, title, description, noindex }) {
  const url = `${site.url}${path === '/' ? '/' : path}`;
  let page = template;

  page = replaceOnce(page, /<title>.*?<\/title>/, `<title>${escapeAttr(title)}</title>`, 'title');
  page = replaceOnce(page, /<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escapeAttr(description)}" />`, 'description');
  page = replaceOnce(page, /<meta name="robots" content=".*?" \/>/, `<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow'}" />`, 'robots');
  page = replaceOnce(page, /<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  page = replaceOnce(page, /<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${escapeAttr(title)}" />`, 'og:title');
  page = replaceOnce(page, /<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${escapeAttr(description)}" />`, 'og:description');
  page = replaceOnce(page, /<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  page = replaceOnce(page, /<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${escapeAttr(title)}" />`, 'twitter:title');
  page = replaceOnce(page, /<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${escapeAttr(description)}" />`, 'twitter:description');
  page = replaceOnce(page, /<main id="app" tabindex="-1"><\/main>/, `<main id="app" tabindex="-1">${html}</main>`, 'main outlet');

  return page;
}

function sitemap(paths) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((path) => {
      const depth = path.split('/').filter(Boolean).length;
      const priority = path === '/' ? '1.0' : depth <= 1 ? '0.8' : '0.6';
      const changefreq = path === '/' ? 'weekly' : 'monthly';
      return `  <url>\n    <loc>${site.url}${path === '/' ? '/' : path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export async function prerender() {
  const template = await readFile(join(dist, 'index.html'), 'utf8');
  const paths = prerenderPaths();

  await Promise.all(
    paths.map(async (path) => {
      const { route, params } = matchPath(path);
      if (!route) return;
      const meta = metaFor(route, params);
      const page = renderDocument(template, {
        html: route.view(params),
        path,
        ...meta,
      });
      const target = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, page);
    })
  );

  // A real 404 document for the host to serve with a 404 status.
  const notFound = matchPath('/404-page-that-does-not-exist');
  if (notFound.route) {
    const meta = metaFor(notFound.route, {});
    await writeFile(
      join(dist, '404.html'),
      renderDocument(template, {
        html: notFound.route.view({}),
        path: '/404.html',
        ...meta,
      })
    );
  }

  await writeFile(
    join(dist, 'sitemap.xml'),
    sitemap(
      paths.filter(
        (path) => !['/checkout', '/cart', '/wishlist'].includes(path)
      )
    )
  );
}

/** @returns {import('vite').Plugin} */
export function pawpalsPrerender() {
  return {
    name: 'pawpals-prerender',
    apply: 'build',
    async closeBundle() {
      await prerender();
    },
  };
}
