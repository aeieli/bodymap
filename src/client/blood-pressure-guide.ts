import type { Locale } from '../i18n/locales';
import { CONTENT_SOURCE_LOCALE } from '../i18n/locales';
import type { BloodPressureGuide } from '../lib/blood-pressure';

const files = import.meta.glob<BloodPressureGuide>(['../content/vitals.json', '../content/i18n/*/vitals.json'], {
  eager: true, query: '?bp-rule', import: 'default',
});

export function guideForLocale(locale: Locale): BloodPressureGuide {
  const path = locale === CONTENT_SOURCE_LOCALE ? '../content/vitals.json' : `../content/i18n/${locale}/vitals.json`;
  return files[path]!;
}
