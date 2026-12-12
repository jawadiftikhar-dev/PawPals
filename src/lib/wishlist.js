/** Saved items: a small localStorage-backed list with subscriptions. */
const KEY = 'pawpals-wishlist';
const listeners = new Set();

function read() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((slug) => typeof slug === 'string') : [];
  } catch {
    return [];
  }
}

let saved = new Set(read());

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify([...saved]));
  } catch {
    /* storage unavailable: keep the in-memory list */
  }
  listeners.forEach((fn) => fn(saved));
}

export function isSaved(slug) {
  return saved.has(slug);
}

export function toggleSaved(slug) {
  if (!slug) return false;
  if (saved.has(slug)) saved.delete(slug);
  else saved.add(slug);
  persist();
  return saved.has(slug);
}

export function savedSlugs() {
  return [...saved];
}

export function savedCount() {
  return saved.size;
}

export function clearSaved() {
  saved = new Set();
  persist();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY) return;
    saved = new Set(read());
    listeners.forEach((fn) => fn(saved));
  });
}
