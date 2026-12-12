import { icons } from '../components/icons.js';
import { hoursList, pageIntro } from '../components/templates.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';
import { appointmentFormMarkup, mountAppointment } from './appointment.js';

export function contactPage() {
  return `
  ${pageIntro({
    title: 'Book a visit or say hello',
    lede: 'One page for appointments, questions and directions. Request a visit here, or head to the visit page for maps, parking and both locations.',
    crumbs: [{ label: 'Contact' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Islamabad clinic &amp; shop · Karachi grooming studio</p>',
  })}

  <div class="container">
    <div class="contact-grid" id="book">
      <div class="contact-cards">
        ${site.locations
          .map(
            (location) => `<div class="contact-card">
              <h2>${location.name}</h2>
              <p>${location.label}<br />${location.line1}<br />${location.line2}</p>
              <p style="margin-top: 8px"><a href="${location.phoneHref}">${location.phone}</a> · <a href="${location.mapHref}" target="_blank" rel="noopener">Directions</a></p>
            </div>`
          )
          .join('')}
        <div class="contact-card">
          <h2>Call or write</h2>
          <p><a href="${site.phoneHref}">${site.phone}</a> · clinic</p>
          <p><a href="${site.emergencyHref}">${site.emergency}</a> · emergencies, 24/7</p>
          <p><a href="${site.emailHref}">${site.email}</a></p>
        </div>
        <div class="contact-card">
          <h2>Opening hours</h2>
          ${hoursList()}
        </div>
        <div class="contact-card contact-card--visit">
          <h2>Plan your visit</h2>
          <p>Parking, accessibility, what to bring and real Google maps for Islamabad and Karachi.</p>
          <p style="margin-top: 10px"><a class="section-head__link" href="${withBase('/visit')}" data-link>${icons.pin} Visit page ${icons.arrow}</a></p>
        </div>
      </div>

      <div class="contact-booking">
        <span class="care-band__kicker">Book a visit</span>
        <h2>Request an appointment.</h2>
        <p>Tell us about your pet and when suits you. We confirm by email within one working day, and call straight away if anything sounds urgent. For a general question, add it to the notes and the team will reply.</p>
        ${appointmentFormMarkup()}
      </div>
    </div>

    <section class="section section--tight">
      <div class="contact-visit-band">
        <div>
          <span class="care-band__kicker">Maps &amp; directions</span>
          <h2>Two doors, both yours.</h2>
          <p>The clinic and shop are in F-7/1, Islamabad. The grooming studio is in DHA Phase VI, Karachi. Both maps, parking notes and the step-by-step first visit live on the visit page.</p>
        </div>
        <a class="btn btn--primary" href="${withBase('/visit')}" data-link>Plan your visit ${icons.arrow}</a>
      </div>
    </section>
  </div>
  `;
}

export function mountContactPage() {
  mountAppointment();
}
