import { fill } from '../i18n/format';
import type { BloodPressureRule, PressureLimits } from '../domain/types';

export interface BloodPressure {
  systolic: number;
  diastolic: number;
}

/** A pair a home cuff can show, top number first; anything else, including decimals, gives null. */
export function readingOf(systolic: number, diastolic: number): BloodPressure | null {
  const whole = Number.isInteger(systolic) && Number.isInteger(diastolic);
  if (!whole || systolic <= diastolic || systolic < 60 || systolic > 300 || diastolic < 30 || diastolic > 200) return null;
  return { systolic, diastolic };
}

// 150/95 anywhere in the text; 150 95 or 150-95 only as the whole text, since a dash or space also joins ranges and counts.
const SLASHED = /(?<!\d|\d\.)(\d{2,3})\s*\/\s*(\d{2,3})(?!\d|\.\d|%)/;
const BARE = /^\s*(\d{2,3})\s*[-\s]\s*(\d{2,3})\s*$/;

/** The first blood pressure in what someone typed. The larger number is taken as the top one. */
export function parseBloodPressure(text: string): BloodPressure | null {
  const plain = text.normalize('NFKC');
  const match = SLASHED.exec(plain) ?? BARE.exec(plain);
  if (!match) return null;
  const [a, b] = [Number(match[1]), Number(match[2])];
  return readingOf(Math.max(a, b), Math.min(a, b));
}

function within(value: number, { min, below }: PressureLimits): boolean {
  return (min === undefined || value >= min) && (below === undefined || value < below);
}

// A default category is bounded at the low end only if the edition grades low readings
// on both axes. A displayed symptom-only band supplies no numerical lower bound.
export function hasLowerBounds(rule: BloodPressureRule) {
  return (['systolic', 'diastolic'] as const).every((axis) => rule.thresholds.some((row) => {
    const limits = row[axis];
    const other = axis === 'systolic' ? row.diastolic : row.systolic;
    return limits?.below !== undefined && limits.min === undefined && (row.match === 'any' || !other);
  }));
}

/** Evaluate the edition’s predicates in priority order, independently of the order of the displayed bands. */
export function gradeBloodPressure({ systolic, diastolic }: BloodPressure, rule: BloodPressureRule) {
  for (const row of rule.thresholds) {
    const matches: boolean[] = [];
    if (row.systolic) matches.push(within(systolic, row.systolic));
    if (row.diastolic) matches.push(within(diastolic, row.diastolic));
    const all = matches.every(Boolean);
    if (row.match === 'all' ? all : matches.some(Boolean)) {
      return { band: row.band, split: Boolean(row.showSplit) && !all };
    }
  }
  return { band: hasLowerBounds(rule) ? rule.defaultBand : null, split: false };
}

export interface BloodPressureGuide {
  rule: BloodPressureRule;
  bandIds: readonly string[];
}

export interface ReadingCopy {
  bands: readonly string[];
  actions?: Record<string, string>;
  unclassified?: string;
}

export function interpretReading(reading: BloodPressure, guide: BloodPressureGuide, copy: ReadingCopy, template: string) {
  const { band, split } = gradeBloodPressure(reading, guide.rule);
  const pair = `${reading.systolic}/${reading.diastolic}`;
  if (band === null) return { index: -1, label: fill(copy.unclassified!, { reading: pair }), action: '', split };
  const index = guide.bandIds.indexOf(band);
  return { index, label: fill(template, { reading: pair, band: copy.bands[index]! }), action: copy.actions?.[band] ?? '', split };
}
