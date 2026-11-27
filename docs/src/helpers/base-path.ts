/**
 * Path prefix the docs are served under — `/buccl-design` on GitHub Pages,
 * empty for local development. Set at build time through `DOCS_BASE_PATH`
 * (see `next.config.js`).
 *
 * `next/link` and router navigation add it on their own; paths to files in
 * `docs/public` (images, lottie JSON) must go through `withBasePath`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_DOCS_BASE_PATH ?? '';

/** Adds the base path to a site-relative path. Absolute URLs and already prefixed paths pass through. */
export const withBasePath = (path: string) => {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;

  if (
    BASE_PATH &&
    (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))
  ) {
    return normalized;
  }

  return `${BASE_PATH}${normalized}`;
};
