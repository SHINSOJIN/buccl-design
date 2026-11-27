/* oxlint-disable @typescript-eslint/no-require-imports */
// @ts-check
const { execSync } = require('node:child_process');

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const buildId = (() => {
  try {
    return execSync('git rev-parse --short HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
  } catch {
    // git 저장소가 아니거나 커밋이 없을 때
    return 'local';
  }
})();

// Path prefix the site is served under: `/buccl-design` on GitHub Pages
// (https://shinsojin.github.io/buccl-design/), empty for local development.
const basePath = process.env.DOCS_BASE_PATH ?? '';

// Absolute URL of the docs site including the base path, used for metadata,
// the sitemap and robots.txt.
const siteUrl = process.env.DOCS_SITE_URL ?? 'http://localhost:3000';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  output: 'export',
  basePath: basePath || undefined,
  generateBuildId: () => {
    return buildId;
  },
  reactCompiler: true,
  experimental: {
    scrollRestoration: true,
  },
  // GitHub Pages resolves `/docs/components` to the `docs/components/`
  // directory, not `docs/components.html`, so every page is exported as
  // `<route>/index.html`.
  trailingSlash: true,
  transpilePackages: ['next-mdx-remote'],
  env: {
    APP_BUILD_ID: buildId,
    NEXT_PUBLIC_BASE_PATH: siteUrl,
    NEXT_PUBLIC_DOCS_BASE_PATH: basePath,
    NEXT_PUBLIC_SERVER_TYPE: process.env.NEXT_PUBLIC_SERVER_TYPE ?? 'dev',
  },
  images: {
    unoptimized: true,
  },
};

module.exports = withBundleAnalyzer(nextConfig);
