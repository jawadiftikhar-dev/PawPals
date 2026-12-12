import { icons } from '../components/icons.js';
import {
  ctaBand,
  pageIntro,
  passRail,
  sectionHead,
} from '../components/templates.js';
import { formatPrice } from '../data/products.js';
import { findPass, passes } from '../data/passes.js';
import { withBase } from '../lib/paths.js';
import { notFoundPage } from './notFound.js';

export function passPage(params) {
  const pass = findPass(params.slug);
  if (!pass) return notFoundPage();

  const price = typeof pass.price === 'number' ?formatPrice(pass.price) : pass.price;
  const related = passes.filter((entry) => entry.slug !== pass.slug).slice(0, 3);

  return `
  ${pageIntro({
    title: pass.title,
    lede: pass.note,
    crumbs: [{ label: 'Passes & cards', href: '/passes' }, { label: pass.title }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">${pass.code} · ${pass.type} · ${pass.duration}</p>`,
  })}

  <div class="container">
    <div class="pass-detail">
      <figure class="pass-detail__art">
        <img src="${withBase(pass.image)}" alt="${pass.alt}" width="1000" height="1000" fetchpriority="high" decoding="async" />
        <figcaption>${pass.code}<br />PAWPALS</figcaption>
      </figure>
      <div class="pass-detail__copy">
        <span class="care-band__kicker">${pass.type}</span>
        <h2>${pass.service}</h2>
        <p>${pass.description}</p>
        <ul class="pass-detail__includes">
          ${pass.includes.map((item) => `<li>${icons.check}<span>${item}</span></li>`).join('')}
        </ul>
        <div class="pass-detail__meta">
          <span><strong>${price}</strong><small>${pass.type === 'Gift pass' ?'Gift value' : 'Demo price'}</small></span>
          <span><strong>${pass.duration}</strong><small>${pass.type === 'Gift pass' ?'Validity' : 'Appointment'}</small></span>
        </div>
        <div class="pass-detail__actions">
          <a class="btn btn--primary" href="${withBase(pass.cta.href)}" data-link>${pass.cta.label}</a>
          <a class="btn btn--ghost" href="${withBase(pass.type === 'Gift pass' ?'/gift-cards' : '/services')}" data-link>${pass.type === 'Gift pass' ?'Gift card details' : 'All services'}</a>
        </div>
        <p class="field__hint">Demo pass. The clinic confirms availability, final price and what is included before anything is booked or paid.</p>
      </div>
    </div>

    <section class="section section--tight" aria-labelledby="related-passes-heading">
      ${sectionHead({
        title: 'Other passes',
        subtitle: 'Three more small permissions from the collection.',
        href: '/passes',
        label: 'All eight passes',
        id: 'related-passes-heading',
      })}
      ${passRail(related, { compact: true })}
    </section>
  </div>

  ${ctaBand({
    title: 'Start with the right one.',
    text: 'Tell us what your pet needs this year and we will point you to the simplest pass — or tell you that a pass is not worth it.',
    primaryHref: '/contact',
    primaryLabel: 'Ask the clinic',
    secondaryHref: '/passes',
    secondaryLabel: 'Browse all passes',
  })}
  `;
}
