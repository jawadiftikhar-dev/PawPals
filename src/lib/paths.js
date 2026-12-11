/**
 * GitHub Pages project site base path.
 *
 * The repository is deployed at https://jawadiftikhar-dev.github.io/PawPals/
 * so every internal link and public asset must include this prefix. Keeping
 * the prefix in one place makes the project easy to move to a custom domain
 * later: change basePath here and `base` in vite.config.js.
 */
export const basePath = '/PawPals/';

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
