import { icons } from '../components/icons.js';
import { withBase } from '../lib/paths.js';

export function notFoundPage() {
  return `
  <div class="container">
    <div class="not-found">
      <p class="not-found__code" aria-hidden="true">404</p>
      <h1>This page wandered off</h1>
      <p class="not-found__body">Like a cat through an open door. The link may be old, or the page may have moved.</p>
      <div class="not-found__actions">
        <a class="btn btn--primary" href="${withBase('/')}" data-link>Back to home</a>
        <a class="btn btn--ghost" href="${withBase('/shop')}" data-link>Visit the shop</a>
        <a class="btn btn--ghost" href="${withBase('/services')}" data-link>Browse services</a>
      </div>
      <span class="not-found__paw" aria-hidden="true">${icons.paw}</span>
    </div>
  </div>
  `;
}
