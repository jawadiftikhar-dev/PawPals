import { icons } from '../components/icons.js';
import { ctaBand, pageIntro } from '../components/templates.js';
import { formatPrice } from '../data/products.js';
import { serviceGroups } from '../data/services.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';

export function servicesPage() {
  return `
  ${pageIntro({
    title: 'Care for the whole animal',
    lede: 'From a first puppy check to a quiet dental clean, everything we do lives under one roof. Every core service has a numbered pass you can read, keep and share.',
    crumbs: [{ label: 'Services' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">8 core services · 8 illustrated passes · Demo prices</p>',
  })}

  <div class="container">
    <nav class="service-jump" aria-label="Service groups">
      ${serviceGroups
        .map((group) => `<a class="pill pill--outline" href="#${group.id}">${group.title}</a>`)
        .join('')}
    </nav>

    <div class="services-grid">
      ${serviceGroups
        .map(
          (group) => `<section class="service-group" id="${group.id}" aria-labelledby="${group.id}-title">
            <div class="service-group__head">
              <h2 id="${group.id}-title">${group.title}</h2>
              <p>${group.summary}</p>
            </div>
            <div class="service-group__body">
              ${group.services
                .map(
                  (service) => `<div class="service-row">
                    <div class="service-row__copy">
                      <h3>${service.name}</h3>
                      <p>${service.desc}</p>
                    </div>
                    <div class="service-row__meta">
                      <span class="service-row__note">${service.note}</span>
                      <strong>${typeof service.price === 'number' ? formatPrice(service.price) : service.price}</strong>
                    </div>
                    <a class="service-row__pass" href="${withBase(`/passes/${service.passSlug}`)}" data-link>
                      View pass ${icons.arrow}
                    </a>
                  </div>`
                )
                .join('')}
            </div>
          </section>`
        )
        .join('')}
    </div>

    <div class="emergency-card">
      ${icons.phone}
      <div>
        <h2>Something urgent?</h2>
        <p>Call <a href="${site.emergencyHref}">${site.emergency}</a> before you drive over. The emergency line is answered around the clock, every day of the year, and the vet on call will tell you exactly what to do next.</p>
      </div>
    </div>
  </div>

  ${ctaBand({
    title: 'Not sure which one fits?',
    text: 'Start with a wellness exam or tell us what your pet needs this year. We will point you to the simplest pass.',
    primaryHref: '/contact#book',
    primaryLabel: 'Ask the clinic',
  })}
  `;
}
