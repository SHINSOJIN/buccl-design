/**
 * Path for an image in `docs/public`. Images are served from the docs site
 * itself (there is no separate asset host); absolute URLs pass through.
 */
export const getImageUrl = (src: string) => {
  if (/^https?:\/\//.test(src) || src.startsWith('/')) {
    return src;
  }

  return `/${src}`;
};
