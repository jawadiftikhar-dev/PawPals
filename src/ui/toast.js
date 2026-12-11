/** Lightweight toast notifications. */
let region = null;

function ensureRegion() {
  if (region?.isConnected) return region;
  region = document.createElement('div');
  region.className = 'toast-region';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  document.body.append(region);
  return region;
}

export function showToast(message) {
  const host = ensureRegion();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  host.append(toast);
  window.setTimeout(() => toast.remove(), 2800);
}
