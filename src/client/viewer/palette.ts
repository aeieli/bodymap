import type { HotSpot } from '../../domain/types';

export type Theme = 'light' | 'dark';

export interface HueColors {
  /** The saturated colour the glow tints toward; it carries the contrast. */
  base: string;
  /** The colour at the centre of a spot at full intensity. */
  core: string;
}

export type HuePalette = Readonly<Record<HotSpot['hue'], HueColors>>;

export interface ThemeColors {
  /** palette.test.ts holds every base to 3:1 against this theme's background, floor and translucent skin. */
  hues: HuePalette;
  background: string;
  floor: string;
  shadow: string;
  skin: string;
  skinOpacity: number;
  skeleton: string;
  skeletonOpacity: number;
  nerve: string;
  muscle: string;
  press: string;
}

export const THEMES: Readonly<Record<Theme, ThemeColors>> = {
  light: {
    hues: {
      ache: { base: '#D9541A', core: '#F08A3C' },
      sharp: { base: '#E0283C', core: '#FF9A8C' },
      source: { base: '#8A4FD8', core: '#C9A8F5' },
    },
    background: '#FFFFFF',
    floor: '#EAF4FB',
    shadow: '#7C93A6',
    skin: '#DCE6EE',
    skinOpacity: 0.3,
    skeleton: '#EFE8D8',
    skeletonOpacity: 0.5,
    nerve: '#E9D27C',
    muscle: '#C98A7E',
    press: '#1D2A36',
  },
  dark: {
    hues: {
      ache: { base: '#F07A3A', core: '#FFB27A' },
      sharp: { base: '#FF4F5E', core: '#FFC2B8' },
      source: { base: '#A97CF0', core: '#DCC8FA' },
    },
    background: '#0F1820',
    floor: '#15222D',
    shadow: '#000000',
    skin: '#7F98A9',
    skinOpacity: 0.18,
    skeleton: '#D9D2C2',
    skeletonOpacity: 0.35,
    nerve: '#E3CB72',
    muscle: '#A86E64',
    press: '#E8F1F7',
  },
};

/** Organ tints by node-name prefix, muted so the hot spots stay the only saturated colour on screen. */
export const ORGAN_TINTS: readonly (readonly [prefix: string, color: string])[] = [
  ['left_ventricle', '#B0675F'],
  ['right_ventricle', '#B0675F'],
  ['left_atrium', '#A85F63'],
  ['right_atrium', '#A85F63'],
  ['liver', '#9A5B4F'],
  ['gallbladder', '#7F9566'],
  ['spleen', '#8E5560'],
  ['kidney', '#A0604F'],
  ['ureter', '#C9A48E'],
  ['urinary_bladder', '#D2B09C'],
  ['stomach', '#D3A08D'],
  ['duodenum', '#D1A890'],
  ['jejunum', '#D4AC94'],
  ['pancreas', '#D8B88E'],
  ['oesophagus', '#CFA595'],
  ['trachea', '#D7C2B4'],
  ['vermiform_appendix', '#CDA28A'],
  ['', '#CFA68E'],
];

export function organTint(name: string): string {
  return ORGAN_TINTS.find(([prefix]) => name.startsWith(prefix))![1];
}

function channel(hex: string, offset: number): number {
  const v = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

/** The colour a translucent surface shows over a background, blended per sRGB channel as the browser composites it. */
export function composite(over: string, under: string, alpha: number): string {
  const hex = [1, 3, 5]
    .map((i) => {
      const v = (1 - alpha) * Number.parseInt(under.slice(i, i + 2), 16) + alpha * Number.parseInt(over.slice(i, i + 2), 16);
      return Math.round(v).toString(16).padStart(2, '0');
    })
    .join('');
  return `#${hex.toUpperCase()}`;
}

export function relativeLuminance(hex: string): number {
  return 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}
