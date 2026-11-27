import { css, typographyStyle } from '@buccl-ui/core';

import type { Theme } from '@buccl-ui/core';

export const paletteTitleStyle = (theme: Theme) => css`
  && {
    margin-top: 48px;
    margin-bottom: 12px;
    color: ${theme.semantic.foreground.neutral.strong};

    ${typographyStyle('headline2', 'bold')}

    &:first-of-type {
      margin-top: 0px;
    }
  }
`;
