import type { CareProfile } from '../domain/care';
import type { Vital } from '../domain/types';
import type { Locale } from '../i18n/locales';
import { fill } from '../i18n/format';
import { ui } from '../i18n/ui';
import type { ReadingCopy } from './blood-pressure';

/** Reuse the edition’s complete instruction, including any conditions and recheck advice. */
export function bloodPressureCopy(bp: Vital, locale: Locale, care: CareProfile): ReadingCopy {
  const actions: Record<string, string> = {};
  for (const band of bp.bands) {
    if (band.action?.showInResult) actions[band.id] = band.action.text;
  }
  return {
    bands: bp.bands.map((b) => b.label),
    ...(Object.keys(actions).length ? { actions } : {}),
    ...(bp.bpRule!.defaultBand === null ? { unclassified: fill(ui(locale).vital.unclassified, { emergencyNumber: care.emergencyNumber }) } : {}),
  };
}
