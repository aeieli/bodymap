export const SEXES = ['male', 'female'] as const;
export type Sex = (typeof SEXES)[number];

const PARAM: Readonly<Record<Sex, string>> = { male: 'm', female: 'f' };

/** Reads the `sex` URL parameter (m or f); anything else means no choice was made. */
export function parseSex(value: string | null | undefined): Sex | null {
  return SEXES.find((sex) => PARAM[sex] === value || sex === value) ?? null;
}

export function sexParam(sex: Sex): string {
  return PARAM[sex];
}

/** Drops diseases that only one sex can have when the other sex is chosen; no choice keeps every disease. */
export function forSex<D extends { sex?: Sex }>(diseases: readonly D[], sex: Sex | null): D[] {
  return sex === null ? [...diseases] : diseases.filter((d) => d.sex === undefined || d.sex === sex);
}
