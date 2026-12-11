import { ctaBand, pageIntro } from '../components/templates.js';
import { faqGroups } from '../data/team.js';

function faqSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqGroups.flatMap((group) =>
      group.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      }))
    ),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function faqPage() {
  return `
  ${pageIntro({
    title: 'Good questions',
    lede: 'Everything pet owners ask us most, answered honestly. If yours is not here, the contact page is the fastest way to a real person.',
    crumbs: [{ label: 'FAQ' }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">Appointments · Care · Shop &amp; payments</p>`,
  })}

  <div class="container">
    <div class="faq-layout">
      <nav class="faq-nav" aria-label="FAQ sections">
        <h2>Jump to</h2>
        ${faqGroups
          .map((group) => `<a href="#${group.id}">${group.title}</a>`)
          .join('')}
      </nav>

      <div>
        ${faqGroups
          .map(
            (group) => `<section class="faq-group" id="${group.id}" aria-labelledby="${group.id}-title">
              <h2 id="${group.id}-title">${group.title}</h2>
              <div class="accordion">
                ${group.faqs
                  .map(
                    (faq) => `<details>
                      <summary>${faq.q}<svg class="accordion__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
                      <p class="accordion__body">${faq.a}</p>
                    </details>`
                  )
                  .join('')}
              </div>
            </section>`
          )
          .join('')}
      </div>
    </div>
  </div>

  ${ctaBand({ title: 'Still wondering?', text: 'Ask us directly. A real person reads every message.' })}
  ${faqSchema()}
  `;
}
