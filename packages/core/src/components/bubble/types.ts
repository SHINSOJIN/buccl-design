import type { Merge, ResponsiveProps, WithSxProps } from '@montage-ui/engine';
import type { CSSProperties, ReactNode } from 'react';

export type BubbleDefaultProps = WithSxProps<{
  /**
   * Who sent the message.
   * `me` is aligned to the end of the row with the brand surface,
   * `other` is aligned to the start of the row with the neutral surface.
   */
  sender: 'me' | 'other';
  /**
   * Whether to show the tail on the bottom corner of the sender side.
   * Set `false` for consecutive messages; all four corners are then rounded.
   * @default true
   */
  withTail?: boolean;
  /**
   * The sent time, shown next to the bubble at the bottom
   * (before the bubble for `me`, after it for `other`).
   * Rendered inside a `<time>` element. Formatting is up to the caller.
   */
  time?: ReactNode;
  /** The machine-readable value for the `dateTime` attribute of the `<time>` element. */
  dateTime?: string;
  /**
   * The maximum width of the bubble. Percentages are relative to the row (the root element).
   * Numbers are treated as px.
   * @default '75%'
   */
  maxWidth?: CSSProperties['maxWidth'];
  /** The content of the bubble. Text wraps and keeps line breaks; other nodes are allowed. */
  children?: ReactNode;
}>;

export type BubbleResponsiveProps = ResponsiveProps<
  Pick<BubbleDefaultProps, 'maxWidth'>
>;

export type BubbleProps = Merge<BubbleDefaultProps, BubbleResponsiveProps>;
