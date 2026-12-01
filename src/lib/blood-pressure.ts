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

const SYSTOLIC_FLOORS = [120, 140, 160, 180] as const;
const DIASTOLIC_FLOORS = [80, 90, 100, 110] as const;
const level = (value: number, floors: readonly number[]) => 1 + floors.filter((floor) => value >= floor).length;

/**
 * The index of the blood pressure band a reading falls in, by the Chinese 2024 guideline the page uses: 0 low, 1 normal,
 * 2 high-normal, 3 to 5 grade 1 to 3. The higher of the two numbers' bands counts; `split` says they disagreed. The
 * emergency band needs symptoms as well as numbers, so a reading alone never lands there.
 */
export function gradeBloodPressure({ systolic, diastolic }: BloodPressure): { band: number; split: boolean } {
  const top = level(systolic, SYSTOLIC_FLOORS);
  const bottom = level(diastolic, DIASTOLIC_FLOORS);
  const band = Math.max(top, bottom);
  if (band === 1 && (systolic < 90 || diastolic < 60)) return { band: 0, split: false };
  return { band, split: top !== bottom };
}
