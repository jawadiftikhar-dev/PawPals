import { pageIntro } from '../components/templates.js';
import { site } from '../data/site.js';

export function privacyPage() {
  return `
  ${pageIntro({
    title: 'Privacy policy',
    lede: 'This website is deliberately simple. Here is what it stores on your device, what we receive when you contact us, and what we do with it.',
    crumbs: [{ label: 'Privacy' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Last updated: December 2026</p>',
  })}

  <div class="container">
    <div class="legal-shell">
      <div class="prose">
        <p>PawPals Pet Clinic keeps this website simple: it works in your browser, and it only stores what it needs to do its job. Here is the honest version.</p>

        <h2>What this site stores</h2>
        <ul>
          <li><strong>Your basket and saved items</strong> in local storage, so they survive a refresh and a return visit.</li>
          <li><strong>Form requests</strong> you submit are queued on your device in IndexedDB until they are delivered, so nothing is lost if the network drops.</li>
        </ul>

        <h2>What we collect when you contact us</h2>
        <p>When you book an appointment, place an order, send a message or subscribe to the newsletter, we receive the details you typed: your name, contact details, information about your pet and your message. We use them only to reply to you and to provide the care or order you asked for.</p>

        <h2>Sharing</h2>
        <p>We do not sell your data. Records are shared only between the clinic team members who need them to care for your pet, or with another vet at your request or in an emergency.</p>

        <h2>Your choices</h2>
        <p>You can clear the basket and saved items by clearing site data in your browser. To ask about, correct or delete your clinic records, email <a href="${site.emailHref}">${site.email}</a> or ask at the front desk.</p>

        <h2>Contact</h2>
        <address>
          ${site.legalName}<br />
          ${site.address.line1}<br />
          ${site.address.line2}<br />
          <a href="${site.phoneHref}">${site.phone}</a>
        </address>
      </div>
    </div>
  </div>
  `;
}
