# `buccl-ui`

BUCCL 웹 디자인 시스템을 패키지 하나로 제공합니다 — 컴포넌트, 테마, 아이콘, 프레임워크 연동.

Wanted Lab의 디자인 시스템 [Montage](https://montage.wanted.co.kr)(MIT 라이선스)를 바탕으로 합니다. [Emotion](https://github.com/emotion-js/emotion) 기반입니다.

[English](./README.md) | [한국어](./README.ko.md)

## 설치

```sh
pnpm i buccl-ui
```

`react`, `react-dom`(18 또는 19)은 peer dependency입니다.

## 진입점

| import                                     | 내용                                                                                            |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `buccl-ui`                                 | 컴포넌트, 훅, 유틸리티. 테마 · 스타일 API(`ThemeProvider`, `css`, `theme` 등)도 함께 내보냅니다 |
| `buccl-ui/theme`                           | 디자인 토큰과 테마 객체                                                                         |
| `buccl-ui/engine`                          | 스타일 엔진(`Box`, 테마 context, Emotion 헬퍼)                                                  |
| `buccl-ui/icon`                            | 아이콘 컴포넌트                                                                                 |
| `buccl-ui/lottie`                          | Lottie 애니메이션 컴포넌트 — `lottie-web` 설치 필요                                             |
| `buccl-ui/nextjs`                          | Next.js App Router · Pages Router 연동 — `@emotion/server`(와 `next`) 설치 필요                 |
| `buccl-ui/brand`                           | 브랜드 에셋 컴포넌트                                                                            |
| `buccl-ui/global.css`                      | CSS 변수와 reset(`theme.css` + `reset.css`)                                                     |
| `buccl-ui/theme.css`, `buccl-ui/reset.css` | CSS 변수만, reset만                                                                             |

모든 진입점이 스타일 엔진 하나를 함께 쓰므로 `buccl-ui`와 `buccl-ui/engine`은 항상 같은 테마 context를 씁니다.

```tsx
import { Button } from 'buccl-ui';
import { theme } from 'buccl-ui/theme';
```

## Usage

Pretendard 를 사용하기 때문에 폰트를 불러와야 합니다.

```html
<link rel="preconnect" href="https://cdn.jsdelivr.net" />
<link
  rel="stylesheet"
  as="style"
  crossorigin
  href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-jp-dynamic-subset.min.css"
/>
<link
  rel="stylesheet"
  as="style"
  crossorigin
  href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css"
/>
```

### React

```tsx
import { ThemeProvider } from 'buccl-ui';
// App.tsx
import { createRoot } from 'react-dom/client';

import App from './App';

import 'buccl-ui/global.css';

const root = createRoot(document.getElementById('app')!);

root.render(
  <ThemeProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProvider>,
);
```

만약, scss 혹은 styled-components 등을 사용한다면

[Pretend 옵션](https://emotion.sh/docs/@emotion/cache#prepend)을 사용하면 스타일 태그를 DOM 노드에 앞부분에 추가할지 여부를 설정할 수 있습니다.

```tsx
import { ThemeProvider, CacheProvider, createCache } from 'buccl-ui';
// App.tsx
import { createRoot } from 'react-dom/client';

import App from './App';

import 'buccl-ui/global.css';

const root = createRoot(document.getElementById('app')!);

const cache = createCache({ key: 'montage', prepend: true });

root.render(
  <CacheProvider value={cache}>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </CacheProvider>,
);
```

### Next.js App router

```sh
pnpm i @emotion/server
```

```tsx
// app/layout.tsx
'use client';
import { ThemeProvider } from 'buccl-ui';
import { AppRouterCacheProvider } from 'buccl-ui/nextjs';

import type { PropsWithChildren } from 'react';

import 'buccl-ui/global.css';

const RootLayout = (props: PropsWithChildren) => {
  return (
    <html suppressHydrationWarning>
      <head>
        {/* Pretendard 폰트 — 위 Usage의 스타일시트와 같습니다 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          crossOrigin=""
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-jp-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          crossOrigin=""
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css"
        />
      </head>
      <body>
        <ThemeProvider>
          <AppRouterCacheProvider>{props.children}</AppRouterCacheProvider>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
```

만약, scss 혹은 styled-components 등을 사용한다면

[Pretend 옵션](https://emotion.sh/docs/@emotion/cache#prepend)을 사용하면 스타일 태그를 DOM 노드에 앞부분에 추가할지 여부를 설정할 수 있습니다.

```tsx
// app/layout.tsx
'use client';
import { ThemeProvider } from 'buccl-ui';
import { AppRouterCacheProvider } from 'buccl-ui/nextjs';
import { ThemeProvider as StyledComponentsProvider } from 'styled-components';

import type { PropsWithChildren } from 'react';

import 'buccl-ui/global.css';

const RootLayout = (props: PropsWithChildren) => {
  return (
    <html suppressHydrationWarning>
      <head>
        {/* Pretendard 폰트 — 위 Usage의 스타일시트와 같습니다 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          crossOrigin=""
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-jp-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          crossOrigin=""
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css"
        />
      </head>
      <body>
        <ThemeProvider provider={StyledComponentsProvider}>
          <AppRouterCacheProvider options={{ prepend: true }}>
            {props.children}
          </AppRouterCacheProvider>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
```

### Next.js Page router

```sh
pnpm i @emotion/server
```

```tsx
// _app.tsx
import { ThemeProvider } from 'buccl-ui';
import { AppCacheProvider } from 'buccl-ui/nextjs';

import type { EmotionCacheProviderProps } from 'buccl-ui/nextjs';
import type { AppProps } from 'next/app';

import 'buccl-ui/global.css';

const MyApp = ({
  Component,
  pageProps,
  emotionCache,
}: AppProps & EmotionCacheProviderProps) => {
  return (
    <AppCacheProvider emotionCache={emotionCache}>
      <ThemeProvider>
        <Component {...pageProps} />
      </ThemeProvider>
    </AppCacheProvider>
  );
};

export default MyApp;
```

```tsx
// _document.tsx
import { DocumentHeadTags, documentGetInitialProps } from 'buccl-ui/nextjs';
import Document, { Head, Html, Main, NextScript } from 'next/document';

import type { DocumentHeadTagsProps } from 'buccl-ui/nextjs';
import type { DocumentContext, DocumentInitialProps } from 'next/document';

class MyDocument extends Document<DocumentHeadTagsProps> {
  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps> {
    const initialProps = await documentGetInitialProps(Document, ctx);

    return initialProps;
  }

  render() {
    return (
      <Html lang="en">
        <Head>
          <DocumentHeadTags {...this.props} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
```

만약, scss 혹은 styled-components 등을 사용한다면

[Pretend 옵션](https://emotion.sh/docs/@emotion/cache#prepend)을 사용하면 스타일 태그를 DOM 노드에 앞부분에 추가할지 여부를 설정할 수 있습니다.

```tsx
// _document.tsx
import {
  createCache,
  DocumentHeadTags,
  documentGetInitialProps,
} from 'buccl-ui/nextjs';
import Document, { Head, Html, Main, NextScript } from 'next/document';
import { ServerStyleSheet, ThemeProvider } from 'styled-components';

import type { DocumentHeadTagsProps } from 'buccl-ui/nextjs';
import type { DocumentContext, DocumentInitialProps } from 'next/document';

const createEmotionCache = () => {
  let insertionPoint;

  if (typeof document !== 'undefined') {
    const emotionInsertionPoint = document.querySelector<HTMLMetaElement>(
      'meta[name="emotion-insertion-point"]',
    );
    insertionPoint = emotionInsertionPoint ?? undefined;
  }

  return createCache({ key: 'montage', insertionPoint, prepend: true });
};

const emotionCache = createEmotionCache();

class MyDocument extends Document<DocumentHeadTagsProps> {
  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps> {
    const styledComponentsSheet = new ServerStyleSheet();

    try {
      const initialProps = await documentGetInitialProps(Document, ctx, {
        emotionCache,
        plugins: [
          {
            enhanceApp: (App) => (props) =>
              styledComponentsSheet.collectStyles(<App {...props} />),
            resolveProps: async (props) => {
              return {
                ...props,
                styles: (
                  <>
                    {props.styles}
                    {styledComponentsSheet.getStyleElement()}
                  </>
                ),
              };
            },
          },
        ],
      });

      return initialProps;
    } finally {
      styledComponentsSheet.seal();
    }
  }

  render() {
    return (
      <Html lang="en">
        <Head>
          <DocumentHeadTags {...this.props} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
```

```tsx
// _app.tsx
import { ThemeProvider } from 'buccl-ui';
import { AppCacheProvider } from 'buccl-ui/nextjs';
import { ThemeProvider as StyledComponentsProvider } from 'styled-components';

import type { EmotionCacheProviderProps } from 'buccl-ui/nextjs';
import type { AppProps } from 'next/app';

import 'buccl-ui/global.css';

const MyApp = ({
  Component,
  pageProps,
  emotionCache,
}: AppProps & EmotionCacheProviderProps) => {
  return (
    <AppCacheProvider emotionCache={emotionCache}>
      <ThemeProvider provider={StyledComponentsProvider}>
        <Component {...pageProps} />
      </ThemeProvider>
    </AppCacheProvider>
  );
};

export default MyApp;
```

## 다크 모드

다크 모드는 기본적으로 비활성화되어 있으며, 모든 페이지가 라이트 테마로 렌더링됩니다. `ThemeProvider`에 `enableDarkMode` prop을 전달하면 활성화됩니다.

```tsx
<ThemeProvider enableDarkMode>
  <App />
</ThemeProvider>
```

`enableDarkMode`를 사용하면:

- 기본적으로 OS 설정(`prefers-color-scheme`)을 따라갑니다.
- 사용자가 선택한 테마는 쿠키(`montage-theme`)에 저장됩니다. 쿠키 도메인은 기본적으로 런타임에 감지되어, 같은 루트 도메인(예: `*.wanted.co.kr`) 아래의 앱들이 테마를 공유합니다. `localhost`, IP, 프리뷰 도메인에서는 host-only 쿠키로 저장됩니다.
- 쿠키 설정은 `cookie` prop으로 바꿀 수 있습니다 — `key`, `domain`(기본 `'auto'`, host-only는 `'none'`, 또는 `.wanted.co.kr` 같은 명시 도메인), `path`, `maxAge`, `sameSite`, `secure`. 같은 루트 도메인의 앱들은 `key`를 통일해야 합니다. 자세한 내용은 `MIGRATION.md`의 `ThemeProvider` 섹션을 참고하세요.
- 저장된 테마는 인라인 스크립트가 첫 페인트 전에 적용합니다. CSP를 사용한다면 스크립트가 실행되도록 `nonce`를 전달하세요.
- 테마 전환 시 CSS transition을 끄고 싶다면 `disableTransitionOnChange`를 전달하세요.

현재 테마를 읽거나 변경하려면 `useThemeControl` 훅을 사용합니다. 서버에서는 테마가 항상 `'light'`로 결정되기 때문에, Next.js 같은 SSR 환경에서 `theme` 값을 그대로 렌더링하면 hydration mismatch가 발생합니다. 테마에 따라 달라지는 출력은 `NoSsr`로 감싸주세요.

```tsx
import { NoSsr, useThemeControl } from 'buccl-ui';

const ThemeToggle = () => {
  const { theme, setTheme } = useThemeControl();

  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      <NoSsr>현재 테마: {theme}</NoSsr>
    </button>
  );
};
```

- `theme`: 화면에 실제로 적용된 테마 (`'light' | 'dark'`)
- `themeOriginValue`: 저장된 설정값 (`'light' | 'dark' | 'system'`)
- `setTheme`: 테마 변경 — `'light'`, `'dark'`, `'system'`을 전달할 수 있습니다.

> **참고 (Next.js):** 테마 감지는 클라이언트에서 동작하므로, 위의 App router 예시처럼 `<html>` 엘리먼트에 `suppressHydrationWarning`을 추가해야 합니다.

현재 테마와 무관하게 특정 영역에 테마를 고정하려면 `ForceTheme`으로 감싸세요.

```tsx
import { ForceTheme } from 'buccl-ui';

<ForceTheme theme="dark">
  <AlwaysDarkSection />
</ForceTheme>;
```

## 라이선스

[MIT](./LICENSE.md) — Copyright (c) 2026 Wanted Lab, Inc. 이 패키지는 Wanted Lab의 Montage를 바탕으로 만들었으며 MIT 라이선스 고지를 그대로 유지합니다.
