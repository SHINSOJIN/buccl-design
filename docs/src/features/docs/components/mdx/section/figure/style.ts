import { css } from '@buccl-ui/core';

import type { Theme } from '@buccl-ui/core';

export const sectionFigureStyle = css`
  && {
    p {
      margin: 0;
      padding: 0;
    }
  }
`;

export const sectionFigureVariantStyle =
  (variant: 'positive' | 'negative') => (theme: Theme) =>
    css`
      color: ${
        variant === 'positive'
          ? theme.semantic.foreground.positive.primary
          : theme.semantic.foreground.negative.primary
      };
    `;
