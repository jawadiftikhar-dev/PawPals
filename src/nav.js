/** Mobile index-card menu: open/close, focus cycle, Escape, scroll lock. */
export function initNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.getElementById('site-menu');
  if (!toggle || !menu) return;

  const desktop = window.matchMedia('(min-width: 1081px)');
  let open = false;

  function setOpen(next, { restoreFocus = false } = {}) {
    open = next;
    toggle.setAttribute('aria-expanded', String(next));
    toggle.setAttribute('aria-label', next ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', next);
    document.body.classList.toggle('menu-open', next);

    if (next) {
      menu.querySelector('a')?.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => setOpen(!open));

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') {
      setOpen(false, { restoreFocus: true });
      return;
    }
    if (event.key !== 'Tab') return;

    const focusables = [toggle, ...menu.querySelectorAll('a[href], button')];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches && open) setOpen(false);
  });
}
