import type { CheckboxProps } from '../checkbox/types';
import type { DefaultComponentProps } from '@buccl-ui/engine';

export type CheckMarkProps = Omit<
  DefaultComponentProps<CheckboxProps, 'button'>,
  'onChange' | 'value' | 'indeterminate' | 'indeterminateIcon'
>;
