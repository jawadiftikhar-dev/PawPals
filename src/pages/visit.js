import { icons } from '../components/icons.js';
import {
  ctaBand,
  hoursList,
  pageIntro,
  sectionHead,
  visitSteps,
} from '../components/templates.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';

const mapHref =
  'https://www.openstreetmap.org/search?query=Willow%20Lane%20Maplewood%20Oregon';

export function visitPage() {
  return `
  ${pageIntro({
    title: 'Plan your visit',
    lede: 'A first appointment is easier when you know what to expect. Here is the practical side: where to park, what to bring and how we keep the room calm.',
    crumbs: [{ label: 'Plan your visit' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Step-free entrance · Two parking spaces · Space for large dogs</p>',
  })}

  <div class="container">
    <div class="visit-page-grid">
      <figure class="visit-page-photo">
        <img src="${withBase('/journal/calm-visits.webp')}" alt="A grey tabby cat resting in a soft carrier with a cream blanket" width="1200" height="780" fetchpriority="high" decoding="async" />
      </figure>
      <div class="visit-page-info">
        <span class="care-band__kicker">The short version</span>
        <h2>48 Willow Lane, Maplewood.</h2>
        <p>Two spaces directly outside and free street parking on Willow Lane. The entrance is step-free and the waiting room has space for large dogs.</p>
        ${hoursList()}
        <div class="visit-page-info__actions">
          <a class="btn btn--primary" href="${withBase('/appointment')}" data-link>Book a visit</a>
          <a class="btn btn--ghost" href="${mapHref}" target="_blank" rel="noopener">Get directions</a>
        </div>
      </div>
    </div>

    <section class="section">
      ${sectionHead({
        title: 'What happens on the day',
        subtitle: 'Four small steps, no surprises.',
      })}
      ${visitSteps()}
    </section>

    <section class="section section--tight">
      ${sectionHead({
        title: 'What to bring',
        subtitle: 'A little preparation makes the appointment smoother for everyone.',
      })}
      <div class="visit-bring-grid">
        <article class="visit-bring">
          <span class="visit-bring__icon">${icons.check}</span>
          <h3>Records and medication</h3>
          <p>Any previous notes, vaccination history or medication. A photo of the labels is fine if the bottles are heavy.</p>
        </article>
        <article class="visit-bring">
          <span class="visit-bring__icon">${icons.paw}</span>
          <h3>A carrier, lead or both</h3>
          <p>Something familiar and secure. A light towel over the carrier makes the waiting room quieter for cats.</p>
        </article>
        <article class="visit-bring">
          <span class="visit-bring__icon">${icons.heart}</span>
          <h3>The treat they love</h3>
          <p>A favourite blanket and a small, high-value treat. If your pet is nervous, tell us when you book so we can plan the room.</p>
        </article>
      </div>
    </section>

    <section class="section section--tight">
      <div class="visit-map-layout">
        <figure class="map-card visit-map">
          <span class="map-card__pin" aria-hidden="true">${icons.pin}</span>
          <span class="find-us__map-label">Maplewood, OR<br /><strong>48 Willow Lane</strong></span>
          <figcaption>Two parking spaces · <a href="${mapHref}" target="_blank" rel="noopener">Open map</a></figcaption>
        </figure>
        <div class="visit-map-copy">
          <span class="care-band__kicker">Getting here</span>
          <h2>Easy to find. Easy to leave.</h2>
          <p>We are on the quiet end of Willow Lane, a few minutes from the Maplewood shops. The entrance is step-free, the waiting room is calm and the front desk can help with carriers or leads.</p>
          <p>If you are running late, call <a href="${site.phoneHref}">${site.phone}</a>. We will do our best to keep the slot.</p>
          <a class="section-head__link" href="${withBase('/contact')}" data-link>Contact &amp; hours ${icons.arrow}</a>
        </div>
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'Ready when your pet is.',
    text: 'Book online in under a minute, or call and we will find you a quiet slot.',
  })}
  `;
}
