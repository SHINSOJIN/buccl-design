'use client';
import { Box, FlexBox } from '@buccl-ui/core';

import { footerLinkStyle, footerStyle } from './style';

import type { SxProp } from '@buccl-ui/core';

type Props = {
  sx?: SxProp;
};

const Footer = ({ sx }: Props) => {
  return (
    <FlexBox
      as="footer"
      sx={[footerStyle, sx]}
      flexDirection="row"
      justifyContent="space-between"
    >
      <Box as="p" sx={footerLinkStyle}>
        © 2026 BUCCL
      </Box>
    </FlexBox>
  );
};

export default Footer;
