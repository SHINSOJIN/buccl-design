import type { PortalProps } from '../portal/types';
import type { Merge } from '@buccl-ui/engine';

export type PortalOrFragmentProps = Merge<
  PortalProps,
  {
    disablePortal?: boolean;
  }
>;
