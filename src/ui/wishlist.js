/** Saved-item hearts: click handling, state sync and feedback. */
import { isSaved, subscribe, toggleSaved } from '../lib/wishlist.js';
import { showToast } from './toast.js';

function syncButton(button) {
  const slug = button.dataset.wishlist;
  if (!slug) return;
  const name = button.dataset.name || 'this item';
  const saved = isSaved(slug);
  button.setAttribute('aria-pressed', String(saved));
  button.setAttribute(
    'aria-label',
    saved ? `Remove ${name} from your list` : `Save ${name} to your list`
  );
}

function syncAll(scope = document) {
  scope.querySelectorAll('[data-wishlist]').forEach(syncButton);
}

export function syncWishlist(scope = document) {
  syncAll(scope);
}

export function initWishlist() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-wishlist]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    const name = button.dataset.name || 'Item';
    const saved = toggleSaved(button.dataset.wishlist);
    showToast(saved ? `${name} saved to your list` : `${name} removed from your list`);
    syncAll();
  });

  subscribe(() => syncAll());
  document.addEventListener('route:rendered', () => syncAll());
  syncAll();
}
