import { css } from '@buccl-ui/core';

import type { Theme } from '@buccl-ui/core';

export const gridHeaderStyle = (theme: Theme) => css`
  border-bottom: 1px solid ${theme.semantic.line.neutral.tertiary};
`;

export const gridHeadCellStyle = css`
  padding-bottom: 16px;
  padding-right: 24px;
  white-space: nowrap;
`;

export const gridCellStyle = css`
  padding-top: 16px;
  padding-right: 24px;
  white-space: nowrap;
`;
