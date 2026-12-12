import { icons } from '../components/icons.js';
import { ctaBand, journalCard, pageIntro, sectionHead } from '../components/templates.js';
import { findPost, journalPosts } from '../data/journal.js';
import { site } from '../data/site.js';
import { withBase } from '../lib/paths.js';
import { notFoundPage } from './notFound.js';

function articleSchema(post) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: site.legalName,
      logo: { '@type': 'ImageObject', url: `${site.url}/icon-192.png` },
    },
    image: `${site.url}/og-pawpals.png`,
    mainEntityOfPage: `${site.url}/journal/${post.slug}`,
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function journalPage() {
  const [featured, ...rest] = journalPosts;
  return `
  ${pageIntro({
    title: 'The care journal',
    lede: 'Practical notes from the clinic team: what to look for, what to skip and how to make the everyday care feel a little easier.',
    crumbs: [{ label: 'Journal' }],
    aside: '<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">General information, not veterinary advice.</p>',
  })}

  <div class="container">
    <a class="journal-feature" href="${withBase(`/journal/${featured.slug}`)}" data-link>
      <div class="journal-feature__media">
        <img src="${withBase(featured.cover)}" alt="${featured.coverAlt}" width="1200" height="800" fetchpriority="high" decoding="async" />
      </div>
      <div class="journal-feature__copy">
        <span class="tag tag--sage">Featured · ${featured.category}</span>
        <h2>${featured.title}</h2>
        <p>${featured.excerpt}</p>
        <span class="journal-feature__meta">${featured.author} · ${featured.date} · ${featured.readTime}</span>
        <span class="journal-feature__link">Read the note ${icons.arrowRight}</span>
      </div>
    </a>

    <div class="journal-grid journal-grid--two">
      ${rest.map(journalCard).join('')}
    </div>
  </div>

  ${ctaBand({
    title: 'A question the journal did not answer?',
    text: 'Send it to the clinic. A real person reads every message, and the fastest answer is often a short visit.',
    primaryHref: '/contact#book',
    primaryLabel: 'Book a visit',
  })}
  `;
}

export function journalPostPage(params) {
  const post = findPost(params.slug);
  if (!post) return notFoundPage();

  const related = journalPosts.filter((entry) => entry.slug !== post.slug).slice(0, 2);

  return `
  ${pageIntro({
    title: post.title,
    lede: post.excerpt,
    crumbs: [{ label: 'Journal', href: '/journal' }, { label: post.title }],
    aside: `<p style="margin-top: 14px; font-size: 0.75rem; font-weight: 600;">By ${post.author} · ${post.date} · ${post.readTime}</p>`,
    variant: 'article',
  })}

  <div class="container">
    <div class="article-cover">
      <img src="${withBase(post.cover)}" alt="${post.coverAlt}" width="1200" height="800" fetchpriority="high" decoding="async" />
    </div>

    <div class="article-layout">
      <article class="article-body">
        ${post.sections
          .map(
            (section, index) => `<section>
              <h2>${section.heading}</h2>
              ${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}
              ${index === 0 ?`<blockquote class="article-quote">${post.quote}</blockquote>` : ''}
            </section>`
          )
          .join('')}
        <p class="article-disclaimer">${post.disclaimer}</p>
        <a class="section-head__link" href="${withBase('/journal')}" data-link>Back to the journal ${icons.arrowRight}</a>
      </article>

      <aside class="article-side">
        <div class="aside-card">
          <h2>Need a real answer?</h2>
          <p>A short visit is often the fastest way to sort out a worry. Same-day urgent visits are available.</p>
          <a class="btn btn--primary" href="${withBase('/contact#book')}" data-link>Book a visit</a>
        </div>
        <div class="aside-card">
          <h2>More from the journal</h2>
          <ul class="article-related">
            ${related
              .map(
                (entry) => `<li><a href="${withBase(`/journal/${entry.slug}`)}" data-link>
                  <span class="article-related__thumb"><img src="${withBase(entry.cover)}" alt="" width="1200" height="800" loading="lazy" /></span>
                  <span><strong>${entry.title}</strong><small>${entry.readTime}</small></span>
                </a></li>`
              )
              .join('')}
          </ul>
        </div>
      </aside>
    </div>
  </div>

  <section class="section">
    <div class="container">
      ${sectionHead({
        title: 'Keep reading',
        subtitle: 'A few more notes from the clinic team.',
        href: '/journal',
        label: 'All journal notes',
      })}
      <div class="journal-grid journal-grid--two">
        ${related.map(journalCard).join('')}
      </div>
    </div>
  </section>
  ${articleSchema(post)}
  `;
}
