/**
 * Route table shared by the client router and the prerender script.
 * Views are pure functions returning HTML strings; mounts run only in the
 * browser after a route renders.
 */
import { homePage, mountHome } from './pages/home.js';
import { servicesPage } from './pages/services.js';
import { shopPage, mountShop } from './pages/shop.js';
import { productPage, mountProduct } from './pages/product.js';
import { appointmentPage, mountAppointment } from './pages/appointment.js';
import { aboutPage } from './pages/about.js';
import { contactPage, mountContact } from './pages/contact.js';
import { faqPage } from './pages/faq.js';
import { checkoutPage, mountCheckout } from './pages/checkout.js';
import { privacyPage } from './pages/privacy.js';
import { termsPage } from './pages/terms.js';
import { templatePage } from './pages/template.js';
import { notFoundPage } from './pages/notFound.js';
import { findProduct, products } from './data/products.js';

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
        'Wellness exams, vaccinations, dental care, surgery, grooming and urgent care under one roof.',
    },
  },
  {
    path: '/shop',
    view: shopPage,
    mount: mountShop,
    meta: {
      title: 'Shop',
      description:
        'A small, considered shelf of beds, toys, walk gear and daily care, chosen by the PawPals clinic team.',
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
    path: '/appointment',
    view: appointmentPage,
    mount: mountAppointment,
    meta: {
      title: 'Book a visit',
      description:
        'Request an appointment at PawPals in under a minute. Choose a service, a date and a time that suits you.',
    },
  },
  {
    path: '/about',
    view: aboutPage,
    meta: {
      title: 'About the clinic',
      description:
        'The people, values and clinic cat behind PawPals Pet Clinic on Willow Lane.',
    },
  },
  {
    path: '/contact',
    view: contactPage,
    mount: mountContact,
    meta: {
      title: 'Contact & hours',
      description:
        'Find PawPals on Willow Lane: address, opening hours, phone, emergency line and a contact form.',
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

/** Every concrete path worth prerendering (static routes + each product). */
export function prerenderPaths() {
  const staticPaths = routes
    .filter((route) => route.path !== '*' && !route.path.includes(':'))
    .map((route) => route.path);
  const productPaths = products.map((product) => `/shop/${product.slug}`);
  return [...staticPaths, ...productPaths];
}
