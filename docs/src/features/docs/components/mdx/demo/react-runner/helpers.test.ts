import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { makeSectionHierarchyCode } from '../../section/hierarchy/helpers';
import { makeSectionVariantDemoCode } from '../../section/variants/helpers';

import type { ReactNode } from 'react';

const PAGE_COUNTER_IMAGE =
  '/components/navigations/page-counter/design/Variants.png';
const CHIP_IMAGE = '/components/actions/chip/design/React.png';
const CAROUSEL_IMAGES = [
  '/components/navigations/pagination-dots/design/Variants.png',
  '/components/navigations/pagination-dots/design/Variants-1.png',
];

/** Loads the runner as the docs build would with `DOCS_BASE_PATH=basePath`. */
const loadRunner = async (basePath: string) => {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_DOCS_BASE_PATH', basePath);

  const { generateElement } = await import('./helpers');
  const { withBasePath } = await import('../../../../../../helpers/base-path');

  // Stand-ins for the core Thumbnail and the docs Carousel (which applies
  // `withBasePath` itself, like the real one).
  const Thumbnail = ({ src }: { src: string }) =>
    React.createElement('img', { src, 'data-role': 'thumbnail' });
  const Carousel = ({ sources }: { sources: Array<string> }) =>
    React.createElement(
      'div',
      null,
      sources.map((source) =>
        React.createElement('img', { key: source, src: withBasePath(source) }),
      ),
    );

  const render = (code: string) => {
    const element = generateElement({
      code,
      scope: {
        import: {
          react: React,
          'buccl-ui': { Thumbnail, PageCounter: () => null },
          'buccl-ui/icon': {},
          internal: { Carousel },
        },
      },
    });

    return renderToStaticMarkup(element as ReactNode);
  };

  return { render };
};

const srcAttributes = (html: string) =>
  [...html.matchAll(/src="([^"]*)"/g)].map(([, src]) => src);

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('live demo runner with a base path', () => {
  it('should prefix the src of components, like the page-counter variants Thumbnail', async () => {
    const { render } = await loadRunner('/buccl-design');
    const code = makeSectionVariantDemoCode(
      ['Thumbnail', 'PageCounter'],
      [],
      [],
      {},
      `<Thumbnail src="${PAGE_COUNTER_IMAGE}" />`,
    );

    expect(srcAttributes(render(code))).toEqual([
      `/buccl-design${PAGE_COUNTER_IMAGE}`,
    ]);
  });

  it('should prefix the src of intrinsic elements, like the chip image option', async () => {
    const { render } = await loadRunner('/buccl-design');
    const code = makeSectionVariantDemoCode(
      ['Thumbnail'],
      [],
      [],
      {},
      `<img style={{ width: 14, height: 14 }} src="${CHIP_IMAGE}" />`,
    );

    expect(srcAttributes(render(code))).toEqual([`/buccl-design${CHIP_IMAGE}`]);
  });

  it('should leave regular expressions, comments and plain strings in the code unchanged', async () => {
    const { render } = await loadRunner('/buccl-design');
    const code = `
      // '/logo.png' in a comment
      const re = /['/logo.png']/;
      const path = '/logo.png';

      const Demo = () => (
        <p data-path={path} data-matches={String(re.test('a'))}>
          {re.source}
        </p>
      );

      export default Demo;
    `;

    const html = render(code);

    expect(html).toContain('data-path="/logo.png"');
    expect(html).toContain('data-matches="false"');
    expect(html).toContain('[&#x27;/logo.png&#x27;]');
  });

  it('should not prefix a path twice', async () => {
    const { render } = await loadRunner('/buccl-design');
    const carousel = makeSectionVariantDemoCode(
      ['Thumbnail'],
      [],
      ['Carousel'],
      {},
      `<Carousel sources={${JSON.stringify(CAROUSEL_IMAGES)}} />`,
    );
    const prefixed = makeSectionHierarchyCode(
      ['Thumbnail'],
      `<Thumbnail src="/buccl-design${PAGE_COUNTER_IMAGE}" />`,
    );

    expect(srcAttributes(render(carousel))).toEqual(
      CAROUSEL_IMAGES.map((image) => `/buccl-design${image}`),
    );
    expect(srcAttributes(render(prefixed))).toEqual([
      `/buccl-design${PAGE_COUNTER_IMAGE}`,
    ]);
  });

  it('should leave absolute and protocol-relative URLs unchanged', async () => {
    const { render } = await loadRunner('/buccl-design');
    const code = makeSectionHierarchyCode(
      ['Thumbnail'],
      `<Thumbnail src="https://example.com/a.png" /><img src="//cdn.example.com/b.png" />`,
    );

    expect(srcAttributes(render(code))).toEqual([
      'https://example.com/a.png',
      '//cdn.example.com/b.png',
    ]);
  });
});

describe('live demo runner srcSet', () => {
  it('should leave srcSet exactly as written', async () => {
    const { render } = await loadRunner('/buccl-design');
    const srcSet = [
      'https://res.cloudinary.com/demo/image/upload/w_400,h_300/sample.jpg 1x',
      `${CHIP_IMAGE} 2x`,
      'data:image/png;base64,iVBORw0KGgo= 3x',
    ].join(', ');
    const code = makeSectionHierarchyCode(
      ['Thumbnail'],
      `<img src="${CHIP_IMAGE}" srcSet="${srcSet}" />`,
    );

    const html = render(code);

    expect(html).toContain(`srcSet="${srcSet}"`);
    expect(srcAttributes(html)).toEqual([`/buccl-design${CHIP_IMAGE}`]);
  });
});

describe('live demo runner without a base path', () => {
  it('should render paths unchanged', async () => {
    const { render } = await loadRunner('');
    const code = makeSectionVariantDemoCode(
      ['Thumbnail'],
      [],
      [],
      {},
      `<Thumbnail src="${PAGE_COUNTER_IMAGE}" /><img src="${CHIP_IMAGE}" />`,
    );

    expect(srcAttributes(render(code))).toEqual([
      PAGE_COUNTER_IMAGE,
      CHIP_IMAGE,
    ]);
  });
});
