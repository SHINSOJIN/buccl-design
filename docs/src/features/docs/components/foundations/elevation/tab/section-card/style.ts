import { css } from '@buccl-ui/core';

import type { Theme } from '@buccl-ui/core';

export const sectionCardStyle = (theme: Theme) => css`
  border-radius: 24px;

  &::after {
    border-color: ${theme.semantic.line.neutral.tertiary};
  }
`;
