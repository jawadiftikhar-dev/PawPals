import { icons } from '../components/icons.js';
import {
  ctaBand,
  pageIntro,
  productCard,
  sectionHead,
} from '../components/templates.js';
import { formatPrice, products } from '../data/products.js';
import { withBase } from '../lib/paths.js';

const groomingProducts = ['oatmeal-shampoo', 'bristle-brush', 'dental-kit']
  .map((slug) => products.find((product) => product.slug === slug))
  .filter(Boolean);

const menu = [
  { name: 'Bath & brush', note: 'Warm bath, coat-appropriate shampoo and a proper dry', price: `from ${formatPrice(6500)}` },
  { name: 'Nail trim', note: 'Quick, calm trims with treats and no wrestling', price: formatPrice(2200) },
  { name: 'Ear clean', note: 'Gentle clean and a check for irritation', price: formatPrice(1800) },
  { name: 'De-shed treatment', note: 'For the coats that are already everywhere', price: `from ${formatPrice(8000)}` },
  { name: 'Full groom', note: 'Bath, trim, nails and ears with a style note', price: `from ${formatPrice(11000)}` },
  { name: 'Puppy first groom', note: 'A short, positive introduction to the table', price: formatPrice(5000) },
];

export function groomingPage() {
  return `
  ${pageIntro({
    title: 'Grooming & care',
    lede: 'A proper groom is a health check in disguise. We take our time, use gentle products and send you home with a routine that actually works on your pet.',
    crumbs: [{ label: 'Grooming & care' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Calm handling · Coat-specific products · Demo prices</p>',
  })}

  <div class="container">
    <div class="grooming-hero">
      <div class="grooming-hero__copy">
        <span class="care-band__kicker">The grooming menu</span>
        <h2>Good hands, gentle products.</h2>
        <p>Every appointment starts with a quick look at the coat and skin, then a plan that suits the pet in front of us. If something needs a vet, we will tell you.</p>
        <ul class="grooming-menu">
          ${menu
            .map(
              (item) => `<li><span><strong>${item.name}</strong><small>${item.note}</small></span><span class="grooming-menu__price">${item.price}</span></li>`
            )
            .join('')}
        </ul>
        <div class="grooming-hero__actions">
          <a class="btn btn--primary" href="${withBase('/contact#book')}" data-link>Book a groom</a>
          <a class="btn btn--ghost" href="${withBase('/services#grooming')}" data-link>All services</a>
        </div>
        <p class="field__hint">Demo prices. Confirm the final quote when you book. <a href="${withBase('/passes')}" data-link>See the clinic passes</a>.</p>
      </div>
      <div class="grooming-collage">
        <div class="grooming-collage__tall">
          <img src="${withBase('/collections/grooming-hero.webp')}" alt="A groomer gently towel-drying a small cream dog on a wooden grooming table" width="900" height="1158" loading="lazy" />
        </div>
        <div class="grooming-collage__small">
          <img src="${withBase('/collections/grooming-care.webp')}" alt="A cream terrier being brushed on a wooden grooming table" width="900" height="900" loading="lazy" />
        </div>
        <span class="grooming-collage__tag">Coat care, not a conveyor belt</span>
      </div>
    </div>

    <section class="section">
      ${sectionHead({
        title: 'Take the routine home',
        subtitle: 'The same gentle products we reach for in the clinic.',
        href: '/shop?category=grooming',
        label: 'Shop grooming',
      })}
      <div class="shelf-grid">
        ${groomingProducts.map(productCard).join('')}
      </div>
    </section>

    <section class="section section--tight">
      <div class="grooming-quote">
        <img src="${withBase('/journal/grooming.webp')}" alt="A small dog being gently brushed on a cream towel" width="1200" height="780" loading="lazy" />
        <div class="grooming-quote__card">
          <span class="tag tag--sage">From the journal</span>
          <h2>Grooming is a health check in disguise.</h2>
          <p>Lumps, sore ears and skin changes are easier to find with your hands in the coat every week.</p>
          <a class="section-head__link" href="${withBase('/journal/grooming')}" data-link>Read the note ${icons.arrow}</a>
        </div>
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'A calmer groom starts here.',
    text: 'Tell us what your pet tolerates, what they hate and the treat that changes everything.',
    primaryHref: '/contact#book',
    primaryLabel: 'Book a groom',
  })}
  `;
}
