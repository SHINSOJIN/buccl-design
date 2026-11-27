import React from 'react';

// Relative on purpose: this module is unit tested by the root Vitest config,
// which does not resolve the docs `@/` alias.
import { BASE_PATH, withBasePath } from '../../../../../../helpers/base-path';

/**
 * Element props that point at a file in `docs/public`. `sources` is the image
 * list of the docs `Carousel` used by variant demos. `srcSet` is left alone:
 * its URLs may contain commas, and no demo uses it.
 */
const ASSET_PROPS = ['src', 'poster', 'sources'];

const isSitePath = (value: unknown): value is string =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');

const withBasePathInValue = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(withBasePathInValue);
  }

  return isSitePath(value) ? withBasePath(value) : value;
};

/**
 * `React.createElement` for live demo code: adds the base path to the asset
 * props of every element the demo creates — intrinsic elements (`<img>`) and
 * components (`Thumbnail`, …) alike. The demo source text is never rewritten,
 * so strings, comments and regular expressions in it stay as written.
 */
const createElementWithBasePath = ((
  type: Parameters<typeof React.createElement>[0],
  props: Record<string, unknown> | null,
  ...children: Array<React.ReactNode>
) => {
  let nextProps = props;

  if (props) {
    for (const key of ASSET_PROPS) {
      if (key in props) {
        const value = withBasePathInValue(props[key]);

        if (value !== props[key]) {
          nextProps = { ...nextProps, [key]: value };
        }
      }
    }
  }

  return React.createElement(type, nextProps, ...children);
}) as typeof React.createElement;

const createRunnerReact = () => {
  if (!BASE_PATH) {
    return null;
  }

  const runnerReact: Record<string, unknown> = {
    ...React,
    createElement: createElementWithBasePath,
  };

  // Shaped like an ES module so `import React from 'react'` and
  // `import * as React from 'react'` (compiled by sucrase) both resolve to it.
  runnerReact.default = runnerReact;
  Object.defineProperty(runnerReact, '__esModule', { value: true });

  return runnerReact as typeof React;
};

/**
 * The `react` module seen by live demo code: sucrase compiles their JSX to
 * `React.createElement`, so it is served both as the scope `React` and as
 * `require('react')`. `null` without a base path — demos then use React as is.
 */
export const runnerReact = createRunnerReact();
