import { pageIntro } from '../components/templates.js';
import { site } from '../data/site.js';

export function termsPage() {
  return `
  ${pageIntro({
    title: 'Terms of use',
    lede: 'Appointments, shop orders, payments and the fine print — written in the same plain language we use at the front desk.',
    crumbs: [{ label: 'Terms' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Last updated: December 2026</p>',
  })}

  <div class="container">
    <div class="legal-shell">
      <div class="prose">
        <h2>Appointments</h2>
        <p>An online request is not a confirmed booking. The clinic confirms every appointment by email or phone, and may need to reschedule urgent cases. Please give us at least 24 hours notice if you cannot make it.</p>

        <h2>Emergencies</h2>
        <p>This website is not an emergency service. If your pet is in danger, call <a href="${site.emergencyHref}">${site.emergency}</a> immediately or go to the nearest 24-hour hospital.</p>

        <h2>Medical information</h2>
        <p>Content on this site is general information, not veterinary advice. Every pet is different: bring yours in and we will look at the actual animal, not the website.</p>

        <h2>Shop orders</h2>
        <ul>
          <li>Prices are shown in Pakistani rupees and may change without notice.</li>
          <li>Pickup is free; local delivery costs Rs 250.</li>
          <li>Unopened products can be returned within 30 days with a receipt. Chews are final sale.</li>
          <li>Gift cards are valid for 12 months from purchase and can be used for clinic visits or shop items.</li>
          <li>Orders are confirmed by email. If an item is out of stock we will offer an alternative or refund it.</li>
        </ul>

        <h2>Payments and insurance</h2>
        <p>Clinic services are paid at the time of the visit. We provide itemised invoices for insurance claims, but we are not your insurer and cannot guarantee coverage.</p>

        <h2>Using this site</h2>
        <p>Please do not scrape, disrupt or misuse the site. Content, photography and copy belong to ${site.legalName} unless noted otherwise.</p>

        <h2>Questions</h2>
        <p>Write to <a href="${site.emailHref}">${site.email}</a> or call <a href="${site.phoneHref}">${site.phone}</a>.</p>
      </div>
    </div>
  </div>
  `;
}
