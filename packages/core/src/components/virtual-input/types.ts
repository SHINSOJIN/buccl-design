import type { WithSxProps } from '@buccl-ui/engine';

export type VirtualCheckboxInputProps = WithSxProps<{
  checked?: boolean;
  bubbles?: boolean;
}>;

export type VirtualValueInputProps = WithSxProps<{
  value?: string | number;
  bubbles?: boolean;
}>;
