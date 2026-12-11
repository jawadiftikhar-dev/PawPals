import { icons } from '../components/icons.js';
import { ctaBand, pageIntro } from '../components/templates.js';
import { serviceGroups } from '../data/services.js';
import { site } from '../data/site.js';

export function servicesPage() {
  return `
  ${pageIntro({
    title: 'Care for the whole animal',
    lede: 'From a first puppy check to a quiet dental clean, everything we do lives under one roof. If you are not sure which visit you need, start with a wellness exam and we will figure it out together.',
    crumbs: [{ label: 'Services' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Same-day urgent visits · In-house lab · 24/7 emergency line</p>`,
  })}

  <div class="container">
    <nav class="service-jump" aria-label="Service groups">
      ${serviceGroups
        .map(
          (group) =>
            `<a class="pill pill--outline" href="#${group.id}">${group.title}</a>`
        )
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
                    <div>
                      <h3>${service.name}</h3>
                      <p>${service.desc}</p>
                    </div>
                    <span class="service-row__note">${service.note}</span>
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
    title: 'Not sure what to book?',
    text: 'Start with a wellness exam. We will check everything and plan the rest with you.',
  })}
  `;
}
