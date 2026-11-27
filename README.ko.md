# Montage

BUCCL 웹 디자인 시스템입니다. 패키지 하나 [`buccl-ui`](./packages/buccl-ui/README.ko.md)로 배포합니다.

Wanted Lab의 디자인 시스템 [Montage](https://montage.wanted.co.kr)(MIT 라이선스)를 바탕으로 합니다.

[English](./README.md) | [한국어](./README.ko.md)

![hero](https://static.wanted.co.kr/montage-github/thumbnail.png)

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE.md)

## 시작하기

```sh
pnpm i buccl-ui
```

```tsx
import { Button } from 'buccl-ui';
import { theme } from 'buccl-ui/theme';
```

진입점, 설정(React, Next.js), 다크 모드는 [`buccl-ui` README](./packages/buccl-ui/README.ko.md)를 참고해주세요.

## 문서

문서 사이트는 [`docs`](./docs)에 있습니다. `pnpm -F docs dev`로 로컬에서 실행합니다.

## 패키지

배포하는 패키지는 `buccl-ui` 하나입니다. 아래 내부 패키지들을 모아 만들며, 내부 패키지는 private이고 버전을 함께 씁니다.

| 패키지                                                | 설명                                     | `buccl-ui` 안 위치 |
| ----------------------------------------------------- | ---------------------------------------- | ------------------ |
| [`buccl-ui`](./packages/buccl-ui)                     | 배포 패키지                              | —                  |
| [`@buccl-ui/core`](./packages/core)                   | 핵심 UI 컴포넌트 라이브러리              | `buccl-ui`         |
| [`@buccl-ui/engine`](./packages/engine)               | 스타일링 엔진                            | `buccl-ui/engine`  |
| [`@buccl-ui/theme`](./packages/theme)                 | 디자인 토큰 및 테마 정의                 | `buccl-ui/theme`   |
| [`@buccl-ui/icon`](./packages/icon)                   | 아이콘 컴포넌트                          | `buccl-ui/icon`    |
| [`@buccl-ui/lottie`](./packages/lottie)               | Lottie 애니메이션 컴포넌트               | `buccl-ui/lottie`  |
| [`@buccl-ui/nextjs`](./packages/nextjs)               | Next.js 통합 (App Router & Page Router)  | `buccl-ui/nextjs`  |
| [`@buccl-ui/brand`](./packages/brand)                 | 브랜드 에셋 컴포넌트                     | `buccl-ui/brand`   |
| [`@buccl-ui/eslint-plugin`](./packages/eslint-plugin) | Montage 모범 사례를 위한 ESLint 플러그인 | —                  |

## 기여하기

기여를 환영합니다! Pull Request를 제출하기 전에 [기여 가이드](./CONTRIBUTING.md)를 읽어주세요.

## 라이선스

이 프로젝트는 [MIT 라이선스](./LICENSE.md)를 따릅니다 — Copyright (c) 2026 Wanted Lab, Inc.
