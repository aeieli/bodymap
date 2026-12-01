import { describe, expect, it } from 'vitest';
import { composite, contrastRatio, organTint, THEMES } from './palette';

describe('palette', () => {
  it('computes WCAG contrast', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#777777')).toBe(1);
  });

  for (const [themeName, theme] of Object.entries(THEMES)) {
    const surfaces = {
      background: theme.background,
      floor: theme.floor,
      skin: composite(theme.skin, theme.background, theme.skinOpacity),
    };
    for (const [surface, color] of Object.entries(surfaces)) {
      for (const [hue, { base }] of Object.entries(theme.hues)) {
        it(`${hue} keeps 3:1 on the ${themeName} ${surface}`, () => {
          expect(contrastRatio(base, color)).toBeGreaterThanOrEqual(3);
        });
      }
    }
  }

  it('composites a translucent colour over a background', () => {
    expect(composite('#FFFFFF', '#000000', 0.5)).toBe('#808080');
    expect(composite('#123456', '#FFFFFF', 1)).toBe('#123456');
  });

  it('tints organs by name prefix with a fallback', () => {
    expect(organTint('kidney_L')).toBe(organTint('kidney_R'));
    expect(organTint('left_ventricle')).not.toBe(organTint('liver'));
    expect(organTint('transverse_colon')).toMatch(/^#[0-9A-F]{6}$/);
  });
});
