# Architecture

## Project Overview

Montage is the BUCCL design system for web, based on Wanted Lab's Montage (MIT). It's a Lerna + Nx monorepo. The only publishable package is `buccl-ui` (`packages/buccl-ui`), assembled at build time from the private `@buccl-ui/*` workspace packages (`buccl-ui` = core, `buccl-ui/theme`, `buccl-ui/engine`, `buccl-ui/icon`, `buccl-ui/lottie`, `buccl-ui/nextjs`, `buccl-ui/brand`). Nothing is published yet, and no npm registry or GitHub remote is configured.

## Package Dependency Graph

```text
theme (design tokens, no React dependency)
    ↓
engine (Box, ThemeProvider, polymorphic types — depends on theme + Emotion)
    ↓
core, icon, lottie (UI components — depend on engine)
    ↓
nextjs (Next.js integration — depends on engine)
    ↓
buccl-ui (published package — copies the dist of core, theme, engine, icon, lottie, nextjs, brand
          and rewrites their cross-package imports to relative paths, so one engine instance ships)
```

The tooling package `eslint-plugin` is standalone and not part of `buccl-ui`.

`packages/buccl-ui` has no source of its own: `scripts/build.mjs` assembles `dist/<subpath>/` from the internal packages' build output and fails if an internal specifier remains, a `'use client'` file count changes, an import is missing from `dependencies`/`peerDependencies`, or its `LICENSE.md` differs from the root one. When you add a third-party runtime dependency to an internal package, add it to `packages/buccl-ui/package.json` too.

## Where to make changes (and where not to)

Day-to-day work — adding components, updating styles, reflecting design changes from Figma — happens in **`core`** (and occasionally `icon` / `lottie`). The foundation packages should be treated as nearly read-only:

| Package  | Modify?                                        | Why                                                                                                                                                                                                     |
| -------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `core`   | **Yes** — primary work surface                 | Component implementations, styles, types live here.                                                                                                                                                     |
| `icon`   | Rarely, by hand                                | The icon set was generated from the upstream Montage Figma file. The Figma sync tooling was removed, so icon changes are now made directly in `packages/icon/src`.                                      |
| `lottie` | Yes (rare)                                     | Only when adding/updating Lottie assets.                                                                                                                                                                |
| `theme`  | **Almost never** — token additions only        | Adding a new semantic token is OK when one is genuinely missing. Renaming/removing tokens, or changing the token shape, is a breaking change for every consumer of `core`. Coordinate before touching.  |
| `engine` | **Almost never** — `Box`/types/`sx` are stable | Box, ThemeProvider, polymorphic types, the `sx` prop runtime, `useSxProps`. These are the primitives every component depends on; bugs here ripple through the entire library. Defer to the maintainers. |
| `nextjs` | **Almost never** — Next.js integration only    | RSC boundaries, `'use client'` injection. Touch only when a Next.js compatibility issue is the actual root cause.                                                                                       |

**Rule of thumb**: if a task can be solved by editing files under `packages/core/src/components/<name>/`, do it there. If it seems to require touching `engine` / `theme` / `nextjs`, stop and confirm with the user — usually the right fix is in `core` (compose `Box`/tokens/types differently), not in the foundation. Foundation changes are breaking-change territory and belong on a `feature/<major>.<minor>.<patch>` branch with explicit intent.

The token exception worth knowing: if a designer asks for a color/spacing/typography value that doesn't exist as a `theme.semantic.*` token, the right move is to **add** the token in `theme` (small, additive, non-breaking) rather than inline a hex/px literal in the component. This is the one routine reason to touch `theme`.

## Component Type System

`engine` exposes two parallel type families. Both have a public variant (with `sx`) and an `Internal` variant (without `sx`, used inside implementations because `Box` consumes `sx` separately).

### Choosing the right pattern

- **Default — use `DefaultComponent*`** for components that always render a fixed element. This is the right choice for the vast majority of components.
- **Use `PolymorphicComponent*` only when the component genuinely needs an `as` prop** to swap its root element/component. The polymorphic generics add type complexity (and the event-handler caveat below), so don't reach for them by default.

### Public vs Internal

- **Public API** (consumed by users): `DefaultComponentProps<P, E>` / `PolymorphicProps<P, C>` and the matching component interfaces — include `sx`.
- **Internal API** (used inside the implementation): `DefaultComponentPropsInternal<P, E>` / `PolymorphicPropsInternal<P, C>` — exclude `sx`, which is composed manually onto `Box`.

### Default (non-polymorphic) pattern

```tsx
const ContentBadge = forwardRef<
  HTMLSpanElement,
  DefaultComponentPropsInternal<ContentBadgeProps, 'span'>
>(({ variant = 'solid', ...props }, ref) => {
  return (
    <Box
      as="span"
      ref={ref}
      {...props}
      sx={[contentBadgeStyle({ variant }), props.sx]}
    />
  );
});
```

### Polymorphic (`as`-prop) pattern

```tsx
const MyComponent = forwardRef(
  <T extends ElementType = 'div'>(
    { as, ...props }: PolymorphicPropsInternal<MyComponentProps, T>,
    ref: ForwardedRef<T>,
  ) => {
    return (
      <Box
        as={(as || 'div') as T}
        ref={ref}
        sx={[myStyle, props.sx]}
        {...props}
      />
    );
  },
) as PolymorphicComponentInternal<MyComponentProps, 'div'>;
```

**Critical TypeScript caveat (polymorphic only)**: When using `PolymorphicPropsInternal`, event handlers (`onClick`, `onKeyDown`, etc.) accessed via `...props` spread may cause TypeScript errors because `Omit` types don't resolve properly. Fix by destructuring event handlers explicitly: `{ onClick, onKeyDown, ...rest }`. This is one more reason to prefer `DefaultComponent*` when `as` isn't needed.

## Component File Structure

Each component follows this layout:

```text
component-name/
├── index.tsx       # Implementation (uses Box from engine)
├── types.ts        # Props defined with WithSxProps<{...}> + ResponsiveProps
├── style.ts        # Style functions using theme tokens
├── constants.ts    # Optional constants
└── index.test.tsx  # Unit tests
```

## Theme System

Three-layer architecture:

1. **theme**: Raw atomic tokens + semantic tokens (light/dark) + design tokens (spacing, opacity, breakpoint, zIndex)
2. **engine**: Emotion-based runtime (ThemeProvider, Box with `sx` prop, `useSxProps` hook)
3. **core**: Components compose styles using theme tokens via style functions

## Responsive Props

Components support per-breakpoint prop overrides:

```tsx
type ButtonProps = Merge<
  ButtonDefaultProps,
  ResponsiveProps<Pick<ButtonDefaultProps, 'fullWidth' | 'size'>>
>;
// Usage: <Button xs={{ size: 'small' }} md={{ size: 'large' }} />
```

## Build System

- **tsdown** bundles each package to CJS + ESM with DTS generation
- Post-build hook injects `'use client'` directive for RSC-compatible files
- External: `react`, `react-dom`, `next`
