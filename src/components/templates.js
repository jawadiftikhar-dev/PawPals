/** Reusable page fragments. Pure string templates: safe in Node for prerender. */
import { icons } from './icons.js';
import { site } from '../data/site.js';
import { formatPrice } from '../data/products.js';
import { withBase } from '../lib/paths.js';

export function pageIntro({ title, lede = '', crumbs = [], aside = '', variant = '' }) {
  const crumbsHtml = crumbs.length
    ? `<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${withBase('/')}" data-link>Home</a>
        ${crumbs
          .map(
            (crumb) =>
              `<span aria-hidden="true">/</span>${
                crumb.href
                  ? `<a href="${withBase(crumb.href)}" data-link>${crumb.label}</a>`
                  : `<span aria-current="page">${crumb.label}</span>`
              }`
          )
          .join('')}
      </nav>`
    : '';

  return `<div class="container">
    <header class="page-intro${variant ? ` page-intro--${variant}` : ''}">
      ${crumbsHtml}
      <div class="page-intro__row">
        <h1>${title}</h1>
        <div class="page-intro__aside">
          ${lede ? `<p>${lede}</p>` : ''}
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
      <h2${id ? ` id="${id}"` : ''}>${title}</h2>
      ${subtitle ? `<p class="section-head__sub">${subtitle}</p>` : ''}
    </div>
    <div class="section-head__actions">
      ${href ? `<a class="section-head__link" href="${withBase(href)}" data-link>${label}${icons.arrow}</a>` : ''}
      ${actions}
    </div>
  </div>`;
}

export function productCard(product) {
  const badge = product.badge
    ? `<span class="tag tag--${product.badgeTone ?? 'sage'} product-card__badge">${product.badge}</span>`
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
        <button class="product-card__add" type="button" data-add-to-cart="${product.slug}" aria-label="Add ${product.name} to basket">${icons.basket}</button>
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

export function collectionCard(item) {
  const icon = icons[item.icon] ?? icons.paw;
  return `<a class="collection-card" href="${withBase(item.href)}" data-link>
    <div class="collection-card__media-wrap">
      <div class="collection-card__media">
        <img src="${withBase(item.image)}" alt="${item.alt}" width="900" height="900" loading="lazy" decoding="async" />
      </div>
      <span class="collection-card__icon" aria-hidden="true">${icon}</span>
    </div>
    <div class="collection-card__body">
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <span class="collection-card__link">Shop now ${icons.arrowRight}</span>
    </div>
  </a>`;
}

export function visitSteps() {
  const steps = [
    {
      title: 'Before you arrive',
      text: 'Bring records, a favourite blanket and a note of anything that has changed. Tell us if your pet is nervous.',
    },
    {
      title: 'In the room',
      text: 'We start with the story and let your pet settle. Treats, towels and time do most of the work.',
    },
    {
      title: 'The check',
      text: 'A nose-to-tail examination, with any tests explained before they happen. No rushed decisions.',
    },
    {
      title: 'The plan',
      text: 'You leave with a clear plan, a written estimate if needed, and the next step that actually matters.',
    },
  ];

  return `<ol class="visit-steps">
    ${steps
      .map(
        (step, index) => `<li>
          <span class="visit-steps__num" aria-hidden="true">0${index + 1}</span>
          <h3>${step.title}</h3>
          <p>${step.text}</p>
        </li>`
      )
      .join('')}
  </ol>`;
}

export function hoursList() {
  return `<dl class="hours-list">
    ${site.hours.map((row) => `<div><dt>${row.days}</dt><dd>${row.time}</dd></div>`).join('')}
  </dl>`;
}

export function ctaBand({
  title = 'Ready when your pet is.',
  text = 'Book online in under a minute, or call and we will find you a slot.',
  primaryHref = '/appointment',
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
