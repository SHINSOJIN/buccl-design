import { FlexBox } from '@buccl-ui/core';

import { wrapperStyle } from './style';

import type { FlexBoxProps } from '@buccl-ui/core';

type Props = FlexBoxProps;

const SectionWrapper = ({ sx, ...props }: Props) => {
  return (
    <FlexBox
      as="section"
      flexDirection="column"
      {...props}
      sx={[wrapperStyle, sx]}
    />
  );
};

export default SectionWrapper;
