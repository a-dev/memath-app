/** The deploy's base path without a trailing slash: `''` live, `/memath-app` on the preview. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * An internal link with the deploy's base path in front, so the github.io preview under
 * `/memath-app` works. `url('/help')` is `/help` live and `/memath-app/help` on the preview.
 * Every internal `href` and `src` goes through this.
 */
export function url(path: string): string {
  if (path === '/' || path === '') return BASE === '' ? '/' : BASE;
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}
