/** Ask the router to change route without importing it (avoids cycles). */
export function navigateTo(path) {
  window.dispatchEvent(new CustomEvent('app:navigate', { detail: path }));
}

/** Re-render the current route in place. */
export function refreshPage() {
  window.dispatchEvent(new Event('app:refresh'));
}
