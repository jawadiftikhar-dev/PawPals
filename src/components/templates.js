/** Reusable page fragments. Pure string templates: safe in Node for prerender. */
import { icons } from './icons.js';
import { site } from '../data/site.js';
import { formatPrice } from '../data/products.js';
import { withBase } from '../lib/paths.js';

export function pageIntro({ title, lede = '', crumbs = [], aside = '', variant = '' }) {
  const crumbsHtml = crumbs.length
    ?`<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${withBase('/')}" data-link>Home</a>
        ${crumbs
          .map(
            (crumb) =>
              `<span aria-hidden="true">/</span>${
                crumb.href
                  ?`<a href="${withBase(crumb.href)}" data-link>${crumb.label}</a>`
                  : `<span aria-current="page">${crumb.label}</span>`
              }`
          )
          .join('')}
      </nav>`
    : '';

  return `<div class="container">
    <header class="page-intro${variant ?` page-intro--${variant}` : ''}">
      ${crumbsHtml}
      <div class="page-intro__row">
        <h1>${title}</h1>
        <div class="page-intro__aside">
          ${lede ?`<p>${lede}</p>` : ''}
          ${aside}
        </div>
      </div>
      <span class="page-intro__paw" aria-hidden="true">${icons.paw}</span>
    </header>
  </div>`;
}

export function sectionHead({
  title,
  subtitle = '',
  href = '',
  label = 'View all',
  actions = '',
  id = '',
}) {
  return `<div class="section-head">
    <div class="section-head__copy">
      <h2${id ?` id="${id}"` : ''}>${title}</h2>
      ${subtitle ?`<p class="section-head__sub">${subtitle}</p>` : ''}
    </div>
    <div class="section-head__actions">
      ${href ?`<a class="section-head__link" href="${withBase(href)}" data-link>${label}${icons.arrow}</a>` : ''}
      ${actions}
    </div>
  </div>`;
}

export function productCard(product) {
  const badge = product.badge
    ?`<span class="tag tag--${product.badgeTone ?? 'sage'} product-card__badge">${product.badge}</span>`
    : '';

  return `<article class="product-card">
    <a class="product-card__media" href="${withBase(`/shop/${product.slug}`)}" data-link aria-label="View ${product.name}">
      <img src="${withBase(product.image)}" alt="${product.imageAlt}" width="900" height="900" loading="lazy" decoding="async" />
    </a>
    ${badge}
    <button class="product-card__wish" type="button" data-wishlist="${product.slug}" data-name="${product.name}" aria-pressed="false" aria-label="Save ${product.name} to your list">${icons.heart}</button>
    <div class="product-card__body">
      <a class="product-card__name" href="${withBase(`/shop/${product.slug}`)}" data-link>${product.name}</a>
      <p class="product-card__blurb">${product.blurb}</p>
      <div class="product-card__foot">
        <span class="product-card__price">${formatPrice(product.price)}</span>
        <button class="product-card__add" type="button" data-add-to-cart="${product.slug}" aria-label="Add ${product.name} to basket">${icons.plus}<span>Add</span></button>
      </div>
    </div>
  </article>`;
}

export function teamCard(member) {
  return `<article class="team-card">
    <span class="team-card__avatar" aria-hidden="true">${member.initials}</span>
    <h3>${member.name}</h3>
    <p class="team-card__role">${member.role}</p>
    <p>${member.bio}</p>
  </article>`;
}

export function journalCard(post) {
  return `<a class="journal-card" href="${withBase(`/journal/${post.slug}`)}" data-link>
    <div class="journal-card__media">
      <img src="${withBase(post.cover)}" alt="${post.coverAlt}" width="1200" height="800" loading="lazy" decoding="async" />
    </div>
    <div class="journal-card__body">
      <span class="journal-card__meta">${post.category} · ${post.readTime}</span>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <span class="journal-card__link">Read the note ${icons.arrowRight}</span>
    </div>
  </a>`;
}

export function collectionCard(item, index = 0) {
  return `<a class="collection-card" href="${withBase(item.href)}" data-link>
    <div class="collection-card__media">
      <img src="${withBase(item.image)}" alt="${item.alt}" width="900" height="900" loading="lazy" decoding="async" />
      <span class="collection-card__index" aria-hidden="true">0${index + 1}</span>
    </div>
    <div class="collection-card__body">
      <span class="collection-card__kicker">Collection ${String(index + 1).padStart(2, '0')}</span>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <span class="collection-card__link">Explore the edit ${icons.arrowRight}</span>
    </div>
  </a>`;
}

export function planCardVisual() {
  return `<div class="plan-visual" aria-hidden="true">
    <div class="plan-card">
      <div class="plan-card__top">
        <span class="plan-card__brand">PawPals</span>
        <span class="plan-card__label">Care Plan</span>
      </div>
      <div class="plan-card__middle">
        <span class="plan-card__chip"></span>
        <span class="plan-card__script">Care, comfort<br />&amp; joy.</span>
      </div>
      <span class="plan-card__watermark">${icons.paw}</span>
      <div class="plan-card__meta"><span>No. 026</span><span>2026</span></div>
      <div class="plan-card__foot"><span>FOR EVERY PAW</span><span>ISLAMABAD, PK</span></div>
    </div>
    <span class="plan-chip plan-chip--a">2 wellness exams</span>
    <span class="plan-chip plan-chip--b">10% off the shelf</span>
  </div>`;
}

export function passCard(pass, { compact = false } = {}) {
  return `<a class="pass-card pass-card--${pass.tone}${compact ?' pass-card--compact' : ''}" href="${withBase(`/passes/${pass.slug}`)}" data-link>
    <span class="pass-card__code">${pass.code}</span>
    <div class="pass-card__art">
      <img src="${withBase(pass.image)}" alt="${pass.alt}" width="1000" height="1000" loading="lazy" decoding="async" />
    </div>
    <div class="pass-card__body">
      <span class="pass-card__type">${pass.type}</span>
      <h3>${pass.title}</h3>
      ${compact ?'' : `<p>${pass.note}</p>`}
      ${compact ?'' : `<span class="pass-card__link">${pass.linkLabel} ${icons.arrowRight}</span>`}
    </div>
  </a>`;
}

export function passRail(items, { compact = true } = {}) {
  return `<div class="pass-wall${compact ?' pass-wall--compact' : ''}">
    ${items.map((item) => `<div class="pass-wall__item">${passCard(item, { compact })}</div>`).join('')}
  </div>`;
}

export function visitSteps() {
  const steps = [
    {
      phase: 'Before',
      title: 'Before you arrive',
      text: 'Bring records, a favourite blanket and a note of anything that has changed. Tell us if your pet is nervous.',
    },
    {
      phase: 'Arrive',
      title: 'In the room',
      text: 'We start with the story and let your pet settle. Treats, towels and time do most of the work.',
    },
    {
      phase: 'Check',
      title: 'The examination',
      text: 'A nose-to-tail check, with any tests explained before they happen. No rushed decisions.',
    },
    {
      phase: 'Leave',
      title: 'The plan',
      text: 'You leave with a clear plan, a written estimate if needed, and the next step that actually matters.',
    },
  ];

  return `<div class="visit-route">
    <div class="visit-route__head">
      <span>First-visit itinerary</span>
      <span>About 45 minutes</span>
    </div>
    <ol class="visit-steps">
      ${steps
        .map(
          (step, index) => `<li>
            <span class="visit-steps__num" aria-hidden="true">0${index + 1}</span>
            <span class="visit-steps__phase">${step.phase}</span>
            <h3>${step.title}</h3>
            <p>${step.text}</p>
          </li>`
        )
        .join('')}
    </ol>
    <div class="visit-route__foot">
      <span>Start: the front desk</span>
      <span>End: a plan you can keep</span>
    </div>
  </div>`;
}

export function hoursList() {
  return `<dl class="hours-list">
    ${site.hours.map((row) => `<div><dt>${row.days}</dt><dd>${row.time}</dd></div>`).join('')}
  </dl>`;
}

export function ctaBand({
  title = 'Ready when your pet is.',
  text = 'Book online in under a minute, or call and we will find you a slot.',
  primaryHref = '/contact#book',
  primaryLabel = 'Book a visit',
  secondaryHref = site.phoneHref,
  secondaryLabel = `Call ${site.phone}`,
} = {}) {
  return `<section class="section">
    <div class="container">
      <div class="cta-band">
        <div>
          <h2>${title}</h2>
          <p>${text}</p>
        </div>
        <div class="cta-band__actions">
          <a href="${withBase(primaryHref)}" class="btn btn--primary btn--large" data-link>${primaryLabel}</a>
          <a href="${withBase(secondaryHref)}" class="btn btn--ghost">${secondaryLabel}</a>
        </div>
      </div>
    </div>
  </section>`;
}
