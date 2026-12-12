import { icons } from '../components/icons.js';
import {
  collectionCard,
  ctaBand,
  pageIntro,
  productCard,
  sectionHead,
} from '../components/templates.js';
import { collections, findCollection } from '../data/collections.js';
import { products } from '../data/products.js';
import { withBase } from '../lib/paths.js';
import { notFoundPage } from './notFound.js';

export function collectionPage(params) {
  const collection = findCollection(params.slug);
  if (!collection) return notFoundPage();

  const index = collections.indexOf(collection);
  const items = collection.productSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(Boolean);
  const others = collections.filter((entry) => entry.slug !== collection.slug);

  return `
  ${pageIntro({
    title: collection.title,
    lede: collection.intro,
    crumbs: [{ label: 'Collections', href: '/collections' }, { label: collection.title }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">${collection.note}</p>`,
  })}

  <div class="container">
    <div class="collection-detail">
      <figure class="collection-detail__media">
        <img src="${withBase(collection.image)}" alt="${collection.alt}" width="900" height="900" fetchpriority="high" decoding="async" />
        <figcaption>Collection ${String(index + 1).padStart(2, '0')} · PawPals Islamabad</figcaption>
      </figure>
      <div class="collection-detail__copy">
        <span class="care-band__kicker">The collection note</span>
        <h2>What belongs here.</h2>
        <p>${collection.story}</p>
        <ul class="collection-detail__facts">
          <li>${icons.check} Chosen and used by the clinic team</li>
          <li>${icons.truck} Free pickup · Rs 250 local delivery</li>
          <li>${icons.returns} 30-day returns on unopened items</li>
        </ul>
        <div class="collection-detail__actions">
          <a class="btn btn--primary" href="${withBase('/shop')}" data-link>Shop the whole shelf</a>
          ${
            collection.serviceHref
              ?`<a class="btn btn--ghost" href="${withBase(collection.serviceHref)}" data-link>${collection.serviceLabel}</a>`
              : `<a class="btn btn--ghost" href="${withBase('/passes')}" data-link>See the passes ${icons.arrow}</a>`
          }
        </div>
      </div>
    </div>

    <section class="section" aria-labelledby="collection-items-heading">
      ${sectionHead({
        title: `Inside ${collection.title.toLowerCase()}`,
        subtitle: 'The pieces that earn their place in this edit.',
        href: '/shop',
        label: 'All 18 products',
        id: 'collection-items-heading',
      })}
      <div class="product-grid">
        ${items.map(productCard).join('')}
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="more-collections-heading">
      ${sectionHead({
        title: 'Keep looking',
        subtitle: 'Three more ways to browse the shelf.',
        href: '/collections',
        label: 'All collections',
        id: 'more-collections-heading',
      })}
      <div class="collection-grid">
        ${others
          .map((entry) => collectionCard(entry, collections.indexOf(entry)))
          .join('')}
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'Not sure which one fits?',
    text: 'Tell us about your pet and we will point you to the few things that actually earn their space.',
    primaryHref: '/contact',
    primaryLabel: 'Ask the clinic',
  })}
  `;
}
