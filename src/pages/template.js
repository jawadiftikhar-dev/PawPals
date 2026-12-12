import { icons } from '../components/icons.js';
import { pageIntro, sectionHead } from '../components/templates.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';

const features = [
  {
    num: '01',
    title: 'Complete multi-page site',
    text: 'Home, shop, product detail, services, collections, passes, plan your visit, grooming, delivery, gift cards, appointment, membership, journal, journal articles, basket, checkout, saved items, about, contact, FAQ, legal and a real 404 — all designed and connected.',
  },
  {
    num: '02',
    title: 'Commerce that works',
    text: 'URL-addressable filters, search and sort, a wishlist drawer and page, a basket drawer and page, quantity controls, 18 products and a validated checkout flow.',
  },
  {
    num: '03',
    title: 'Built to be found',
    text: 'Prerendered HTML, per-page metadata, canonical URLs, Open Graph cards, structured data, sitemap and robots.txt.',
  },
  {
    num: '04',
    title: 'Fast, accessible, offline',
    text: 'Semantic HTML, WCAG-minded contrast and focus states, reduced-motion support and a service worker that keeps visited pages available.',
  },
];

function templateSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: 'PawPals Pet Clinic — free website template',
    description:
      'A free, open-source multipage pet clinic and shop website template built with Vite, vanilla JavaScript and PWA.',
    codeRepository: site.repo,
    url: `${site.url}/template`,
    programmingLanguage: ['JavaScript', 'CSS', 'HTML'],
    license: 'https://opensource.org/license/mit',
    author: {
      '@type': 'Person',
      name: site.author.name,
      url: site.author.url,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function templatePage() {
  return `
  ${pageIntro({
    title: 'Free website template',
    lede: 'PawPals is a complete, open-source multipage website template for a pet clinic or pet shop. Download the source, change the brand and ship it — or tell me what you need and I will build the custom version for you.',
    crumbs: [{ label: 'Template' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">MIT licensed · Vite + vanilla JS · No framework</p>`,
  })}

  <div class="container">
    <div class="template-split">
      <div class="template-preview">
        <img src="${withBase('/og-pawpals.png')}" alt="PawPals website template preview" width="1200" height="630" />
      </div>
      <div class="template-copy">
        <h2>Take the whole site. Make it yours.</h2>
        <p>This is not a screenshot or a one-page starter. It is the full project behind the live PawPals demo: the design system, the shop, the basket, the booking form, the content, the prerender step and the PWA setup.</p>
        <ul class="template-list">
          <li>${icons.check} 40+ routes, fully designed and linked</li>
          <li>${icons.check} Local-first basket, wishlist, care plan and form queue</li>
          <li>${icons.check} SEO metadata, sitemap, robots.txt and structured data</li>
          <li>${icons.check} Deployed with GitHub Pages, ready to fork</li>
        </ul>
        <div class="template-actions">
          <a class="btn btn--primary btn--large" href="${site.repoZip}" target="_blank" rel="noopener">Download the source</a>
          <a class="btn btn--ghost" href="${site.repo}" target="_blank" rel="noopener">${icons.arrowUpRight} View on GitHub</a>
        </div>
        <p class="template-hint">Free for personal and commercial use under the MIT license. Attribution is appreciated but not required.</p>
      </div>
    </div>

    <section class="section">
      ${sectionHead({
        title: 'What is included',
        subtitle: 'A real project, not a mockup. Every page and flow is implemented.',
      })}
      <div class="template-features">
        ${features
          .map(
            (feature) => `<article class="template-feature">
              <span class="template-feature__num" aria-hidden="true">${feature.num}</span>
              <h3>${feature.title}</h3>
              <p>${feature.text}</p>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>Extra artwork</h2>
          <p class="section-head__sub">Gift card and clinic card artwork is included too — repurpose it for print, social or a future service.</p>
        </div>
      </div>
      <div class="template-artwork">
        <div><img src="${withBase('/artwork/gift-card.svg')}" alt="PawPals gift card artwork" width="900" height="900" loading="lazy" /></div>
        <div><img src="${withBase('/artwork/puppy-starter.svg')}" alt="PawPals puppy visit card artwork" width="900" height="900" loading="lazy" /></div>
        <div><img src="${withBase('/artwork/dental-plan.svg')}" alt="PawPals dental plan card artwork" width="900" height="900" loading="lazy" /></div>
      </div>
    </section>

    <section class="section">
      <div class="template-hire">
        <div>
          <span class="care-band__kicker">Need something custom?</span>
          <h2>Make it yours — or have it built for you.</h2>
          <p>If you want a fully customized website, premium design, complete integrations, or want to turn this project into your own product, hire me. I build fast, accessible, search-ready websites for small businesses.</p>
          <p class="template-hire__note">Built by ${site.author.name} · ${site.author.email} · WhatsApp +92 307 6987496</p>
        </div>
        <div class="template-contact">
          <a class="btn btn--primary" href="${site.author.contact}" target="_blank" rel="noopener">Start a project</a>
          <a class="btn btn--ghost" href="${site.author.projects}" target="_blank" rel="noopener">See my projects</a>
          <a class="btn btn--ghost" href="${site.author.emailHref}">Email me</a>
          <a class="btn btn--ghost" href="${site.author.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </section>
  </div>
  ${templateSchema()}
  `;
}
