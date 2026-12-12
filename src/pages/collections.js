import { icons } from '../components/icons.js';
import {
  collectionCard,
  ctaBand,
  pageIntro,
  sectionHead,
} from '../components/templates.js';
import { collections } from '../data/collections.js';
import { withBase } from '../lib/paths.js';

const categoryLinks = [
  ['Food & treats', 'food'],
  ['Toys', 'toys'],
  ['Home & comfort', 'home'],
  ['Grooming', 'grooming'],
  ['Walk & travel', 'walk'],
  ['Health & care', 'care'],
];

export function collectionsPage() {
  return `
  ${pageIntro({
    title: 'Collections',
    lede: 'Shop by the way your pet lives: the soft corners, the long walks, the toys that survive and the small daily rituals. Four edits, one considered shelf.',
    crumbs: [{ label: 'Collections' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">18 essentials · Chosen by the clinic team</p>',
  })}

  <div class="container">
    <div class="collection-feature">
      <div class="collection-feature__media">
        <img src="${withBase('/collections/dogs-cats.webp')}" alt="A golden retriever and a tabby cat resting together on a cream rug in warm afternoon light" width="900" height="900" fetchpriority="high" decoding="async" />
        <span class="collection-feature__tag">Start here</span>
      </div>
      <div class="collection-feature__copy">
        <span class="care-band__kicker">Dogs &amp; cats</span>
        <h2>Everything for the everyday.</h2>
        <p>Beds, bowls, walk gear and the small things that make a day easier. Every item is chosen by the people who will use it, not by a catalogue.</p>
        <div class="collection-feature__actions">
          <a class="btn btn--primary" href="${withBase('/collections/dogs-cats')}" data-link>Explore the collection</a>
          <a class="btn btn--ghost" href="${withBase('/shop')}" data-link>Shop everything</a>
        </div>
      </div>
    </div>

    <section class="section">
      ${sectionHead({
        title: 'Shop by collection',
        subtitle: 'A smaller, more useful way to browse.',
      })}
      <div class="collection-grid collection-grid--large">
        ${collections.map(collectionCard).join('')}
      </div>
    </section>

    <section class="section section--tight">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>Shop by category</h2>
          <p class="section-head__sub">In a hurry?Go straight to the shelf you need.</p>
        </div>
      </div>
      <div class="collection-categories">
        ${categoryLinks
          .map(
            ([label, id]) => `<a class="pill" href="${withBase(`/shop?category=${id}`)}" data-link>${label}</a>`
          )
          .join('')}
      </div>
    </section>

    <div class="collection-promo">
      <div>
        <span class="care-band__kicker">A little care, wrapped up</span>
        <h2>Gift cards for the pet people.</h2>
        <p>For a new puppy, a helpful cat sitter or the neighbour who always has a spare treat. Choose an amount and ask at the front desk.</p>
      </div>
      <div class="collection-promo__actions">
        <a class="btn btn--primary" href="${withBase('/gift-cards')}" data-link>Explore gift cards ${icons.arrow}</a>
        <a class="btn btn--ghost" href="${withBase('/passes')}" data-link>All passes</a>
      </div>
    </div>
  </div>

  ${ctaBand({
    title: 'Not sure where to start?',
    text: 'Tell us about your pet and we will point you to the few things that actually earn their space.',
    primaryHref: '/contact',
    primaryLabel: 'Ask the clinic',
  })}
  `;
}
