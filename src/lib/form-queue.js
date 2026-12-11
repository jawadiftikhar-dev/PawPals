/**
 * Offline-friendly form submission.
 *
 * When VITE_FORM_ENDPOINT is configured the payload is POSTed there. If the
 * network is down it is queued in IndexedDB and replayed by the service
 * worker's background sync. Without an endpoint (this demo) the payload is
 * stored on the device so the flow stays honest and nothing is silently lost.
 */
const DB_NAME = 'pawpals-bookings';
const STORE = 'bookings';
const SYNC_TAG = 'booking-sync';

const endpoint = import.meta.env?.VITE_FORM_ENDPOINT ?? '';

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function saveForLater(data, url = endpoint ?? 'local') {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).add({ url, data, createdAt: new Date().toISOString() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      })
  );
}

export async function registerSync() {
  if (!('serviceWorker' in navigator) || !('SyncManager' in window)) return;
  try {
    const registration = await navigator.serviceWorker.ready;
    await registration.sync.register(SYNC_TAG);
  } catch {
    /* background sync is a progressive enhancement */
  }
}

/**
 * @returns {Promise<'sent'|'queued'|'saved'|'failed'>}
 */
export async function submitForm(payload) {
  const data = { ...payload, submittedAt: new Date().toISOString() };

  if (!endpoint) {
    try {
      await saveForLater(data);
      return 'saved';
    } catch {
      return 'failed';
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    return 'sent';
  } catch {
    try {
      await saveForLater(data);
      await registerSync();
      return 'queued';
    } catch {
      return 'failed';
    }
  }
}
