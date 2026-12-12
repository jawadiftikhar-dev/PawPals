import { icons } from '../components/icons.js';
import {
  ctaBand,
  pageIntro,
  passRail,
  planCardVisual,
  sectionHead,
} from '../components/templates.js';
import { passes } from '../data/passes.js';
import { formatPrice } from '../data/products.js';
import { withBase } from '../lib/paths.js';

const clinicPasses = passes.filter((pass) => pass.type !== 'Gift pass');

const plans = [
  {
    name: 'Essential',
    price: 2500,
    summary: 'The yearly basics, with a familiar face on call.',
    features: [
      'One wellness exam a year',
      'Vaccine and parasite reminders',
      'Nurse line during opening hours',
      '5% off the shop',
    ],
  },
  {
    name: 'Complete',
    price: 4500,
    featured: true,
    summary: 'The one most families choose for everyday care.',
    features: [
      'Two wellness exams a year',
      'Core vaccines included',
      'Annual dental check',
      '10% off the shop & grooming',
      'Priority booking',
    ],
  },
  {
    name: 'Senior',
    price: 6500,
    summary: 'More time and more checks for the older companion.',
    features: [
      'Two wellness exams a year',
      'Annual senior bloodwork',
      'Dental check and home plan',
      '15% off the shop',
      'Quality-of-life review',
    ],
  },
];

function planCard(plan) {
  return `<article class="plan-option${plan.featured ?' plan-option--featured' : ''}">
    ${plan.featured ?'<span class="tag tag--sage">Most popular</span>' : '<span class="plan-option__spacer" aria-hidden="true"></span>'}
    <h3>${plan.name}</h3>
    <p class="plan-option__price"><strong>${formatPrice(plan.price)}</strong><span>/ month</span></p>
    <p class="plan-option__summary">${plan.summary}</p>
    <ul>
      ${plan.features.map((feature) => `<li>${icons.check}<span>${feature}</span></li>`).join('')}
    </ul>
    <a class="btn ${plan.featured ?'btn--primary' : 'btn--ghost'}" href="${withBase('/contact#book')}" data-link>Ask about ${plan.name}</a>
  </article>`;
}

export function membershipPage() {
  return `
  ${pageIntro({
    title: 'The PawPals care plan',
    lede: 'A calmer way to pay for the routine care: one monthly plan for the exams, vaccines and small questions in between. No spreadsheets, no surprises at the desk.',
    crumbs: [{ label: 'Care plan' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Illustrative demo plans · Cancel with 30 days’ notice</p>',
  })}

  <div class="container">
    <div class="membership-hero">
      <div class="membership-hero__copy">
        <span class="care-band__kicker">Membership</span>
        <h2>Care, on a calmer schedule.</h2>
        <p>Most of the care a pet needs is predictable: a yearly exam, a dental check, the next vaccine. The plan spreads that out, keeps the reminders in one place and gives you a direct line to the clinic.</p>
        <ul class="membership-benefits">
          <li>${icons.check} One simple monthly payment</li>
          <li>${icons.check} The same clinic team, every visit</li>
          <li>${icons.check} A clear schedule you can actually keep</li>
        </ul>
        <div class="membership-actions">
          <a class="btn btn--primary" href="${withBase('/contact#book')}" data-link>Talk to the clinic</a>
          <a class="btn btn--ghost" href="${withBase('/contact')}" data-link>Ask a question</a>
        </div>
      </div>

      ${planCardVisual()}
    </div>

    <section class="section">
      ${sectionHead({
        title: 'Choose a plan',
        subtitle: 'Illustrative demo pricing. A real clinic can tailor every plan to its own services.',
        id: 'plans',
      })}
      <div class="plan-grid">
        ${plans.map(planCard).join('')}
      </div>
      <p class="plan-note">All plans are billed monthly in Pakistani rupees. Unused visits do not roll over. The plan covers routine care, not emergencies or procedures; those are quoted before treatment as usual.</p>
    </section>

    <section class="section section--tight" aria-labelledby="member-passes-heading">
      ${sectionHead({
        title: 'The passes behind the plan',
        subtitle: 'Each routine moment has its own card. Keep the artwork; we keep the record.',
        href: '/passes',
        label: 'All eight passes',
        id: 'member-passes-heading',
      })}
      <div class="pass-set pass-set--four">
        ${passRail(clinicPasses, { compact: false })}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-head__copy">
          <h2>Plan questions</h2>
          <p class="section-head__sub">The small print, in the same plain language we use at the desk.</p>
        </div>
      </div>
      <div class="accordion">
        <details>
          <summary>Can I use the plan for grooming and the shop?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
          <p class="accordion__body">Yes. Every plan includes a shop discount, and Complete includes grooming. The discount applies to full-price items and cannot be combined with another offer.</p>
        </details>
        <details>
          <summary>What happens if I miss a visit?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
          <p class="accordion__body">Booked visits can be moved with 24 hours’ notice. Unused visits do not roll into the next year, but we will always help you find a sensible time.</p>
        </details>
        <details>
          <summary>Does the plan cover emergencies?<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
          <p class="accordion__body">No. Emergencies and procedures are separate and quoted before treatment. If your pet needs urgent care, call the emergency line rather than waiting for a plan visit.</p>
        </details>
      </div>
    </section>
  </div>

  ${ctaBand({
    title: 'Not sure which plan fits?',
    text: 'Tell us about your pet and we will point you to the simplest option — or tell you that a plan is not worth it.',
    primaryHref: '/contact',
    primaryLabel: 'Ask the clinic',
  })}
  `;
}
