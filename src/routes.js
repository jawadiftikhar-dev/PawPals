/**
 * Route table shared by the client router and the prerender script.
 * Views are pure functions returning HTML strings; mounts run only in the
 * browser after a route renders.
 */
import { homePage, mountHome } from './pages/home.js';
import { servicesPage } from './pages/services.js';
import { shopPage, mountShop } from './pages/shop.js';
import { productPage, mountProduct } from './pages/product.js';
import { aboutPage } from './pages/about.js';
import { contactPage, mountContactPage } from './pages/contact.js';
import { faqPage } from './pages/faq.js';
import { checkoutPage, mountCheckout } from './pages/checkout.js';
import { privacyPage } from './pages/privacy.js';
import { termsPage } from './pages/terms.js';
import { templatePage } from './pages/template.js';
import { membershipPage } from './pages/membership.js';
import { journalPage, journalPostPage } from './pages/journal.js';
import { wishlistPage, mountWishlistPage } from './pages/wishlist.js';
import { cartPage, mountCartPage } from './pages/cart.js';
import { collectionsPage } from './pages/collections.js';
import { collectionPage } from './pages/collection.js';
import { visitPage } from './pages/visit.js';
import { groomingPage } from './pages/grooming.js';
import { deliveryPage } from './pages/delivery.js';
import { giftCardsPage } from './pages/giftCards.js';
import { passesPage } from './pages/passes.js';
import { passPage } from './pages/pass.js';
import { notFoundPage } from './pages/notFound.js';
import { findProduct, products } from './data/products.js';
import { findPost, journalPosts } from './data/journal.js';
import { collections, findCollection } from './data/collections.js';
import { findPass, passes } from './data/passes.js';

export const routes = [
  {
    path: '/',
    view: homePage,
    mount: mountHome,
    meta: {
      title: 'Free pet clinic & shop website template',
      description:
        'Free, open-source multipage pet clinic & shop website template built with Vite, vanilla JavaScript and PWA. Live demo, source download and custom development.',
    },
  },
  {
    path: '/services',
    view: servicesPage,
    meta: {
      title: 'Services',
      description:
        'Wellness, dental, senior, training and gifting services at PawPals, each with an illustrated pass and a clear price.',
    },
  },
  {
    path: '/shop',
    view: shopPage,
    mount: mountShop,
    meta: {
      title: 'Shop',
      description:
        'A curated shelf of 18 beds, bowls, toys, food, grooming, walk gear and daily care, chosen by the PawPals clinic team.',
    },
  },
  {
    path: '/shop/:slug',
    view: productPage,
    mount: mountProduct,
    meta: (params) => {
      const product = findProduct(params.slug);
      return product
        ? { title: product.name, description: product.blurb }
        : { title: 'Product not found', description: 'That product is no longer on the shelf.', noindex: true };
    },
  },
  {
    path: '/cart',
    view: cartPage,
    mount: mountCartPage,
    meta: {
      title: 'Your basket',
      description: 'A last look at your PawPals basket before checkout.',
      noindex: true,
    },
  },
  {
    path: '/wishlist',
    view: wishlistPage,
    mount: mountWishlistPage,
    meta: {
      title: 'Saved items',
      description: 'The PawPals products you have saved on this device.',
      noindex: true,
    },
  },
  {
    path: '/membership',
    view: membershipPage,
    meta: {
      title: 'The PawPals care plan',
      description:
        'A monthly care plan for routine exams, vaccines, dental checks and everyday advice from the PawPals clinic team.',
    },
  },
  {
    path: '/collections',
    view: collectionsPage,
    meta: {
      title: 'Collections',
      description:
        'Shop PawPals by collection: dogs and cats, toys and play, home and comfort, grooming and care. A considered shelf for every day.',
    },
  },
  {
    path: '/collections/:slug',
    view: collectionPage,
    meta: (params) => {
      const collection = findCollection(params.slug);
      return collection
        ? { title: collection.title, description: collection.intro }
        : { title: 'Collection not found', description: 'That collection is no longer on the shelf.', noindex: true };
    },
  },
  {
    path: '/visit',
    view: visitPage,
    meta: {
      title: 'Plan your visit',
      description:
        'What to expect at a PawPals appointment: parking, accessibility, what to bring and how we keep the room calm.',
    },
  },
  {
    path: '/grooming',
    view: groomingPage,
    meta: {
      title: 'Grooming & care',
      description:
        'Gentle grooming at PawPals: baths, brush-outs, nail trims, de-shedding and coat care, plus the products we use at home.',
    },
  },
  {
    path: '/delivery',
    view: deliveryPage,
    meta: {
      title: 'Delivery & returns',
      description:
        'PawPals pickup, local delivery and returns: free clinic pickup, Rs 250 local delivery around Islamabad and 30-day returns.',
    },
  },
  {
    path: '/gift-cards',
    view: giftCardsPage,
    meta: {
      title: 'Gift cards',
      description:
        'PawPals gift cards for clinic visits, grooming and the shop. Choose Rs 5,000, Rs 10,000, Rs 20,000 or a custom amount at the front desk.',
    },
  },
  {
    path: '/passes',
    view: passesPage,
    meta: {
      title: 'Passes & cards',
      description:
        'Eight illustrated PawPals passes: puppy first visit, dental care, senior wellness, walk and train, annual wellness, and three gift cards.',
    },
  },
  {
    path: '/passes/:slug',
    view: passPage,
    meta: (params) => {
      const pass = findPass(params.slug);
      return pass
        ? { title: pass.title, description: pass.note }
        : { title: 'Pass not found', description: 'That pass is no longer in the collection.', noindex: true };
    },
  },
  {
    path: '/journal',
    view: journalPage,
    meta: {
      title: 'The care journal',
      description:
        'Practical pet-care notes from the PawPals clinic team: first visits, dental care, calmer appointments and everyday prevention.',
    },
  },
  {
    path: '/journal/:slug',
    view: journalPostPage,
    meta: (params) => {
      const post = findPost(params.slug);
      return post
        ? { title: post.title, description: post.excerpt }
        : { title: 'Journal note not found', description: 'That note is not in the journal.', noindex: true };
    },
  },
  {
    path: '/appointment',
    view: contactPage,
    mount: mountContactPage,
    meta: {
      title: 'Book a visit',
      description:
        'Request an appointment at PawPals and find the clinic, hours and contact details on the same page.',
      noindex: true,
    },
  },
  {
    path: '/about',
    view: aboutPage,
    meta: {
      title: 'About the clinic',
      description:
        'The people, values and clinic cat behind PawPals Pet Clinic in Islamabad.',
    },
  },
  {
    path: '/contact',
    view: contactPage,
    mount: mountContactPage,
    meta: {
      title: 'Book a visit & contact',
      description:
        'Request an appointment, send a message, or find PawPals in F-7/1, Islamabad and the Karachi grooming studio.',
    },
  },
  {
    path: '/faq',
    view: faqPage,
    meta: {
      title: 'Good questions',
      description:
        'Answers to the questions pet owners ask most about visiting, care and the shop.',
    },
  },
  {
    path: '/checkout',
    view: checkoutPage,
    mount: mountCheckout,
    meta: {
      title: 'Checkout',
      description: 'Review your basket and place a pickup or delivery order.',
      noindex: true,
    },
  },
  {
    path: '/privacy',
    view: privacyPage,
    meta: {
      title: 'Privacy policy',
      description: 'What this website stores, and how PawPals handles your details.',
    },
  },
  {
    path: '/terms',
    view: termsPage,
    meta: {
      title: 'Terms of use',
      description: 'Appointments, shop orders, payments and the fine print for PawPals Pet Clinic.',
    },
  },
  {
    path: '/template',
    view: templatePage,
    meta: {
      title: 'Free website template download',
      description:
        'Download PawPals, a free open-source multipage pet clinic and shop website template built with Vite, vanilla JavaScript and PWA. Hire Jawad Iftikhar for a custom build.',
    },
  },
  {
    path: '*',
    view: notFoundPage,
    meta: {
      title: 'Page not found',
      description: 'That page wandered off. Head back home or browse the clinic.',
      noindex: true,
    },
  },
];

/** Match a path against the table, returning { route, params }. */
export function matchPath(path) {
  for (const route of routes) {
    if (route.path === '*') continue;
    const pattern = route.path.split('/').filter(Boolean);
    const segments = path.split('/').filter(Boolean);
    if (pattern.length !== segments.length) continue;

    const params = {};
    let ok = true;
    for (let i = 0; i < pattern.length; i += 1) {
      const part = pattern[i];
      if (part.startsWith(':')) params[part.slice(1)] = decodeURIComponent(segments[i]);
      else if (part !== segments[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return { route, params };
  }
  return { route: routes.find((route) => route.path === '*'), params: {} };
}

/** Every concrete path worth prerendering (static routes + products + journal notes). */
export function prerenderPaths() {
  const staticPaths = routes
    .filter((route) => route.path !== '*' && !route.path.includes(':'))
    .map((route) => route.path);
  const productPaths = products.map((product) => `/shop/${product.slug}`);
  const journalPaths = journalPosts.map((post) => `/journal/${post.slug}`);
  const collectionPaths = collections.map((collection) => `/collections/${collection.slug}`);
  const passPaths = passes.map((pass) => `/passes/${pass.slug}`);
  return [...staticPaths, ...productPaths, ...journalPaths, ...collectionPaths, ...passPaths];
}
