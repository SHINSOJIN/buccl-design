import { name, version } from '../package.json';

import rules from './rules';

import type { ESLint, Linter } from 'eslint';

const recommendedRules = {
  '@buccl-ui/icon-button-uses-name': 'warn',
  '@buccl-ui/image-uses-alt': 'warn',
  '@buccl-ui/segmented-control-item-uses-name': 'warn',
} satisfies Record<`@buccl-ui/${keyof typeof rules}`, Linter.RuleEntry>;

const strictRules = {
  '@buccl-ui/icon-button-uses-name': 'error',
  '@buccl-ui/image-uses-alt': 'error',
  '@buccl-ui/segmented-control-item-uses-name': 'error',
} satisfies Record<`@buccl-ui/${keyof typeof rules}`, Linter.RuleEntry>;

const configs = {
  recommended: {
    plugins: ['@buccl-ui'],
    rules: recommendedRules,
  },
  strict: {
    plugins: ['@buccl-ui'],
    rules: strictRules,
  },
} satisfies ESLint.Plugin['configs'];

const plugin = {
  rules,
  configs,
  meta: {
    name,
    version,
  },
} satisfies ESLint.Plugin;

const flatConfig: Record<keyof typeof configs, Linter.FlatConfig> = {
  recommended: {
    name: '@buccl-ui/recommended',
    plugins: {
      '@buccl-ui': plugin,
    },
    rules: recommendedRules,
  } as Linter.FlatConfig,
  strict: {
    name: '@buccl-ui/strict',
    plugins: {
      '@buccl-ui': plugin,
    },
    rules: strictRules,
  } as Linter.FlatConfig,
};

export default plugin;
export { flatConfig, rules, configs, plugin };
