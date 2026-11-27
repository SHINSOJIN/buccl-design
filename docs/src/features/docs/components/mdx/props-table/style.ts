import { css } from '@buccl-ui/core';

import type { Theme } from '@buccl-ui/core';

export const defaultValueStyle = (theme: Theme) => css`
  & > code {
    color: ${theme.semantic.foreground.neutral.tertiary};
    background-color: ${theme.semantic.surface.neutral.secondary};
  }
`;
