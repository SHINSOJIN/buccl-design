import { run } from 'eslint-vitest-rule-tester';

import imageUsesAltRule from '.';

run({
  name: 'image-uses-alt',
  rule: imageUsesAltRule,
  parserOptions: {
    ecmaVersion: 2015,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  valid: [
    {
      code: `
        import { Avatar } from 'buccl-ui';

        <Avatar alt="User avatar" />
      `,
    },
    {
      code: `
        import { Box } from 'buccl-ui';

        <Box as="img" alt="thumbnail" />
      `,
    },
    {
      code: `
        import { Avatar } from 'other-ui';

        <Avatar />
      `,
    },
  ],
  invalid: [
    {
      code: `
        import { Avatar } from '@buccl-ui/core';

        <Avatar />
      `,
      errors: 1,
    },
    {
      code: `
        import * as montage from 'buccl-ui';

        <montage.Avatar />
      `,
      errors: 1,
    },
    {
      code: `
        import { Avatar as Avatar2 } from 'buccl-ui';

        <Avatar2 />
      `,
      errors: 1,
    },
    {
      code: `
        import { Avatar } from 'buccl-ui';

        <Avatar />
      `,
      errors: 1,
    },
    {
      code: `
        import { Box } from 'buccl-ui';

        <Box as="img" />
      `,
      errors: 1,
    },
    {
      code: `
        import { Thumbnail } from 'buccl-ui';

        <Thumbnail />
      `,
      errors: 1,
    },
    {
      code: `
        import { CardThumbnail } from 'buccl-ui';

        <CardThumbnail />
      `,
      errors: 1,
    },
  ],
});
