import { icons } from '../components/icons.js';
import { ctaBand, pageIntro, sectionHead } from '../components/templates.js';
import { formatPrice } from '../data/products.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';

const amounts = [
  { amount: formatPrice(5000), image: '/artwork/gift-card.svg', note: 'A small thank you' },
  { amount: formatPrice(10000), image: '/artwork/gift-card-50.svg', note: 'A useful upgrade' },
  { amount: formatPrice(20000), image: '/artwork/gift-card-100.svg', note: 'A very good year' },
];

export function giftCardsPage() {
  return `
  ${pageIntro({
    title: 'Gift cards',
    lede: 'For the new puppy, the cat sitter who went above and beyond, or anyone whose pet deserves a small upgrade. A PawPals gift card works for clinic visits and everything on the shelf.',
    crumbs: [{ label: 'Gift cards' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Valid for 12 months · Clinic &amp; shop · Ask at the front desk</p>',
  })}

  <div class="container">
    <div class="gift-hero">
      <div class="gift-hero__visual">
        <img src="${withBase('/artwork/gift-card.svg')}" alt="PawPals cream and black gift card artwork" width="900" height="900" fetchpriority="high" />
        <span class="gift-hero__tag">A little care, wrapped up</span>
      </div>
      <div class="gift-hero__copy">
        <span class="care-band__kicker">The gift of care</span>
        <h2>Good for every paw.</h2>
        <p>Choose an amount, and we will prepare a printed card at the front desk or send a digital card by email. No online payment needed — the clinic team will arrange it with you.</p>
        <div class="gift-hero__actions">
          <a class="btn btn--primary" href="${withBase('/contact')}" data-link>Ask about a gift card</a>
          <a class="btn btn--ghost" href="${site.emailHref}">Email the clinic</a>
        </div>
      </div>
    </div>

    <section class="section">
      ${sectionHead({
        title: 'Choose an amount',
        subtitle: 'Three easy starting points. We can also arrange a custom amount at the desk.',
      })}
      <div class="gift-amounts">
        ${amounts
          .map(
            (item) => `<article class="gift-amount">
              <div class="gift-amount__media"><img src="${withBase(item.image)}" alt="PawPals ${item.amount} gift card artwork" width="900" height="900" loading="lazy" /></div>
              <div class="gift-amount__body">
                <span class="gift-amount__note">${item.note}</span>
                <h3>${item.amount}</h3>
                <a class="section-head__link" href="${withBase('/contact')}" data-link>Ask about ${item.amount} ${icons.arrow}</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="section section--tight">
      ${sectionHead({
        title: 'How it works',
        subtitle: 'Simple, human and arranged by the clinic team.',
        href: '/passes',
        label: 'See all eight passes',
      })}
      <div class="gift-steps">
        <div><span aria-hidden="true">01</span><h3>Choose an amount</h3><p>Pick ${formatPrice(5000)}, ${formatPrice(10000)}, ${formatPrice(20000)} or ask for a custom amount.</p></div>
        <div><span aria-hidden="true">02</span><h3>Tell us who it is for</h3><p>We will prepare a printed card or email a digital one.</p></div>
        <div><span aria-hidden="true">03</span><h3>Use it in clinic or shop</h3><p>Valid for 12 months for visits, grooming and the shelf.</p></div>
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'A gift that knows their name.',
    text: 'Not sure which amount?Tell us about the pet and we will suggest something useful.',
    primaryHref: '/contact',
    primaryLabel: 'Ask the clinic',
  })}
  `;
}
