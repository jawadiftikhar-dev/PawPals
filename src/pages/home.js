import { icons } from '../components/icons.js';
import { productCard, sectionHead } from '../components/templates.js';
import { products } from '../data/products.js';
import { team } from '../data/team.js';
import { submitForm } from '../lib/form-queue.js';
import { navigateTo } from '../lib/navigate.js';
import { withBase } from '../lib/paths.js';

const carouselActions = `<button class="round-btn" type="button" data-carousel-prev aria-label="Previous products">${icons.arrowLeft}</button>
  <button class="round-btn" type="button" data-carousel-next aria-label="Next products">${icons.arrowRight}</button>`;

const collections = [
  {
    title: 'Dogs & cats',
    desc: 'Everyday essentials for every companion.',
    href: '/shop',
    image: '/pawpals-hero.avif',
    alt: 'A dog and cat curled up together in the garden',
    icon: icons.paw,
  },
  {
    title: 'Toys & play',
    desc: 'Tug, chase and a little gentle chaos.',
    href: '/shop?category=toys',
    image: '/products/rope.webp',
    alt: 'Cream and sage braided cotton rope toy',
    icon: icons.sparkle,
  },
  {
    title: 'Home & comfort',
    desc: 'Soft places to land at the end of the day.',
    href: '/shop?category=home',
    image: '/products/bed.webp',
    alt: 'Grey bouclé donut pet bed with a cream cushion',
    icon: icons.bed,
  },
  {
    title: 'Health & care',
    desc: 'Calm, considered support for the long run.',
    href: '/shop?category=care',
    image: '/products/chews.webp',
    alt: 'Glass jar of amber calming chews',
    icon: icons.shield,
  },
];

const careRows = [
  {
    name: 'Wellness exams',
    desc: 'A full check-up and a plan for the year ahead.',
    note: '30 min',
  },
  {
    name: 'Vaccinations',
    desc: 'Core and lifestyle vaccines, with gentle reminders.',
    note: '15 min',
  },
  {
    name: 'Dental care',
    desc: 'Checks, cleaning and treatment under monitoring.',
    note: 'Half day',
  },
  {
    name: 'Urgent care',
    desc: 'Same-day visits and a 24/7 emergency line.',
    note: 'Same day',
  },
];

function collectionCard(item) {
  return `<a class="collection-card" href="${withBase(item.href)}" data-link>
    <div class="collection-card__media-wrap">
      <div class="collection-card__media">
        <img src="${withBase(item.image)}" alt="${item.alt}" width="900" height="900" loading="lazy" decoding="async" />
      </div>
      <span class="collection-card__icon" aria-hidden="true">${item.icon}</span>
    </div>
    <div class="collection-card__body">
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <span class="collection-card__link">Shop now ${icons.arrowRight}</span>
    </div>
  </a>`;
}

export function homePage() {
  return `
  <section class="hero" aria-labelledby="hero-title">
    <div class="container">
      <div class="hero-panel">
        <div class="hero-grid">
          <div class="hero-copy">
            <h1 id="hero-title">Care, comfort <br />and joy — <br />for every paw.</h1>
            <p class="hero-lede">Vet-approved essentials and a neighbourhood clinic that knows your pet by name. Everything you need, under one roof.</p>

            <form class="hero-search" id="hero-search" role="search">
              <label class="visually-hidden" for="hero-search-input">Search the shop</label>
              <input id="hero-search-input" name="q" type="search" placeholder="Search products, categories…" autocomplete="off" />
              <button type="submit" aria-label="Search the shop">${icons.arrowUpRight}</button>
            </form>

            <div class="hero-mobile-cta">
              <a class="btn btn--primary" href="${withBase('/appointment')}" data-link>Book a visit</a>
              <a class="btn btn--ghost" href="${withBase('/services')}" data-link>Services</a>
            </div>

            <div class="hero-cats">
              <p>Popular categories</p>
              <div class="hero-cats__list">
                <a class="pill" href="${withBase('/shop?category=toys')}" data-link>Toys</a>
                <a class="pill" href="${withBase('/shop?category=home')}" data-link>Home</a>
                <a class="pill" href="${withBase('/shop?category=care')}" data-link>Health</a>
                <a class="pill" href="${withBase('/shop?category=gifts')}" data-link>Gifts</a>
              </div>
            </div>

            <a class="team-proof" href="${withBase('/about')}" data-link>
              <span class="avatars" aria-hidden="true">
                ${team.map((member) => `<span>${member.initials}</span>`).join('')}
              </span>
              <span class="team-proof__copy">
                <strong>Your team on Willow Lane</strong>
                <small>Same-day care · 24/7 emergency line</small>
              </span>
              <span class="team-proof__arrow" aria-hidden="true">${icons.arrowUpRight}</span>
            </a>
          </div>

          <div class="hero-visual">
            <div class="hero-photo-wrap">
              <figure class="hero-photo">
                <img src="${withBase('/pawpals-hero.avif')}" alt="A dog and cat curled up together in the garden" width="800" height="471" fetchpriority="high" decoding="async" />
              </figure>
              <div class="hero-badge">
                ${icons.paw}
                <span>Open 6 days<br />Walk-ins before noon</span>
              </div>
            </div>

            <div class="trust-stack">
              <div class="trust-card">
                <span class="trust-card__icon">${icons.shield}</span>
                <div>
                  <strong class="trust-card__title">Vet-approved picks</strong>
                  <p>Chosen by our clinic team</p>
                </div>
              </div>
              <div class="trust-card">
                <span class="trust-card__icon">${icons.truck}</span>
                <div>
                  <strong class="trust-card__title">Local delivery</strong>
                  <p>Same-day around Maplewood</p>
                </div>
              </div>
              <div class="trust-card">
                <span class="trust-card__icon">${icons.returns}</span>
                <div>
                  <strong class="trust-card__title">30-day returns</strong>
                  <p>On unopened products</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="popular-heading">
    <div class="container">
      ${sectionHead({
        title: 'Popular products',
        subtitle: "The team's picks for everyday health and happiness.",
        actions: carouselActions,
        id: 'popular-heading',
      })}
      <div class="product-carousel">
        <div class="product-carousel__track" data-carousel-track tabindex="0" role="region" aria-label="Popular products">
          ${products.map(productCard).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flush-top" aria-labelledby="collections-heading">
    <div class="container">
      ${sectionHead({
        title: 'Collections',
        subtitle: 'Shop by the way your pet lives.',
        id: 'collections-heading',
      })}
      <div class="collection-grid">
        ${collections.map(collectionCard).join('')}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="clinic-heading">
    <div class="container">
      <div class="care-band">
        <div class="care-band__intro">
          <span class="care-band__kicker">The clinic</span>
          <h2 id="clinic-heading">Care when they need it, calm when they don't.</h2>
          <p>Same-day appointments, in-house lab work and a team that sits on the floor with the nervous ones. If you are not sure what to book, start with a wellness exam.</p>
          <div class="care-band__actions">
            <a class="btn btn--primary" href="${withBase('/appointment')}" data-link>Book a visit</a>
            <a class="btn btn--ghost" href="${withBase('/services')}" data-link>Explore services</a>
          </div>
        </div>
        <ul class="care-list">
          ${careRows
            .map(
              (row, index) => `<li>
                <span class="care-list__num" aria-hidden="true">0${index + 1}</span>
                <div>
                  <h3>${row.name}</h3>
                  <p>${row.desc}</p>
                </div>
                <span class="care-list__note">${row.note}</span>
              </li>`
            )
            .join('')}
        </ul>
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="newsletter">
        <div class="newsletter__intro">
          <span class="newsletter__icon" aria-hidden="true">${icons.envelope}</span>
          <div>
            <h2>Good things, once a month.</h2>
            <p>Seasonal care notes, new arrivals and clinic news. No noise, no daily emails.</p>
          </div>
        </div>
        <form class="newsletter__form" id="newsletter-form" novalidate>
          <label class="visually-hidden" for="newsletter-email">Your email address</label>
          <input id="newsletter-email" name="email" type="email" placeholder="Your email address" autocomplete="email" required />
          <button class="btn btn--primary" type="submit">Subscribe</button>
        </form>
        <p class="newsletter__status" role="status" aria-live="polite"></p>
      </div>
    </div>
  </section>
  `;
}

export function mountHome() {
  const searchForm = document.getElementById('hero-search');
  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const query = new FormData(searchForm).get('q')?.toString().trim();
      navigateTo(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop');
    });
  }

  const track = document.querySelector('[data-carousel-track]');
  const previous = document.querySelector('[data-carousel-prev]');
  const next = document.querySelector('[data-carousel-next]');

  if (track && previous && next) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const step = () => {
      const card = track.querySelector('.product-card');
      return card ? card.getBoundingClientRect().width + 18 : 320;
    };

    const updateButtons = () => {
      previous.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };

    previous.addEventListener('click', () => {
      track.scrollBy({ left: -step() * 2, behavior: reduced ? 'auto' : 'smooth' });
    });

    next.addEventListener('click', () => {
      track.scrollBy({ left: step() * 2, behavior: reduced ? 'auto' : 'smooth' });
    });

    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
  }

  const form = document.getElementById('newsletter-form');
  if (form) {
    const status = document.querySelector('.newsletter__status');
    const input = document.getElementById('newsletter-email');
    const button = form.querySelector('[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        status.textContent = 'Please enter a valid email address.';
        input.focus();
        return;
      }

      button.disabled = true;
      button.textContent = 'Joining…';
      const result = await submitForm({ type: 'newsletter', email: value });

      if (result === 'failed') {
        status.textContent =
          'Something went wrong saving your email. Please try again or call the clinic.';
        button.disabled = false;
        button.textContent = 'Subscribe';
        return;
      }

      form.reset();
      status.textContent = "You're on the list. Welcome to PawPals.";
      button.textContent = 'Subscribed';
      window.setTimeout(() => {
        button.disabled = false;
        button.textContent = 'Subscribe';
      }, 3200);
    });
  }
}
