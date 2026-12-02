import { expect, it } from 'vitest';
import { COLLECTIONS, overlayFiles } from './content';
import { CONTENT_SOURCE_LOCALE, ENABLED_LOCALES, type Locale } from './locales';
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
function numbers(text: string, locale: Locale = referenceLocale): string[] {
  let withoutUrls = text.replace(/https?:\/\/[^\s<>"']+/gi, '');
  if (DECIMAL_COMMA.has(locale)) withoutUrls = withoutUrls.replace(/(\d),(\d)/g, '$1.$2');
  return (withoutUrls.match(/(?<![A-Za-z0-9])[0-9]+(?:\.[0-9]+)?/g) ?? []).sort();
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

// A translation may write a number the English spells out ("two weeks" -> "2週間"); it may not drop one.
it('preserves the English medical numbers in each translated field and list item', () => {
  const english = overlayFiles(referenceLocale);
  const differences: string[] = [];
  const translations = ENABLED_LOCALES.filter((code) => code !== CONTENT_SOURCE_LOCALE && code !== referenceLocale);
  for (const locale of translations) {
    const translated = overlayFiles(locale);
    for (const collection of COLLECTIONS) {
      const ids = new Set([...Object.keys(english[collection]), ...Object.keys(translated[collection])]);
      for (const id of ids) {
        const originalFields = new Map(textFields(english[collection][id]));
        const translatedFields = new Map(textFields(translated[collection][id]));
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
