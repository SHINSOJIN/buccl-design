'use client';
import { Global, ThemeProvider, respondMore } from '@buccl-ui/core';
import { AppRouterCacheProvider } from '@buccl-ui/nextjs';

import { RouteContextProvider } from '@/contexts';
import { LnbProvider } from '@/features/docs/components/lnb/contexts';
import { GNB_HEIGHT } from '@/features/layout/constants';

import type { PropsWithChildren } from 'react';

const Providers = ({ children }: PropsWithChildren) => {
  return (
    <RouteContextProvider>
      <AppRouterCacheProvider>
        <ThemeProvider enableDarkMode>
          <LnbProvider>
            {children}

            <Global
              styles={(theme) => ({
                [':root']: {
                  '--gnb-height': `${GNB_HEIGHT}px`,
                  '--layout-padding-inline': '20px',
                  '--layout-max-width': '100%',
                  '--font-family-display':
                    '"Pretendard Variable", "Pretendard JP Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',

                  [respondMore(theme.breakpoint.sm)]: {
                    '--layout-padding-inline': '40px',
                  },

                  [respondMore(theme.breakpoint.lg)]: {
                    '--layout-max-width': '1060px',
                  },

                  [respondMore(theme.breakpoint.xl)]: {
                    '--layout-max-width': '1400px',
                  },
                },
              })}
            />
          </LnbProvider>
        </ThemeProvider>
      </AppRouterCacheProvider>
    </RouteContextProvider>
  );
};

export default Providers;
