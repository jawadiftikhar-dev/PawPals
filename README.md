# PawPals — Free Pet Clinic & Shop Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadiftikhar-dev/PawPals/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadiftikhar-dev/PawPals).
> **Full documentation:** [docs.jawadiftikhar.com/docs/pawpals.html](https://docs.jawadiftikhar.com/docs/pawpals.html) - setup, customisation, deployment and connecting real data.

A complete, open-source **multipage website template for a pet clinic or pet shop**, built with Vite, vanilla JavaScript and a PWA. Download it, change the brand, and ship a fast, accessible, SEO-ready site.

[**Live demo**](https://pawpals.jawadiftikhar.com/) · [**Template details**](https://pawpals.jawadiftikhar.com/template) · [**Source code**](https://github.com/jawadiftikhar-dev/PawPals) · [**GitHub**](https://github.com/jawadiftikhar-dev/PawPals)

![PawPals website template preview](./public/og-pawpals.png)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-111413?style=flat-square)](https://pawpals.jawadiftikhar.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-111413?style=flat-square)](./LICENSE)
[![Vite](https://img.shields.io/badge/Vite-8-111413?style=flat-square)](https://vite.dev/)
[![PWA](https://img.shields.io/badge/PWA-offline--ready-111413?style=flat-square)](https://pawpals.jawadiftikhar.com/)

> The clinic, address, prices and people in this demo are fictional. Replace them with real details before launch.
>
> Product and journal photography is original demo imagery created for this project by Jawad Iftikhar. Replace it with real product photos before selling anything.

## Why this template

- **Free website template** with a premium, custom-designed storefront rather than a generic starter.
- **Forty-plus routes**, including a full shop, 18 product pages, basket and saved-items pages, checkout, appointment form, membership plan, seven journal articles, collections, passes, plan-your-visit, grooming, delivery, gift cards, team, contact, FAQ and legal pages.
- **Real interactions**, not placeholders: search, category filters, sorting, a wishlist drawer and page, a basket drawer and page, quantity controls, validated forms and an order confirmation.
- **SEO-ready**: prerendered HTML for every route, per-page metadata, canonical URLs, Open Graph cards, structured data, sitemap and robots.txt.
- **Accessible and responsive**: semantic landmarks, keyboard flows, visible focus states, WCAG-minded contrast and layouts tested from 360px to 1440px+.
- **PWA and offline**: installable, with a service worker, offline fallback and a local-first form queue.
- **No framework required** — Vite and vanilla ES modules keep the project small and easy to customize.

## Live demo & download

- **Live site**: https://pawpals.jawadiftikhar.com/
- **Template landing page**: https://pawpals.jawadiftikhar.com/template
- **Source code**: https://github.com/jawadiftikhar-dev/PawPals
- **Source code**: https://github.com/jawadiftikhar-dev/PawPals

If you use this template, a link back to [jawadiftikhar.com](https://www.jawadiftikhar.com) or a star on the repo is appreciated.

## Tech stack

- [Vite](https://vite.dev/) for the dev server and production build
- Vanilla JavaScript (ES modules), no UI framework
- Hand-written CSS with design tokens
- `vite-plugin-pwa` (Workbox) for the installable offline experience
- A tiny History API router with prerendered HTML for every route
- GitHub Pages for the live demo

## Getting started

Requires Node 20 or newer.

```bash
npm install
npm run dev
```

Open the printed local URL. The project is configured for the GitHub Pages project path, so the dev URL is:

```text
http://localhost:5173/
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server at `/` |
| `npm run build` | Build, prerender every route, write the sitemap and generate the service worker |
| `npm run preview` | Serve the production build locally at `/` |
| `npm run lint` | ESLint over the source |
| `npm test` | Zero-dependency unit tests with `node --test` |
| `npm run deploy` | Build and publish `dist` to the `gh-pages` branch |

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, product carousel, collections, clinic edit, care plan, visit, walk edit, journal, find us, newsletter |
| `/services` | Grouped service catalogue, with a matching pass link on every service |
| `/collections` | Curated collections index with editorial cards |
| `/collections/:slug` | Four individual collection pages with products and notes |
| `/visit` | Plan your visit: what to expect, what to bring, parking and directions |
| `/grooming` | Grooming menu, prices, products and booking |
| `/delivery` | Pickup, local delivery, returns and delivery questions |
| `/gift-cards` | Gift-card amounts, artwork and how to arrange one |
| `/passes` | Eight illustrated clinic, training and gift passes |
| `/passes/:slug` | Eight individual pass pages with inclusions, price and booking |
| `/shop` | Shop with 18 products, category filters, search, sorting and a saved-items filter |
| `/shop/:slug` | Product detail with specs, accordions, quantity, wishlist and add-to-basket |
| `/cart` | Standalone basket with quantity controls and order summary |
| `/wishlist` | Saved-items page with add-all and clear actions |
| `/contact` | Single booking and contact page with the validated appointment form |
| `/visit` | Maps, parking, accessibility and both clinic locations |
| `/membership` | Care-plan overview, plans and questions |
| `/journal` | Care journal index |
| `/journal/:slug` | Seven full journal articles |
| `/checkout` | Basket, fulfilment choice and order placement |
| `/about` | Story, values, clinic cat and team |
| `/contact` | Address, hours, phone, emergency line, contact form |
| `/faq` | Grouped frequently asked questions |
| `/template` | Template overview, included artwork, download and custom-development contact |
| `/privacy`, `/terms` | Legal pages |
| anything else | A real 404 page |

## Project structure

```text
src/
├── main.js              app entry: nav, basket, wishlist, quick-add, router
├── router.js            History API router: params, focus, scroll, SEO
├── routes.js            the route table shared with the prerender script
├── nav.js               mobile menu with focus handling
├── install-prompt.js    PWA install button
├── pages/               one pure template per route (+ its mount logic)
├── components/          icons and reusable page fragments
├── data/                services, products, team, FAQs, clinic facts
├── lib/                 cart, wishlist, form queue, base paths, SEO helpers
├── ui/                  basket drawer, wishlist, quick-add, forms, toasts
└── styles/              tokens, base, components, pages
scripts/
└── prerender.mjs        renders every route to static HTML + sitemap
tests/
└── routes.test.mjs      routing, prerender paths and helpers
```

## Customize this template

1. Replace the brand and clinic details in `src/data/site.js`.
2. Replace the products and prices in `src/data/products.js`.
3. Swap the product photos in `public/products/` and the social card in `public/og-pawpals.png`.
4. Update the colours, type and radii in `src/styles/tokens.css`.
5. Change `basePath` in `src/lib/paths.js` and `base` in `vite.config.js` if you move to a custom domain.
6. Run `npm run build` and deploy the `dist` folder to any static host.

## Hire the developer

Need a **fully customized website**, a **premium design**, **full integrations**, or want to turn this template into your own product? Hire **Jawad Iftikhar**.

- **Start a project**: https://www.jawadiftikhar.com#contact
- **Email**: [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp**: [+92 307 6987496](https://wa.me/923076987496)
- **All projects**: https://www.jawadiftikhar.com/projects
- **Website**: https://www.jawadiftikhar.com

Available for custom websites, frontend engineering, design systems, e-commerce flows, performance and accessibility work.

## How it works

Page views are pure functions that return HTML strings. The same functions run in the browser router and in `scripts/prerender.mjs` at build time, so every route ships as real, indexable HTML with its own title, description, canonical URL and Open Graph tags. The client router then takes over navigation without a full reload.

The prerender runs as a Vite plugin before the PWA step, so the generated service worker precaches every page.

Forms go through `src/lib/form-queue.js`. With `VITE_FORM_ENDPOINT` set, submissions are POSTed as JSON; if the network fails they are queued in IndexedDB and replayed by background sync. Without an endpoint (the demo default), they are stored on the device so nothing is silently lost.

## SEO

- Prerendered HTML for every route
- Unique title, description, canonical URL and Open Graph/Twitter tags
- `VeterinaryCare`, `FAQPage`, `Product` and `SoftwareSourceCode` structured data
- Generated `sitemap.xml` and `robots.txt`
- `llms.txt` for AI agents and registries
- Semantic headings, internal links and descriptive URLs

## Deployment

`npm run deploy` builds the site and publishes the `dist` folder to the `gh-pages` branch. GitHub Pages is configured to serve that branch at:

```text
https://pawpals.jawadiftikhar.com/
```

The Vite `base` and the `basePath` helper keep every asset and internal link working under the project path. For a custom domain, change both to `/` and add a `CNAME` file to `public/`.

## License

MIT. See [LICENSE](./LICENSE).

---

Built with care by [Jawad Iftikhar](https://www.jawadiftikhar.com). If this template helps you, share it or get in touch for a custom build.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of PawPals and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
