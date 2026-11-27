import type { Frontmatter } from '../types';

export const PLATFORM_PATTERN = /(web|design)$/i;
export const PLATFORM_TYPES = ['web', 'design'] as const;
export const PLATFORM_PATTERN_WITHOUT_DESIGN = /(web)$/i;

/** Pages outside `docs/data`; `url` + `isExternal` render as an external link. */
export const DOCS_PAGES: Array<
  Pick<Frontmatter, 'title' | 'slug' | 'url' | 'isExternal'>
> = [
  {
    title: 'Designer',
    slug: ['getting-started'],
  },
  {
    title: 'Terms of use',
    slug: ['getting-started', 'terms-of-use'],
  },
  {
    title: 'Overview',
    slug: ['foundations'],
  },
  {
    title: 'Colors',
    slug: ['foundations', 'base-material', 'colors', 'semantic'],
  },
  {
    title: 'Grid',
    slug: ['foundations', 'base-material', 'grid'],
  },
  {
    title: 'Elevation',
    slug: ['foundations', 'base-material', 'elevation', 'normal'],
  },
  {
    title: 'Typography',
    slug: ['foundations', 'base-material', 'typography'],
  },
  {
    title: 'Icons',
    slug: ['foundations', 'base-material', 'icons'],
  },
  {
    title: 'Overview',
    slug: ['components'],
  },
  {
    title: 'Overview',
    slug: ['utilities'],
  },
  {
    title: 'Overview',
    slug: ['release-note'],
  },
];
