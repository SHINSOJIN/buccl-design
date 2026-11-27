import { css } from '@buccl-ui/core';

import type { Theme } from '@buccl-ui/core';

export const popoverIconStyle = (theme: Theme) => css`
  color: ${theme.semantic.foreground.neutral.primary};
  font-size: 24px;
`;
