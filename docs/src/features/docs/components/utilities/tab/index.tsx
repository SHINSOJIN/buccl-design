'use client';
import { Box } from '@montage-ui/core';
import Image from 'next/image';

import { getImageUrl } from '@/helpers/image';

import { wrapperStyle } from './style';

/**
 * Utilities 상단 이미지. 웹 문서만 제공하므로 플랫폼 탭은 두지 않는다.
 */
const UtilitiesTab = () => {
  return (
    <Box sx={wrapperStyle}>
      <Box
        as={Image}
        src={getImageUrl('/utilities/overview/Image.png')}
        width={760}
        height={232}
        alt="Utilities Overview"
        aria-hidden
        fetchPriority="high"
        priority
      />
    </Box>
  );
};

export default UtilitiesTab;
