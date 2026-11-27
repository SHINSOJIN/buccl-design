# Montage

The BUCCL design system for the web, published as a single package: [`buccl-ui`](./packages/buccl-ui/README.md).

Based on [Montage](https://montage.wanted.co.kr), the design system by Wanted Lab, released under the MIT License.

[English](./README.md) | [한국어](./README.ko.md)

![hero](https://static.wanted.co.kr/montage-github/thumbnail.png)

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE.md)

## Getting Started

```sh
pnpm i buccl-ui
```

```tsx
import { Button } from 'buccl-ui';
import { theme } from 'buccl-ui/theme';
```

See the [`buccl-ui` README](./packages/buccl-ui/README.md) for entry points, setup (React, Next.js) and dark mode.

## Documentation

The documentation site lives in [`docs`](./docs). Run it locally with `pnpm -F docs dev`.

## Packages

`buccl-ui` is the only published package. It is assembled from the internal workspace packages below, which are private and versioned together.

| Package                                               | Description                                    | In `buccl-ui`     |
| ----------------------------------------------------- | ---------------------------------------------- | ----------------- |
| [`buccl-ui`](./packages/buccl-ui)                     | Published package                              | —                 |
| [`@buccl-ui/core`](./packages/core)                   | Core UI component library                      | `buccl-ui`        |
| [`@buccl-ui/engine`](./packages/engine)               | Styling engine                                 | `buccl-ui/engine` |
| [`@buccl-ui/theme`](./packages/theme)                 | Design tokens and theme definitions            | `buccl-ui/theme`  |
| [`@buccl-ui/icon`](./packages/icon)                   | Icon components                                | `buccl-ui/icon`   |
| [`@buccl-ui/lottie`](./packages/lottie)               | Lottie animation components                    | `buccl-ui/lottie` |
| [`@buccl-ui/nextjs`](./packages/nextjs)               | Next.js integration (App Router & Page Router) | `buccl-ui/nextjs` |
| [`@buccl-ui/brand`](./packages/brand)                 | Brand asset components                         | `buccl-ui/brand`  |
| [`@buccl-ui/eslint-plugin`](./packages/eslint-plugin) | ESLint plugin for Montage best practices       | —                 |

## Contributing

We welcome contributions! Please read our [Contributing Guide](./CONTRIBUTING.md) before submitting a Pull Request.

## License

This project is licensed under the [MIT License](./LICENSE.md) — Copyright (c) 2026 Wanted Lab, Inc.
