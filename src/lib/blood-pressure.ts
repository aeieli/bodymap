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

interface TypedBloodPressure extends BloodPressure {
  pair: string;
}

const PAIR = /^\s*([0-9０-９]{2,3})(?:\s*[/／-]\s*|\s+)([0-9０-９]{2,3})\s*$/;
const NUMERIC_PAIR = /^\s*[+-]?\d[\d.,eE+\-]*(?:\s*[/\-]\s*|\s+)[+-]?\d[\d.,eE+\-]*\s*$/;

/** Recognize a numeric pair in search so a malformed reading gets the reading error. */
export function looksLikeBloodPressure(text: string): boolean {
  return NUMERIC_PAIR.test(text.normalize('NFKC'));
}

/** Parse the whole input in systolic/diastolic order and keep the digits as entered. */
export function parseBloodPressure(text: string): TypedBloodPressure | null {
  const match = PAIR.exec(text);
  if (!match) return null;
  const top = match[1]!;
  const bottom = match[2]!;
  const reading = readingOf(Number(top.normalize('NFKC')), Number(bottom.normalize('NFKC')));
  return reading && { ...reading, pair: `${top}/${bottom}` };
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

export interface ReadingCopy {
  bands: readonly string[];
  actions?: Record<string, string>;
  unclassified?: string;
}

export function interpretReading(reading: TypedBloodPressure, guide: BloodPressureGuide, copy: ReadingCopy, template: string) {
  const { band, split } = gradeBloodPressure(reading, guide.rule);
  const { pair } = reading;
  if (band === null) return { index: -1, label: fill(copy.unclassified!, { reading: pair }), action: '', split };
  const index = guide.bandIds.indexOf(band);
  return { index, label: fill(template, { reading: pair, band: copy.bands[index]! }), action: copy.actions?.[band] ?? '', split };
}
