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

// Absolute URL of the docs site, used for metadata, the sitemap and robots.txt.
// No hosting is set up yet, so it defaults to the local dev server.
const siteUrl = process.env.DOCS_SITE_URL ?? 'http://localhost:3000';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  output: 'export',
  generateBuildId: () => {
    return buildId;
  },
  reactCompiler: true,
  experimental: {
    scrollRestoration: true,
  },
  trailingSlash: false,
  transpilePackages: ['next-mdx-remote'],
  env: {
    APP_BUILD_ID: buildId,
    NEXT_PUBLIC_BASE_PATH: siteUrl,
    NEXT_PUBLIC_SERVER_TYPE: process.env.NEXT_PUBLIC_SERVER_TYPE ?? 'dev',
  },
  images: {
    unoptimized: true,
  },
};

module.exports = withBundleAnalyzer(nextConfig);
