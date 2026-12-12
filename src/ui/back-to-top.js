/** Show a back-to-top control after the first screen and scroll smoothly. */
export function initBackToTop() {
  const button = document.querySelector('[data-back-to-top]');
  if (!button) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => {
    button.hidden = window.scrollY < 600;
  };

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', update, { passive: true });
  update();
}
