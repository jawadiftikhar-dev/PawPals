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

export function visitPage() {
  const main = site.locations[0];

  return `
  ${pageIntro({
    title: 'Plan your visit',
    lede: 'A first appointment is easier when you know what to expect. Here is the practical side: where to park, what to bring and how we keep the room calm.',
    crumbs: [{ label: 'Plan your visit' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">${main.note}</p>`,
  })}

  <div class="container">
    <div class="visit-page-grid">
      <figure class="visit-page-photo">
        <img src="${withBase('/journal/calm-visits.webp')}" alt="A grey tabby cat resting inside a cream canvas carrier with a knitted blanket in a sunlit clinic waiting room" width="1400" height="800" fetchpriority="high" decoding="async" />
      </figure>
      <div class="visit-page-info">
        <span class="care-band__kicker">The short version</span>
        <h2>${main.line1}.</h2>
        <p>Two spaces directly outside on Street 32, with free street parking nearby. The entrance is step-free and the waiting room has space for large dogs.</p>
        ${hoursList()}
        <div class="visit-page-info__actions">
          <a class="btn btn--primary" href="${withBase('/contact#book')}" data-link>Book a visit</a>
          <a class="btn btn--ghost" href="${main.mapHref}" target="_blank" rel="noopener">Get directions</a>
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

    <section class="section section--tight" aria-labelledby="locations-heading">
      ${sectionHead({
        title: 'Two doors, both yours',
        subtitle: 'The clinic and shop are in Islamabad. The grooming studio is in Karachi.',
        id: 'locations-heading',
      })}
      <div class="location-grid">
        ${site.locations
          .map(
            (location) => `<article class="location-card">
              <div class="location-card__copy">
                <span class="care-band__kicker">${location.label}</span>
                <h2>${location.name}</h2>
                <p>${location.line1}<br />${location.line2}</p>
                <p><a href="${location.phoneHref}">${location.phone}</a></p>
                <p class="location-card__note">${location.note}</p>
                <a class="section-head__link" href="${location.mapHref}" target="_blank" rel="noopener">Open in Google Maps ${icons.arrow}</a>
              </div>
              <div class="map-frame location-card__map">
                <iframe
                  src="${location.mapEmbed}"
                  title="Google map showing ${location.name}"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen
                ></iframe>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'Ready when your pet is.',
    text: 'Book online in under a minute, or call and we will find you a quiet slot.',
  })}
  `;
}
