# Workflow

How work flows from a fresh branch to a merged PR. Read this once.

## Branch naming

Use **`<type>/<short-summary>`**, where `<type>` matches the Conventional Commits type of the work and `<short-summary>` is kebab-case, focused on the _what_, not the _how_.

| Situation                        | Pattern                 | Example                 |
| -------------------------------- | ----------------------- | ----------------------- |
| Feature                          | `feat/<short-summary>`  | `feat/bubble-timestamp` |
| Bug fix                          | `fix/<short-summary>`   | `fix/tooltip-position`  |
| Documentation-only               | `docs/<short-summary>`  | `docs/buccl-ui-readme`  |
| Refactor, tooling, dependencies  | `chore/<short-summary>` | `chore/remove-ci`       |
| Major version (breaking changes) | `feature/<x.y.z>`       | `feature/1.0.0`         |

## Base branch rules

- **Default — `main`.** Patch and minor work targets `main`.
- **Major (breaking) — `feature/<x.y.z>`.** When the work introduces breaking changes (`feat!:` / `BREAKING CHANGE:`), the base must be the long-running major-version branch. Breaking changes must not land directly on `main` because there's no way to stage them — they'd ship to every consumer on the next patch.

Check the base before opening a PR: a major bump with `main` as base, or a missing `feature/<x.y.z>` branch, needs a decision first.

## Commit conventions

Conventional Commits are mandatory: `<type>(<scope>): <description>`. `commitlint` enforces this on every commit.

- **Allowed types** (matching repo history): `feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `style`, `build`, `ci`
- **Common scopes**: package names — `core`, `engine`, `icon`, `buccl-ui`, `ci`. Match what `git log --oneline -20` shows.
- **Breaking changes**: append `!` after the type/scope (`feat!:`, `feat(core)!:`) or include a `BREAKING CHANGE:` footer. Either form bumps the major version.
- **Body**: focus on the _why_, not the _what_ — the diff already shows the what.

The husky `commit-msg` hook runs commitlint on every commit; a message that does not follow the convention is rejected.

## PR conventions

Use a **Conventional Commits title** — squash merge makes the PR title the merged commit, which lerna parses for version bumps and the changelog. Non-conventional titles silently break release tooling.

## Visual regression tests

Visual tests run with Playwright + Chromium (Vitest browser mode) and compare PNG snapshots committed under
`tests/visual/__screenshots__`. There is no CI, so snapshots are compared and updated locally:

```bash
pnpm exec playwright install chromium   # once
pnpm test:visual                        # compare
pnpm test:visual --update               # regenerate the baselines
```

Font rendering and anti-aliasing differ between macOS, Linux and Windows. The committed baselines were generated
on Linux by the former CI, so a first run on another OS shows diffs. Pick one environment for baselines, and
commit regenerated snapshots only after confirming the diff is intentional — if it is not, fix the style or
component regression instead.

## Checks before a PR

There is no CI. Run these locally:

- `pnpm lint` and `pnpm format:check`
- `pnpm test:unit` (Vitest + jsdom)
- `pnpm test:visual` (Playwright + Chromium)
- `pnpm build`, then `pnpm test:commonjs`, `pnpm test:treeshaking` and `pnpm size-limit` (these check the built output)

commitlint runs on every commit through the husky `commit-msg` hook.

## Docs deployment (GitHub Pages)

The docs site is published to https://shinsojin.github.io/buccl-design/ by `.github/workflows/docs-pages.yml`
on every push to `main` (or by hand: Actions → Deploy docs to GitHub Pages → Run workflow). The repository's
Pages source must be **GitHub Actions**. The job installs with `pnpm install --frozen-lockfile`, runs
`pnpm build` (the docs import the built workspace packages), then `pnpm -F docs build` and uploads `docs/out`.

The site is a Next.js static export served under a base path:

- `DOCS_BASE_PATH` (`/buccl-design` on Pages, empty locally) sets Next's `basePath`. `next/link` and router
  navigation add it automatically; files in `docs/public` (images, lottie JSON) must go through
  `withBasePath` / `getImageUrl` in `docs/src/helpers`.
- `DOCS_SITE_URL` is the absolute site URL including the base path, used for metadata, the sitemap and robots.
- `trailingSlash: true` exports every page as `<route>/index.html`; compare pathnames with `useDocsPathname`
  (`docs/src/hooks`), which drops the trailing slash.

Reproduce the Pages build locally:

```bash
pnpm build
DOCS_BASE_PATH=/buccl-design DOCS_SITE_URL=https://shinsojin.github.io/buccl-design pnpm -F docs build
# serve docs/out under /buccl-design: copy it to <tmp>/buccl-design and serve <tmp>
```

## Release publishing

npm publishing is not set up yet. `buccl-ui` is the only package meant to be published (every other workspace
package is `private`), and no npm registry or trusted-publisher config exists for it.
The upstream Montage release pipeline (`version.yml`, `scripts/deploy.mjs`) was removed; a `buccl-ui`
release pipeline has to be set up before the first release. Check the package locally with `cd packages/buccl-ui && npm pack --dry-run`.
