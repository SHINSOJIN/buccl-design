// Checks the published `buccl-ui` package from CommonJS: every subpath
// resolves, the subpaths without optional peers load, and the core entry and
// `buccl-ui/engine` share one engine instance.
/* oxlint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');

const SUBPATHS = [
  'buccl-ui',
  'buccl-ui/theme',
  'buccl-ui/engine',
  'buccl-ui/icon',
  'buccl-ui/lottie',
  'buccl-ui/nextjs',
  'buccl-ui/brand',
  'buccl-ui/global.css',
  'buccl-ui/theme.css',
  'buccl-ui/reset.css',
];

for (const subpath of SUBPATHS) {
  assert.ok(require.resolve(subpath), `${subpath} resolves`);
}

// `buccl-ui/lottie` needs `lottie-web` and `buccl-ui/nextjs` needs `next`
// (optional peers), so only the subpaths without optional peers are loaded.
const core = require('buccl-ui');
const theme = require('buccl-ui/theme');
const engine = require('buccl-ui/engine');
const icon = require('buccl-ui/icon');
const brand = require('buccl-ui/brand');

assert.ok(core.Button, 'Button');
assert.ok(core.theme, 'theme');
assert.ok(core.css, 'css');
assert.ok(theme.lightOriginTheme, 'theme subpath');
assert.ok(icon.IconBlank, 'icon subpath');
assert.ok(brand.LogoWanted, 'brand subpath');

// Re-exports from the core entry must be the very same objects as the
// engine subpath — one engine, one set of React contexts.
assert.equal(core.Box, engine.Box, 'Box is shared');
assert.equal(core.useTheme, engine.useTheme, 'useTheme is shared');
assert.equal(core.theme, engine.theme, 'theme is shared');

console.log(
  `buccl-ui CommonJS: ${SUBPATHS.length} subpaths resolve, engine shared`,
);
