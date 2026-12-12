import { icons } from '../components/icons.js';
import {
  ctaBand,
  pageIntro,
  passRail,
  sectionHead,
} from '../components/templates.js';
import { passes } from '../data/passes.js';
import { withBase } from '../lib/paths.js';

const steps = [
  {
    phase: 'Choose',
    title: 'Choose the pass',
    text: 'Every pass is a small, clear permission: a first visit, a dental check, a walk session or a gift for someone else.',
  },
  {
    phase: 'Book',
    title: 'Book it in',
    text: 'Call, message or use the booking page. The team confirms the time and tells you what to bring, if anything.',
  },
  {
    phase: 'Keep',
    title: 'Keep the card',
    text: 'The artwork is yours. Keep it on the fridge, in a wallet or in the Notes app — the clinic keeps the real record.',
  },
];

export function passesPage() {
  return `
  ${pageIntro({
    title: 'Passes & cards',
    lede: 'Eight small permissions for a calmer year: a puppy’s first visit, a dental check, senior care, a walk session and three gift cards. Illustrated, numbered and made to be kept.',
    crumbs: [{ label: 'Passes & cards' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">8 illustrated passes · Clinic, shop &amp; gifts</p>',
  })}

  <div class="container">
    <div class="pass-feature">
      <div class="pass-feature__art">
        <img src="${withBase('/artwork/pass-collection.svg')}" alt="PawPals pass collection artwork showing all eight numbered clinic and gift passes" width="1000" height="1000" fetchpriority="high" decoding="async" />
        <span class="pass-feature__stamp">8<br />PASSES</span>
      </div>
      <div class="pass-feature__copy">
        <span class="care-band__kicker">The pass collection</span>
        <h2>Eight small permissions.</h2>
        <p>A pass is not a loyalty scheme or a discount card. It is a simple way to say what is covered, what happens next and who it is for. The set covers the first year, the senior years and the everyday walk in between.</p>
        <ul class="pass-feature__list">
          <li>${icons.check} Four clinic passes</li>
          <li>${icons.check} One outdoor training pass</li>
          <li>${icons.check} Three gift cards</li>
        </ul>
        <div class="pass-feature__actions">
          <a class="btn btn--primary" href="${withBase('/contact#book')}" data-link>Book a visit</a>
          <a class="btn btn--ghost" href="${withBase('/gift-cards')}" data-link>Gift cards</a>
        </div>
      </div>
    </div>

    <section class="section" aria-labelledby="pass-set-heading">
      ${sectionHead({
        title: 'The full set',
        subtitle: 'Eight pieces of artwork, eight useful things to book or give.',
        id: 'pass-set-heading',
      })}
      <div class="pass-set">
        ${passRail(passes, { compact: false })}
      </div>
    </section>

    <section class="section section--tight" aria-labelledby="pass-how-heading">
      ${sectionHead({
        title: 'How a pass works',
        subtitle: 'No app, no barcode and no small print on the back.',
        id: 'pass-how-heading',
      })}
      <div class="pass-route">
        <div class="pass-route__head">
          <span>How a pass works</span>
          <span>Three small steps</span>
        </div>
        <ol class="pass-steps">
          ${steps
            .map(
              (step, index) => `<li>
                <span class="pass-steps__num" aria-hidden="true">0${index + 1}</span>
                <span class="pass-steps__phase">${step.phase}</span>
                <h3>${step.title}</h3>
                <p>${step.text}</p>
              </li>`
            )
            .join('')}
        </ol>
        <div class="pass-route__foot">
          <span>Start: choose a pass</span>
          <span>End: a confirmed visit</span>
        </div>
      </div>
      <p class="pass-note">Illustrative demo artwork. Passes, prices and availability are arranged by the clinic team; they are not sold online.</p>
    </section>
  </div>

  ${ctaBand({
    title: 'Start with the first one.',
    text: 'The puppy visit is the easiest place to begin — or ask us which pass suits the year ahead.',
    primaryHref: '/contact#book',
    primaryLabel: 'Book a visit',
    secondaryHref: '/contact',
    secondaryLabel: 'Ask the clinic',
  })}
  `;
}
