import {
  ThemeProvider,
  darkOriginTheme,
  lightOriginTheme,
  theme,
} from '@montage-ui/engine';
import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { axe } from 'vitest-axe';

import { Bubble } from '.';

const renderBubble = (ui: Parameters<typeof render>[0]) =>
  render(ui, { wrapper: ThemeProvider });

const contentOf = (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[data-role="bubble-content"]')!;

const timeOf = (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[data-role="bubble-time"]');

/** All css emitted by emotion, for rules jsdom does not evaluate (`@media`). */
const emittedCss = () =>
  Array.from(document.querySelectorAll('style'))
    .map((style) => style.textContent)
    .join('');

const { semantic, radius, spacing } = theme.light;

describe('when given bubble component', () => {
  afterEach(() => {
    cleanup();
  });

  it('should align me to the end of the row with the brand surface', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="me">
        안녕하세요
      </Bubble>,
    );

    const root = screen.getByTestId('bubble');

    expect(root).toHaveAttribute('data-sender', 'me');
    expect(root).toHaveStyle({
      display: 'flex',
      flexDirection: 'row-reverse',
      alignItems: 'flex-end',
      width: '100%',
    });
    expect(contentOf(root)).toHaveTextContent('안녕하세요');
    expect(contentOf(root)).toHaveStyle({
      backgroundColor: semantic.surface.brand.primary,
      color: semantic.static.white,
    });
  });

  it('should align other to the start of the row with the neutral surface', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="other">
        반가워요
      </Bubble>,
    );

    const root = screen.getByTestId('bubble');

    expect(root).toHaveAttribute('data-sender', 'other');
    expect(root).toHaveStyle({ flexDirection: 'row' });
    expect(contentOf(root)).toHaveStyle({
      backgroundColor: semantic.surface.neutral.secondary,
      color: semantic.foreground.neutral.primary,
    });
  });

  it('should put the tail on the sender-side bottom corner by default', () => {
    renderBubble(
      <>
        <Bubble data-testid="me" sender="me">
          a
        </Bubble>
        <Bubble data-testid="other" sender="other">
          b
        </Bubble>
      </>,
    );

    const me = window.getComputedStyle(contentOf(screen.getByTestId('me')));
    const other = window.getComputedStyle(
      contentOf(screen.getByTestId('other')),
    );

    expect(contentOf(screen.getByTestId('me'))).toHaveAttribute(
      'data-with-tail',
      'true',
    );
    expect(me.getPropertyValue('border-radius')).toBe(radius[16]);
    expect(me.getPropertyValue('border-end-end-radius')).toBe(radius[4]);
    expect(me.getPropertyValue('border-end-start-radius')).toBe('');
    expect(other.getPropertyValue('border-end-start-radius')).toBe(radius[4]);
    expect(other.getPropertyValue('border-end-end-radius')).toBe('');
  });

  it('should round all four corners when withTail is false', () => {
    renderBubble(
      <>
        <Bubble data-testid="me" sender="me" withTail={false}>
          a
        </Bubble>
        <Bubble data-testid="other" sender="other" withTail={false}>
          b
        </Bubble>
      </>,
    );

    for (const id of ['me', 'other']) {
      const content = contentOf(screen.getByTestId(id));
      const style = window.getComputedStyle(content);

      expect(content).toHaveAttribute('data-with-tail', 'false');
      expect(style.getPropertyValue('border-radius')).toBe(radius[16]);
      expect(style.getPropertyValue('border-end-end-radius')).toBe('');
      expect(style.getPropertyValue('border-end-start-radius')).toBe('');
    }
  });

  it('should use spacing and typography tokens for the bubble', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="me">
        a
      </Bubble>,
    );

    expect(contentOf(screen.getByTestId('bubble'))).toHaveStyle({
      padding: `${spacing[8]} ${spacing[12]}`,
      fontSize: theme.light.typography.body2.fontSize,
      lineHeight: theme.light.typography.body2.lineHeight,
    });
    expect(screen.getByTestId('bubble')).toHaveStyle({ gap: spacing[4] });
  });

  it('should not render a time element without time', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="me">
        a
      </Bubble>,
    );

    expect(timeOf(screen.getByTestId('bubble'))).toBeNull();
    expect(
      screen.getByTestId('bubble').querySelector('time'),
    ).not.toBeInTheDocument();
  });

  it('should render time inside a time element with dateTime', () => {
    renderBubble(
      <Bubble
        data-testid="bubble"
        sender="other"
        time="오후 3:24"
        dateTime="2026-11-27T15:24"
      >
        a
      </Bubble>,
    );

    const time = timeOf(screen.getByTestId('bubble'))!;

    expect(time.tagName).toBe('TIME');
    expect(time).toHaveTextContent('오후 3:24');
    expect(time).toHaveAttribute('datetime', '2026-11-27T15:24');
    expect(time).toHaveStyle({
      color: semantic.foreground.neutral.secondary,
      whiteSpace: 'nowrap',
      flexShrink: '0',
      fontSize: theme.light.typography.caption1.fontSize,
    });
  });

  it('should keep the DOM order bubble then time for both senders', () => {
    renderBubble(
      <>
        <Bubble data-testid="me" sender="me" time="1">
          a
        </Bubble>
        <Bubble data-testid="other" sender="other" time="2">
          b
        </Bubble>
      </>,
    );

    for (const id of ['me', 'other']) {
      const children = Array.from(screen.getByTestId(id).children);

      expect(children.map((child) => child.getAttribute('data-role'))).toEqual([
        'bubble-content',
        'bubble-time',
      ]);
    }
  });

  it('should omit the datetime attribute when dateTime is not given', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="me" time="방금">
        a
      </Bubble>,
    );

    expect(timeOf(screen.getByTestId('bubble'))).not.toHaveAttribute(
      'datetime',
    );
  });

  it('should limit the bubble to 75% of the row by default', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="me">
        a
      </Bubble>,
    );

    expect(contentOf(screen.getByTestId('bubble'))).toHaveStyle({
      maxWidth: '75%',
      minWidth: '0',
    });
  });

  it('should apply a custom maxWidth, treating numbers as px', () => {
    renderBubble(
      <>
        <Bubble data-testid="string" sender="me" maxWidth="60%">
          a
        </Bubble>
        <Bubble data-testid="number" sender="me" maxWidth={320}>
          a
        </Bubble>
      </>,
    );

    expect(contentOf(screen.getByTestId('string'))).toHaveStyle({
      maxWidth: '60%',
    });
    expect(contentOf(screen.getByTestId('number'))).toHaveStyle({
      maxWidth: '320px',
    });
  });

  it('should emit responsive maxWidth overrides in media queries', () => {
    renderBubble(
      <Bubble sender="me" md={{ maxWidth: '55%' }}>
        a
      </Bubble>,
    );

    expect(emittedCss()).toMatch(
      new RegExp(
        `@media [^{]*\\(min-width: ?${theme.light.breakpoint.md}\\)\\{[^}]*max-width: ?55%`,
      ),
    );
  });

  it('should wrap long text without overflowing and keep line breaks', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="other">
        {`첫 줄\nhttps://example.com/${'a'.repeat(200)}`}
      </Bubble>,
    );

    const content = contentOf(screen.getByTestId('bubble'));

    expect(content).toHaveStyle({
      whiteSpace: 'pre-wrap',
      wordBreak: 'keep-all',
      overflowWrap: 'anywhere',
    });
    expect(content.textContent).toContain('\n');
  });

  it('should keep the bubble outline visible in forced colors', () => {
    renderBubble(<Bubble sender="me">a</Bubble>);

    expect(emittedCss()).toMatch(
      /@media \(forced-colors: ?active\)\{[^}]*outline: ?[^;}]+ solid CanvasText/,
    );
  });

  it('should render non-text children', () => {
    renderBubble(
      <Bubble data-testid="bubble" sender="other">
        <div data-testid="lottie" />
      </Bubble>,
    );

    expect(
      contentOf(screen.getByTestId('bubble')).contains(
        screen.getByTestId('lottie'),
      ),
    ).toBe(true);
  });

  it('should forward ref, rest props and sx to the row', () => {
    const ref = createRef<HTMLDivElement>();

    renderBubble(
      <Bubble
        ref={ref}
        data-testid="bubble"
        id="message-1"
        className="custom"
        aria-label="나: 안녕하세요"
        sender="me"
        sx={{ marginTop: '8px' }}
      >
        안녕하세요
      </Bubble>,
    );

    const root = screen.getByTestId('bubble');

    expect(ref.current).toBe(root);
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveAttribute('id', 'message-1');
    expect(root).toHaveClass('custom');
    expect(root).toHaveAttribute('aria-label', '나: 안녕하세요');
    expect(root).toHaveStyle({ marginTop: '8px' });
  });

  it('should pass accessibility tests', async () => {
    const { container } = renderBubble(
      <div>
        <Bubble sender="other" time="오후 3:23" dateTime="2026-11-27T15:23">
          안녕하세요
        </Bubble>
        <Bubble sender="me" withTail={false}>
          네 안녕하세요
        </Bubble>
        <Bubble sender="me" time="오후 3:24" dateTime="2026-11-27T15:24">
          https://example.com/very/long/path
        </Bubble>
      </div>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});

/*
 * WCAG 2.x contrast for the bubble colors. Same math as
 * packages/theme/src/theme/contrast.test.ts, kept here because the helpers
 * there are test-only and not exported.
 */
type Rgb = [number, number, number];

const parseHex = (hex: string): { rgb: Rgb; alpha: number } => {
  const value = hex.replace(/^#/, '');

  if (!/^([0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) {
    throw new Error(`Unsupported color: ${hex}`);
  }

  const channel = (index: number) =>
    parseInt(value.slice(index, index + 2), 16) / 255;

  return {
    rgb: [channel(0), channel(2), channel(4)],
    alpha: value.length === 8 ? channel(6) : 1,
  };
};

/** Paints `foreground` (which may carry alpha) over an opaque `background`. */
const composite = (foreground: string, background: string): string => {
  const top = parseHex(foreground);
  const bottom = parseHex(background);

  if (bottom.alpha !== 1) {
    throw new Error(`Background must be opaque: ${background}`);
  }

  return `#${top.rgb
    .map((c, i) =>
      Math.round((c * top.alpha + bottom.rgb[i]! * (1 - top.alpha)) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
};

const relativeLuminance = (hex: string) => {
  const { rgb, alpha } = parseHex(hex);

  if (alpha !== 1) {
    throw new Error(`Composite translucent colors first: ${hex}`);
  }

  const [r, g, b] = rgb.map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  ) as Rgb;

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrastRatio = (a: string, b: string) => {
  const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort(
    (x, y) => y - x,
  ) as [number, number];

  return (lighter + 0.05) / (darker + 0.05);
};

const AA_TEXT = 4.5;

describe('contrast helpers', () => {
  it('should match known WCAG reference values', () => {
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
    expect(contrastRatio('#4C32D4', '#FFFFFF')).toBeCloseTo(7.74, 2);
    expect(composite('#00000080', '#FFFFFF')).toBe('#7f7f7f');
  });
});

describe.each([
  ['light', lightOriginTheme.semantic],
  ['dark', darkOriginTheme.semantic],
] as const)('%s theme bubble contrast (WCAG 2.x AA)', (_name, t) => {
  // Pages a chat is likely to sit on. Bubbles and times are drawn over them.
  const backdrops = {
    'background.neutral.primary': t.background.neutral.primary,
    'background.neutral.secondary': t.background.neutral.secondary,
    'surface.elevated.primary': t.surface.elevated.primary,
    'surface.elevated.secondary': t.surface.elevated.secondary,
  };

  it('should reach 4.5:1 for static.white on surface.brand.primary (me)', () => {
    expect(
      contrastRatio(t.static.white, t.surface.brand.primary),
    ).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it.each(Object.entries(backdrops))(
    'should reach 4.5:1 for foreground.neutral.primary on surface.neutral.secondary over %s (other)',
    (_, backdrop) => {
      const surface = composite(t.surface.neutral.secondary, backdrop);
      const text = composite(t.foreground.neutral.primary, surface);

      expect(contrastRatio(text, surface)).toBeGreaterThanOrEqual(AA_TEXT);
    },
  );

  it.each(Object.entries(backdrops))(
    'should reach 4.5:1 for the time (foreground.neutral.secondary) on %s',
    (_, backdrop) => {
      const text = composite(t.foreground.neutral.secondary, backdrop);

      expect(contrastRatio(text, backdrop)).toBeGreaterThanOrEqual(AA_TEXT);
    },
  );
});
