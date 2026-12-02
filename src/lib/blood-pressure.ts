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
  return { band: rule.defaultBand, split: false };
}

export interface BloodPressureGuide {
  rule: BloodPressureRule;
  bandIds: readonly string[];
}

/** Search and the reading form resolve the band id against this edition's displayed labels. */
export function interpretReading(reading: BloodPressure, guide: BloodPressureGuide, labels: readonly string[]) {
  const { band, split } = gradeBloodPressure(reading, guide.rule);
  const index = guide.bandIds.indexOf(band);
  return { band, split, index, label: labels[index]! };
}
