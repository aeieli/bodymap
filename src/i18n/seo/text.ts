import { LOCALES, type Locale } from '../locales';

export const textLength = (text: string) => [...text].length;

/** Choose a lead and add the first fitting sentence from each group, in editorial order. */
export function descriptionFrom(
  locale: Locale,
  leads: readonly string[],
  ...details: readonly (readonly string[])[]
): string {
  const { min, max } = LOCALES[locale].description;
  const separator = locale === 'zh' ? '' : ' ';
  for (const lead of leads) {
    if (textLength(lead) > max) continue;
    let description = lead;
    for (const group of details) {
      const sentence = group.find((candidate) => textLength(description + separator + candidate) <= max);
      if (sentence) description += separator + sentence;
    }
    if (textLength(description) >= min) return description;
  }
  throw new Error(`No ${locale} description fits the search limits for "${leads[0]}"`);
}
