import LnbMobile from '@/features/docs/components/lnb/mobile';
import { MDXProvider } from '@/features/docs/contexts';
import { getAllFrontmatter } from '@/features/docs/helpers/mdx';
import { parseGroupedPages } from '@/features/docs/helpers/pages';
import Gnb from '@/features/layout/components/gnb';
import SkipLink from '@/features/layout/components/skip-link';
import { createMetadata } from '@/helpers/metadata';

import Providers from './providers';

import type { Metadata, Viewport } from 'next';

import '@buccl-ui/core/global.css';

export const metadata: Metadata = createMetadata({
  title: 'Wanted Design System',
  metadataBase: process.env.NEXT_PUBLIC_BASE_PATH!,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: '#ffffff',
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: '#1B1C1E',
    },
  ],
};

const RootLayout = async ({ children }: LayoutProps<'/'>) => {
  const allFrontmatter = await getAllFrontmatter();
  const groupedPages = parseGroupedPages(allFrontmatter);

  return (
    <html suppressHydrationWarning lang="ko">
      <head>
        <meta name="text-scale" content="scale" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="preload stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          rel="preload stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-jp-dynamic-subset.min.css"
        />
      </head>
      <body suppressHydrationWarning>
        <MDXProvider
          allFrontmatter={allFrontmatter}
          groupedPages={groupedPages}
        >
          <Providers>
            <SkipLink />

            <LnbMobile />

            <Gnb />

            {children}
          </Providers>
        </MDXProvider>
      </body>
    </html>
  );
};

export default RootLayout;
