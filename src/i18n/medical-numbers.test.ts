import { expect, it } from 'vitest';
import { COLLECTIONS, overlayFiles, type Collection } from './content';
import { CONTENT_SOURCE_LOCALE, ENABLED_LOCALES, type Locale } from './locales';
import englishCare from '../content/i18n/en/care.json';
import exceptions from './medical-number-allowlist.json';

type Allowlist = Partial<Record<Locale, Record<string, Record<string, string>>>>;
const allowlist: Allowlist = exceptions;
const referenceLocale = 'en';

/** Keep the path to each text field, including the index of each list item. */
function* textFields(value: unknown, path = ''): Generator<[string, string]> {
  if (typeof value === 'string') {
    yield [path, value];
  } else if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) yield* textFields(item, `${path}[${index}]`);
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      // Search aliases are chosen per language, not translated, so their count and order differ.
      if (key === 'url' || key === 'msd' || key === 'aliases') continue;
      yield* textFields(child, path ? `${path}.${key}` : key);
    }
  }
}

// These languages write 38,3 for 38.3.
const DECIMAL_COMMA: ReadonlySet<Locale> = new Set(['fr', 'es', 'de']);

// Digits inside a word, as in HbA1c or SpO2, are part of a name, not a value.
// The English edition's own phone numbers (911, the 988 crisis line); each edition names its country's numbers instead.
const ENGLISH_PHONE_NUMBERS: ReadonlySet<string> = new Set([englishCare.emergencyNumber, '988']);

function numbers(text: string, locale: Locale = referenceLocale): string[] {
  let withoutUrls = text.replace(/https?:\/\/[^\s<>"']+/gi, '');
  if (DECIMAL_COMMA.has(locale)) withoutUrls = withoutUrls.replace(/(\d),(\d)/g, '$1.$2');
  const found = withoutUrls.match(/(?<![A-Za-z0-9])[0-9]+(?:\.[0-9]+)?/g) ?? [];
  return (locale === referenceLocale ? found.filter((n) => !ENGLISH_PHONE_NUMBERS.has(n)) : found).sort();
}

/** The items of `want` left after removing one match in `have` for each: the numbers a translation dropped. */
function withoutAll(want: readonly string[], have: readonly string[]): string[] {
  const left = [...have];
  return want.filter((n) => {
    const i = left.indexOf(n);
    if (i < 0) return true;
    left.splice(i, 1);
    return false;
  });
}

// Only these fields translate shared concepts. Country guidance, sources and search aliases are independent.
const sharedFields: Record<Collection, readonly string[]> = {
  diseases: ['name'],
  symptoms: ['name'],
  exams: ['name', 'plain'],
  'pain-types': ['name', 'plain', 'definition', 'mechanism', 'variants'],
  vitals: [],
};
function sharedText(collection: Collection, entry: unknown) {
  const record = entry as Record<string, unknown>;
  return new Map(sharedFields[collection].flatMap((key) => [...textFields(record?.[key], key)]));
}

// A translation may write a number the English spells out ("two weeks" -> "2週間"); it may not drop one.
it('preserves the English medical numbers in shared translated fields', () => {
  const english = overlayFiles(referenceLocale);
  const differences: string[] = [];
  const translations = ENABLED_LOCALES.filter((code) => code !== CONTENT_SOURCE_LOCALE && code !== referenceLocale);
  for (const locale of translations) {
    const translated = overlayFiles(locale);
    for (const collection of COLLECTIONS) {
      const ids = new Set([...Object.keys(english[collection]), ...Object.keys(translated[collection])]);
      for (const id of ids) {
        const originalFields = sharedText(collection, english[collection][id]);
        const translatedFields = sharedText(collection, translated[collection][id]);
        const fields = new Set([...originalFields.keys(), ...translatedFields.keys()]);
        for (const field of fields) {
          const expected = numbers(originalFields.get(field) ?? '');
          const found = numbers(translatedFields.get(field) ?? '', locale);
          const missing = withoutAll(expected, found);
          const reason = allowlist[locale]?.[id]?.[`${collection}.${field}`];
          if (!missing.length || reason?.trim()) continue;
          differences.push(`${locale}/${collection}/${id} ${field}: missing [${missing.join(', ')}] of [${expected.join(', ')}], found [${found.join(', ')}]`);
        }
      }
    }
  }
  expect(differences, differences.join('\n')).toEqual([]);
});
