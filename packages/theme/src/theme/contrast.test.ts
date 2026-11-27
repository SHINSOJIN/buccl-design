import atomic from './atomic';
import * as semantic from './semantic';

/*
 * WCAG 2.x contrast checks for the brand and brandSecondary semantic tokens.
 * The helpers live here on purpose: they are test-only and not part of the
 * public API.
 */

type Rgb = [number, number, number];

/** `#RRGGBB` or `#RRGGBBAA` → channels in 0–1 and alpha in 0–1. */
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
const composite = (foreground: string, background: string): Rgb => {
  const top = parseHex(foreground);
  const bottom = parseHex(background);

  if (bottom.alpha !== 1) {
    throw new Error(`Background must be opaque: ${background}`);
  }

  return top.rgb.map(
    (c, i) => c * top.alpha + bottom.rgb[i]! * (1 - top.alpha),
  ) as Rgb;
};

const toHex = (rgb: Rgb) =>
  `#${rgb
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
    .toUpperCase()}`;

/** sRGB 8-bit hex → WCAG 2.x relative luminance. */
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

const fail = (color: string): never => {
  throw new Error(`A backdrop is needed to composite ${color}`);
};

/** WCAG 2.x contrast ratio. Translucent colors are composited first. */
const contrastRatio = (a: string, b: string, backdrop?: string) => {
  const flatten = (color: string) =>
    parseHex(color).alpha === 1
      ? color
      : toHex(composite(color, backdrop ?? fail(color)));
  const [lighter, darker] = [
    relativeLuminance(flatten(a)),
    relativeLuminance(flatten(b)),
  ].sort((x, y) => y - x) as [number, number];

  return (lighter + 0.05) / (darker + 0.05);
};

const AA_TEXT = 4.5;

const themes = { light: semantic.light, dark: semantic.dark } as const;

describe('contrast helpers', () => {
  it('should match known WCAG reference values', () => {
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
    expect(contrastRatio('#4C32D4', '#FFFFFF')).toBeCloseTo(7.74, 2);
    expect(contrastRatio('#F19C7A', '#000000')).toBeCloseTo(9.78, 2);
  });

  it('should composite translucent colors over the backdrop', () => {
    expect(toHex(composite('#00000080', '#FFFFFF'))).toBe('#7F7F7F');
    expect(contrastRatio('#FFFFFF00', '#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });
});

describe.each(Object.entries(themes))(
  '%s theme brand contrast (WCAG 2.x AA)',
  (_themeName, t) => {
    const backgrounds = {
      'background.neutral.primary': t.background.neutral.primary,
      'background.neutral.secondary': t.background.neutral.secondary,
      'surface.elevated.primary': t.surface.elevated.primary,
      'surface.elevated.secondary': t.surface.elevated.secondary,
    };
    const base = t.background.neutral.primary;

    describe.each([
      ['foreground.brand.primary', t.foreground.brand.primary],
      [
        'foreground.brandSecondary.primary',
        t.foreground.brandSecondary.primary,
      ],
    ])('%s text', (_, foreground) => {
      it.each(Object.entries(backgrounds))(
        'should reach 4.5:1 on %s',
        (__, background) => {
          expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(
            AA_TEXT,
          );
        },
      );
    });

    it('should keep foreground.brand.primary readable on surface.brand.subtle', () => {
      const subtle = toHex(composite(t.surface.brand.subtle, base));

      expect(
        contrastRatio(t.foreground.brand.primary, subtle),
      ).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it('should keep foreground.brandSecondary.primary readable on surface.brandSecondary.subtle', () => {
      const subtle = toHex(composite(t.surface.brandSecondary.subtle, base));

      expect(
        contrastRatio(t.foreground.brandSecondary.primary, subtle),
      ).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it.each([
      ['foreground.brand.inverse', t.foreground.brand.inverse],
      [
        'foreground.brandSecondary.inverse',
        t.foreground.brandSecondary.inverse,
      ],
    ])('should keep %s readable on surface.neutral.inverse', (_, color) => {
      expect(
        contrastRatio(color, t.surface.neutral.inverse),
      ).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it.each(
      Object.entries(t.surface.brand).filter(([key]) => key !== 'subtle'),
    )('should keep static.white readable on surface.brand.%s', (_, surface) => {
      expect(contrastRatio(t.static.white, surface)).toBeGreaterThanOrEqual(
        AA_TEXT,
      );
    });

    it.each(
      Object.entries(t.surface.brandSecondary).filter(
        ([key]) => key !== 'subtle',
      ),
    )(
      'should keep foreground.brandSecondary.on readable on surface.brandSecondary.%s',
      (_, surface) => {
        expect(
          contrastRatio(t.foreground.brandSecondary.on, surface),
        ).toBeGreaterThanOrEqual(AA_TEXT);
      },
    );
  },
);

describe('brand palettes', () => {
  it('should keep the brand colors exact', () => {
    expect(atomic.indigo[50]).toBe('#4C32D4');
    expect(atomic.coral[70]).toBe('#F19C7A');
  });

  it.each([
    ['indigo', atomic.indigo],
    ['coral', atomic.coral],
  ] as const)(
    'should increase %s luminance with the step number',
    (_, palette) => {
      const steps = Object.entries(palette)
        .map(([step, hex]) => [Number(step), relativeLuminance(hex)] as const)
        .sort(([a], [b]) => a - b);

      steps.slice(1).forEach(([, luminance], i) => {
        expect(luminance).toBeGreaterThan(steps[i]![1]);
      });
    },
  );
});
