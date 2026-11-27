import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import { BUBBLE_DEFAULT_MAX_WIDTH } from './constants';
import { bubbleContentStyle, bubbleStyle, bubbleTimeStyle } from './style';

import type { BubbleProps } from './types';
import type { DefaultComponentPropsInternal } from '@montage-ui/engine';

/**
 * A chat message bubble. The root is the full-width row that aligns the
 * bubble by `sender`; `ref` and the rest of the props go to that row.
 */
const Bubble = forwardRef<
  HTMLDivElement,
  DefaultComponentPropsInternal<BubbleProps, 'div'>
>(
  (
    {
      sender,
      withTail = true,
      time,
      dateTime,
      maxWidth = BUBBLE_DEFAULT_MAX_WIDTH,
      children,
      xs,
      sm,
      md,
      lg,
      xl,
      ...props
    },
    ref,
  ) => {
    const hasTime = time !== undefined && time !== null && time !== false;

    return (
      <Box
        ref={ref}
        data-sender={sender}
        {...props}
        sx={[bubbleStyle({ sender, xs, sm, md, lg, xl }), props.sx]}
      >
        <Box
          data-role="bubble-content"
          data-with-tail={withTail}
          sx={bubbleContentStyle({
            sender,
            withTail,
            maxWidth,
            xs,
            sm,
            md,
            lg,
            xl,
          })}
        >
          {children}
        </Box>

        {hasTime && (
          <Box
            as="time"
            data-role="bubble-time"
            dateTime={dateTime}
            sx={bubbleTimeStyle}
          >
            {time}
          </Box>
        )}
      </Box>
    );
  },
);

Bubble.displayName = 'Bubble';

export { Bubble };

export type { BubbleProps };
