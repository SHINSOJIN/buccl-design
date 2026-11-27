import { run } from 'eslint-vitest-rule-tester';

import iconButtonUsesNameRule from '.';

run({
  name: 'icon-button-uses-name',
  rule: iconButtonUsesNameRule,

  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  valid: [
    {
      code: `
        import { IconButton } from 'buccl-ui';

        <IconButton aria-label="close" />
      `,
    },
    {
      code: `
        import { Button } from 'buccl-ui';

        <Button iconOnly aria-label="close" />
      `,
    },
    {
      code: `
        import { Button } from 'buccl-ui';

        <Button iconOnly={false} />
      `,
    },
    {
      code: `
        import { IconButton } from 'buccl-ui';

        <IconButton aria-label="close" />
      `,
    },
    {
      code: `
        import { TopNavigationButton } from 'buccl-ui';

        <TopNavigationButton aria-label="close" />
      `,
    },
    {
      code: `
        import { TopNavigationButton } from 'buccl-ui';

        <TopNavigationButton variant="text-button">완료</TopNavigationButton>
      `,
    },
    {
      code: `
        import { TopNavigationButton } from 'buccl-ui';

        <TopNavigationButton variant="back-button" />
      `,
    },
    {
      code: `
        import { ModalNavigationButton } from 'buccl-ui';

        <ModalNavigationButton variant="close-button" />
      `,
    },
    {
      code: `
        import { ModalNavigationButton } from 'buccl-ui';

        <ModalNavigationButton variant={variant} />
      `,
    },
    {
      code: `
        import { IconButton } from 'other-ui';

        <IconButton />
      `,
    },
  ],
  invalid: [
    {
      code: `
        import { IconButton } from '@buccl-ui/core';

        <IconButton />
      `,
      errors: 1,
    },
    {
      code: `
        import * as montage from 'buccl-ui';

        <montage.IconButton />
      `,
      errors: 1,
    },
    {
      code: `
        import { IconButton } from 'buccl-ui';

        <IconButton />
      `,
      errors: 1,
    },
    {
      code: `
        import { Button } from 'buccl-ui';

        <Button iconOnly />
      `,
      errors: 1,
    },
    {
      code: `
        import { ActionAreaButton } from 'buccl-ui';

        <ActionAreaButton iconOnly />
      `,
      errors: 1,
    },
    {
      code: `
        import { FallbackViewActionAreaButton } from 'buccl-ui';

        <FallbackViewActionAreaButton iconOnly />
      `,
      errors: 1,
    },
    {
      code: `
        import { ModalNavigationButton } from 'buccl-ui';

        <ModalNavigationButton />
      `,
      errors: 1,
    },
    {
      code: `
        import { TopNavigationButton } from 'buccl-ui';

        <TopNavigationButton />
      `,
      errors: 1,
    },
    {
      code: `
        import { ModalNavigationButton } from 'buccl-ui';

        <ModalNavigationButton variant="icon-button" />
      `,
      errors: 1,
    },
  ],
});
