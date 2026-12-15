/**
 * GitHub Pages project site base path.
 *
 * The site is deployed on the custom domain https://pawpals.jawadiftikhar.com/
 * so every internal link and public asset resolves from the domain root.
 * Keeping the prefix in one place makes the project easy to move again later:
 * change basePath here and `base` in vite.config.js.
 */
export const basePath = '/';

export function withBase(path = '') {
  if (!path) return basePath;
  if (
    path.startsWith('#') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    /^(?:[a-z]+:)?\/\//i.test(path)
  ) {
    return path;
  }
  if (path.startsWith(basePath)) return path;
  return `${basePath}${path.replace(/^\//, '')}`;
}
