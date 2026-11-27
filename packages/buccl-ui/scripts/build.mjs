/**
 * Assembles the publishable `buccl-ui` package from the internal workspace
 * packages' build output.
 *
 * Each internal package keeps its own tsdown build (file-per-module output,
 * `'use client'` directives, ESM + CJS + types). This script copies those dist
 * folders into `dist/<subpath>/` and rewrites the cross-package specifiers
 * (`@buccl-ui/engine` …) into relative paths, so the shipped package contains
 * exactly one copy of every internal module — `buccl-ui` and `buccl-ui/engine`
 * resolve to the same engine files, and therefore the same React contexts.
 *
 * Nothing is re-bundled: output files stay byte-for-byte identical apart from
 * those specifiers, which keeps tree shaking and the `'use client'` placement
 * the internal packages already produce.
 */
import {
  copyFileSync,
  cpSync,
  existsSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { builtinModules } from 'node:module';
import path from 'node:path';

const PACKAGE_DIR = path.resolve(import.meta.dirname, '..');
const REPO_ROOT = path.resolve(PACKAGE_DIR, '../..');
const DIST_DIR = path.join(PACKAGE_DIR, 'dist');

/** Internal package folder → subpath folder inside `dist/`. */
const SUBPACKAGES = [
  'core',
  'theme',
  'engine',
  'icon',
  'lottie',
  'nextjs',
  'brand',
];

const INTERNAL_SPECIFIER = new RegExp(
  `(["'])@buccl-ui/(${SUBPACKAGES.join('|')})\\1`,
  'g',
);

const CODE_FILE = /\.(?:d\.mts|d\.ts|mjs|js)$/;

const fail = (message) => {
  console.error(`[buccl-ui] ${message}`);
  process.exit(1);
};

const walk = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));

const toPosix = (value) => value.split(path.sep).join('/');

/** ESM files and their declarations point at `index.mjs`, CJS ones at `index.js`. */
const targetExtension = (file) =>
  file.endsWith('.mjs') || file.endsWith('.d.mts') ? '.mjs' : '.js';

const relativeSpecifier = (fromFile, subpackage) => {
  const target = path.join(
    DIST_DIR,
    subpackage,
    `index${targetExtension(fromFile)}`,
  );
  const relative = toPosix(path.relative(path.dirname(fromFile), target));

  return relative.startsWith('.') ? relative : `./${relative}`;
};

const startsWithUseClient = (source) => /^['"]use client['"];?/.test(source);

// 1. Copy each internal package's dist.
rmSync(DIST_DIR, { recursive: true, force: true });

const useClientCounts = {};

for (const subpackage of SUBPACKAGES) {
  const source = path.join(REPO_ROOT, 'packages', subpackage, 'dist');

  if (!existsSync(path.join(source, 'index.mjs'))) {
    fail(
      `packages/${subpackage}/dist is missing — build @buccl-ui/${subpackage} first.`,
    );
  }

  cpSync(source, path.join(DIST_DIR, subpackage), { recursive: true });

  useClientCounts[subpackage] = walk(source).filter(
    (file) =>
      /\.(?:mjs|js)$/.test(file) &&
      startsWithUseClient(readFileSync(file, 'utf8')),
  ).length;
}

// 2. Point cross-package imports at the sibling folders.
let rewrites = 0;

for (const file of walk(DIST_DIR).filter((entry) => CODE_FILE.test(entry))) {
  const source = readFileSync(file, 'utf8');
  const updated = source.replace(INTERNAL_SPECIFIER, (_, quote, subpackage) => {
    rewrites += 1;

    return `${quote}${relativeSpecifier(file, subpackage)}${quote}`;
  });

  if (updated !== source) {
    writeFileSync(file, updated);
  }
}

// 3. Verify the result.
const files = walk(DIST_DIR);
const codeFiles = files.filter((file) => CODE_FILE.test(file));

const leftovers = codeFiles.filter((file) =>
  readFileSync(file, 'utf8').includes('@buccl-ui/'),
);

if (leftovers.length > 0) {
  fail(
    `internal package names remain in:\n${leftovers
      .slice(0, 10)
      .map((file) => `  ${toPosix(path.relative(PACKAGE_DIR, file))}`)
      .join('\n')}`,
  );
}

for (const subpackage of SUBPACKAGES) {
  const count = walk(path.join(DIST_DIR, subpackage)).filter(
    (file) =>
      /\.(?:mjs|js)$/.test(file) &&
      startsWithUseClient(readFileSync(file, 'utf8')),
  ).length;

  if (count !== useClientCounts[subpackage]) {
    fail(
      `'use client' files changed for ${subpackage}: ${useClientCounts[subpackage]} → ${count}`,
    );
  }
}

// Every bare import must be a dependency or a peer dependency.
const manifest = JSON.parse(
  readFileSync(path.join(PACKAGE_DIR, 'package.json'), 'utf8'),
);
const declared = new Set([
  ...Object.keys(manifest.dependencies ?? {}),
  ...Object.keys(manifest.peerDependencies ?? {}),
]);
const builtins = new Set(builtinModules);
const BARE_IMPORT =
  /(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|\bimport\s+)["']([^"'./][^"']*)["']/g;

const packageName = (specifier) =>
  specifier.startsWith('@')
    ? specifier.split('/').slice(0, 2).join('/')
    : specifier.split('/')[0];

const undeclared = new Map();

for (const file of codeFiles) {
  for (const [, specifier] of readFileSync(file, 'utf8').matchAll(
    BARE_IMPORT,
  )) {
    const name = packageName(specifier);

    if (declared.has(name) || builtins.has(name) || name.startsWith('node:')) {
      continue;
    }

    undeclared.set(name, toPosix(path.relative(PACKAGE_DIR, file)));
  }
}

if (undeclared.size > 0) {
  fail(
    `imports not declared in dependencies or peerDependencies:\n${[
      ...undeclared,
    ]
      .map(([name, file]) => `  ${name} (${file})`)
      .join('\n')}`,
  );
}

// 4. Ship the upstream MIT license unchanged.
const rootLicense = path.join(REPO_ROOT, 'LICENSE.md');
const packageLicense = path.join(PACKAGE_DIR, 'LICENSE.md');

copyFileSync(rootLicense, packageLicense);

if (!readFileSync(rootLicense).equals(readFileSync(packageLicense))) {
  fail('LICENSE.md differs from the repository root license.');
}

console.log(
  `[buccl-ui] ${files.length} files from ${SUBPACKAGES.length} packages, ` +
    `${rewrites} internal imports made relative, ` +
    `'use client' files: ${SUBPACKAGES.map((name) => `${name} ${useClientCounts[name]}`).join(', ')}.`,
);
