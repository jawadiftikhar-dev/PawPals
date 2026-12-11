/** PWA install affordance, shown only when the browser offers it. */
import { showToast } from './ui/toast.js';

let deferredPrompt = null;

export function initInstallPrompt() {
  const button = document.getElementById('install-btn');
  if (!button) return;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    button.hidden = false;
  });

  button.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    deferredPrompt = null;
    button.hidden = true;
    showToast(
      choice.outcome === 'accepted'
        ? 'PawPals installed. See you on the home screen.'
        : 'No problem, the site works fine in your browser too.'
    );
  });

  window.addEventListener('appinstalled', () => {
    button.hidden = true;
    deferredPrompt = null;
  });
}
