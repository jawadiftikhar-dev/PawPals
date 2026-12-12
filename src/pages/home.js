import { icons } from '../components/icons.js';
import {
  collectionCard,
  hoursList,
  journalCard,
  productCard,
  sectionHead,
  visitSteps,
} from '../components/templates.js';
import { products, formatPrice } from '../data/products.js';
import { collections } from '../data/collections.js';
import { journalPosts } from '../data/journal.js';
import { site } from '../data/site.js';
import { team } from '../data/team.js';
import { submitForm } from '../lib/form-queue.js';
import { navigateTo } from '../lib/navigate.js';
import { withBase } from '../lib/paths.js';

const featuredProducts = products.filter((product) => product.featured);
const walkPicks = ['woven-lead', 'travel-bottle', 'woven-collar']
  .map((slug) => products.find((product) => product.slug === slug))
  .filter(Boolean);

const carouselActions = `<button class="round-btn" type="button" data-carousel-prev aria-label="Previous products">${icons.arrowLeft}</button>
  <button class="round-btn" type="button" data-carousel-next aria-label="Next products">${icons.arrowRight}</button>`;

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
                <a class="pill" href="${withBase('/shop?category=food')}" data-link>Food</a>
                <a class="pill" href="${withBase('/shop?category=toys')}" data-link>Toys</a>
                <a class="pill" href="${withBase('/shop?category=home')}" data-link>Home</a>
                <a class="pill" href="${withBase('/shop?category=grooming')}" data-link>Grooming</a>
                <a class="pill" href="${withBase('/shop?category=walk')}" data-link>Walk</a>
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
                <img src="${withBase('/hero/hero-v2.webp')}" alt="A golden retriever and tabby cat resting on a bouclé bed with a bowl and food bag" width="896" height="1152" fetchpriority="high" decoding="async" />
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
          ${featuredProducts.map(productCard).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section section--flush-top" aria-labelledby="collections-heading">
    <div class="container">
      ${sectionHead({
        title: 'Collections',
        subtitle: 'Shop by the way your pet lives.',
        href: '/collections',
        label: 'All collections',
        id: 'collections-heading',
      })}
      <div class="collection-grid">
        ${collections.map(collectionCard).join('')}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="edit-heading">
    <div class="container">
      <div class="clinic-edit">
        <div class="clinic-edit__media">
          <div class="clinic-edit__frame">
            <img src="${withBase('/products/bed.webp')}" alt="Grey bouclé PawPals pet bed with a cream cushion" width="900" height="900" loading="lazy" decoding="async" />
          </div>
          <div class="clinic-edit__note">
            <span class="clinic-edit__note-icon">${icons.shield}</span>
            <div>
              <strong>Chosen by the clinic team</strong>
              <p>Nothing we would not use at home.</p>
            </div>
          </div>
        </div>
        <div class="clinic-edit__copy">
          <span class="care-band__kicker">The clinic edit</span>
          <h2 id="edit-heading">A small shelf, chosen slowly.</h2>
          <p>We would rather stock a small shelf we believe in than a warehouse we do not. Every item is checked by the team, used in the clinic and chosen for a real job — not for a trend.</p>
          <ol class="clinic-edit__list">
            <li><span aria-hidden="true">01</span><div><h3>Vet-approved first</h3><p>If it is on the shelf, someone here has used it on their own pet.</p></div></li>
            <li><span aria-hidden="true">02</span><div><h3>Useful, not just cute</h3><p>Beds that wash, toys that last, food that suits a sensitive stomach.</p></div></li>
            <li><span aria-hidden="true">03</span><div><h3>Honest advice, always</h3><p>We will tell you when the cheaper option is the better one.</p></div></li>
          </ol>
          <div class="clinic-edit__actions">
            <a class="btn btn--primary" href="${withBase('/shop')}" data-link>Shop the shelf</a>
            <a class="btn btn--ghost" href="${withBase('/about')}" data-link>Meet the team</a>
          </div>
        </div>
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

  <section class="section section--tight" aria-labelledby="visit-home-heading">
    <div class="container">
      <div class="visit-section">
        <div class="visit-section__head">
          <div>
            <span class="care-band__kicker">The first visit</span>
            <h2 id="visit-home-heading">A calmer kind of visit.</h2>
          </div>
          <p>No rushed appointments, no surprises at the desk. Here is the shape of a first visit, so the unknown feels a little smaller.</p>
        </div>
        ${visitSteps()}
        <div class="visit-banner">
          <img src="${withBase('/journal/calm-visits.webp')}" alt="A grey tabby cat resting in a soft carrier with a cream blanket" width="1200" height="780" loading="lazy" decoding="async" />
          <div class="visit-banner__quote">
            <span class="tag tag--sage">Low-stress care</span>
            <p>“Calm is not something a pet owes us. It is something we can make room for.”</p>
            <a class="section-head__link" href="${withBase('/visit')}" data-link>Plan your visit ${icons.arrow}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="plan-heading">
    <div class="container">
      <div class="plan-band">
        <div class="plan-band__copy">
          <span class="care-band__kicker">The care plan</span>
          <h2 id="plan-heading">Care, on a calmer schedule.</h2>
          <p>One monthly plan for the routine care: the yearly exams, the next vaccine and the small questions in between. No spreadsheets, and no surprises at the desk.</p>
          <ul class="plan-benefits">
            <li>${icons.check} Two wellness exams a year</li>
            <li>${icons.check} Vaccine and dental reminders</li>
            <li>${icons.check} 10% off the shelf and grooming</li>
          </ul>
          <a class="btn btn--primary" href="${withBase('/membership')}" data-link>Explore the care plan</a>
        </div>
        <div class="plan-visual" aria-hidden="true">
          <div class="plan-card">
            <div class="plan-card__top">
              <span class="plan-card__brand">PawPals</span>
              <span class="plan-card__label">Care Plan</span>
            </div>
            <span class="plan-card__paw">${icons.paw}</span>
            <div class="plan-card__meta"><span>No. 026</span><span>2026</span></div>
            <div class="plan-card__foot"><span>FOR EVERY PAW</span><span>MAPLEWOOD, OR</span></div>
          </div>
          <span class="plan-chip plan-chip--a">2 wellness exams</span>
          <span class="plan-chip plan-chip--b">10% off the shelf</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="walk-edit-heading">
    <div class="container">
      <div class="walk-edit">
        <div class="walk-edit__media">
          <img src="${withBase('/products/carrier.webp')}" alt="Cream canvas PawPals pet carrier with leather handles" width="900" height="900" loading="lazy" decoding="async" />
          <span class="walk-edit__tag">Walk &amp; travel</span>
        </div>
        <div class="walk-edit__copy">
          <span class="care-band__kicker">The walk edit</span>
          <h2 id="walk-edit-heading">Better walks, start here.</h2>
          <p>A better walk is mostly good gear and a little patience. These are the pieces the clinic team reaches for before the lead comes out.</p>
          <ul class="walk-edit__list">
            ${walkPicks
              .map(
                (product) => `<li><a href="${withBase(`/shop/${product.slug}`)}" data-link>
                  <span class="walk-edit__thumb"><img src="${withBase(product.image)}" alt="" width="900" height="900" loading="lazy" /></span>
                  <span class="walk-edit__meta"><strong>${product.name}</strong><small>${product.blurb}</small></span>
                  <span class="walk-edit__price">${formatPrice(product.price)}</span>
                  <span class="walk-edit__arrow" aria-hidden="true">${icons.arrowRight}</span>
                </a></li>`
              )
              .join('')}
          </ul>
          <a class="btn btn--primary" href="${withBase('/shop?category=walk')}" data-link>Shop walk &amp; travel</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="journal-heading">
    <div class="container">
      ${sectionHead({
        title: 'From the care journal',
        subtitle: 'Practical notes from the clinic team, written for real life.',
        href: '/journal',
        label: 'Read the journal',
        id: 'journal-heading',
      })}
      <div class="journal-grid">
        ${journalPosts.slice(0, 3).map(journalCard).join('')}
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="find-us-heading">
    <div class="container">
      <div class="find-us">
        <div class="find-us__copy">
          <span class="care-band__kicker">Find us</span>
          <h2 id="find-us-heading">48 Willow Lane.</h2>
          <p>Two parking spaces, a step-free entrance and a waiting room with space for the big dogs. Walk-ins are welcome before noon; the kettle is usually on.</p>
          ${hoursList()}
          <div class="find-us__contact">
            <a href="${site.phoneHref}">${icons.phone} ${site.phone}</a>
            <a href="${site.emailHref}">${icons.envelope} ${site.email}</a>
          </div>
          <div class="find-us__actions">
            <a class="btn btn--primary" href="${withBase('/visit')}" data-link>Plan your visit</a>
            <a class="btn btn--ghost" href="https://www.openstreetmap.org/search?query=Willow%20Lane%20Maplewood%20Oregon" target="_blank" rel="noopener">Get directions</a>
          </div>
        </div>
        <figure class="map-card find-us__map">
          <span class="map-card__pin" aria-hidden="true">${icons.pin}</span>
          <span class="find-us__map-label">Maplewood, OR<br /><strong>48 Willow Lane</strong></span>
          <figcaption>Free street parking · <a href="https://www.openstreetmap.org/search?query=Willow%20Lane%20Maplewood%20Oregon" target="_blank" rel="noopener">Open map</a></figcaption>
        </figure>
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
