import { withBasePath } from './base-path';

/**
 * URL for an image in `docs/public`, served from the docs site itself under
 * its base path. Absolute URLs pass through unchanged.
 */
export const getImageUrl = (src: string) => withBasePath(src);
