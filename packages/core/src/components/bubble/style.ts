import { css } from '@montage-ui/engine';

import { toCssValue } from '../../utils/internal/css';
import { createResponsiveStyle } from '../../utils/internal/responsive-props';
import { typographyStyle } from '../../utils/typography';

import type { BubbleProps } from './types';
import type { Theme } from '@montage-ui/engine';

type BubbleResponsive = Pick<BubbleProps, 'xs' | 'sm' | 'md' | 'lg' | 'xl'>;

/** The row. It owns the alignment, so callers can stack bubbles as-is. */
export const bubbleStyle =
  ({
    sender,
    xs,
    sm,
    md,
    lg,
    xl,
  }: Pick<BubbleProps, 'sender'> & BubbleResponsive) =>
  (theme: Theme) =>
    css`
      display: flex;
      /* DOM order stays bubble then time; me is mirrored to the end. */
      flex-direction: ${sender === 'me' ? 'row-reverse' : 'row'};
      align-items: flex-end;
      gap: ${theme.spacing[4]};
      width: 100%;
      box-sizing: border-box;

      ${createResponsiveStyle(
        { xs, sm, md, lg, xl },
        theme,
      )(
        (params) => css`
          ${params?.sx}
        `,
      )}
    `;

export const bubbleContentStyle =
  ({
    sender,
    withTail,
    maxWidth,
    xs,
    sm,
    md,
    lg,
    xl,
  }: Pick<BubbleProps, 'sender' | 'withTail' | 'maxWidth'> &
    BubbleResponsive) =>
  (theme: Theme) =>
    css`
      box-sizing: border-box;
      min-width: 0;
      max-width: ${toCssValue(maxWidth)};
      padding: ${theme.spacing[8]} ${theme.spacing[12]};
      border-radius: ${theme.radius[16]};

      /* Keep the caller's line breaks, keep Korean words whole, and break
         long words or URLs anywhere rather than overflowing the bubble. */
      white-space: pre-wrap;
      word-break: keep-all;
      overflow-wrap: anywhere;
      ${typographyStyle('body2', 'regular')}

      ${bubbleColorStyle({ sender }, theme)}
      ${withTail && bubbleTailStyle({ sender }, theme)}

      /* Backgrounds are dropped in forced colors; keep the shape visible. */
      @media (forced-colors: active) {
        outline: ${theme.primitive[1]} solid CanvasText;
      }

      ${createResponsiveStyle(
        { xs, sm, md, lg, xl },
        theme,
      )(
        (params) => css`
          ${
            params?.maxWidth !== undefined &&
            css`
              max-width: ${toCssValue(params.maxWidth)};
            `
          }
        `,
      )}
    `;

const bubbleColorStyle = (
  { sender }: Pick<BubbleProps, 'sender'>,
  theme: Theme,
) => {
  switch (sender) {
    case 'me':
      return css`
        background-color: ${theme.semantic.surface.brand.primary};
        color: ${theme.semantic.static.white};
      `;
    case 'other':
      return css`
        background-color: ${theme.semantic.surface.neutral.secondary};
        color: ${theme.semantic.foreground.neutral.primary};
      `;
  }
};

/**
 * The tail is the sender-side bottom corner drawn with a smaller radius.
 * Being part of the same box, it always has the bubble's own color (light,
 * dark, translucent surfaces and forced colors alike) and never overlaps it.
 * Logical corners follow the row direction, so RTL mirrors it too.
 */
const bubbleTailStyle = (
  { sender }: Pick<BubbleProps, 'sender'>,
  theme: Theme,
) => {
  switch (sender) {
    case 'me':
      return css`
        border-end-end-radius: ${theme.radius[4]};
      `;
    case 'other':
      return css`
        border-end-start-radius: ${theme.radius[4]};
      `;
  }
};

export const bubbleTimeStyle = (theme: Theme) => css`
  flex-shrink: 0;
  white-space: nowrap;
  color: ${theme.semantic.foreground.neutral.secondary};
  ${typographyStyle('caption1', 'regular')}
`;
