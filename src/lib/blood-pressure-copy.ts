import type { CareProfile } from '../domain/care';
import type { Vital } from '../domain/types';
import type { Locale } from '../i18n/locales';
import { fill } from '../i18n/format';
import { ui } from '../i18n/ui';
import { hasLowerBounds, type ReadingCopy } from './blood-pressure';

/** Reuse the edition’s complete instruction, including any conditions and recheck advice. */
export function bloodPressureCopy(bp: Vital, locale: Locale, care: CareProfile): ReadingCopy {
  const rule = bp.bpRule!;
  const actions: Record<string, string> = {};
  // Older records include call instructions in the displayed range or feelings.
  // Look for the complete local number so e.g. 150 mmHg cannot match France’s 15.
  const mentionsEmergencyNumber = (line: string) => line.match(/\d+/g)?.includes(care.emergencyNumber);
  for (const band of bp.bands) {
    if (!rule.thresholds.some((row) => row.band === band.id) && rule.defaultBand !== band.id) continue;
    if (band.action) {
      actions[band.id] = band.action;
    } else if (locale !== 'zh') {
      const lines = [band.range, ...band.feelings].filter(mentionsEmergencyNumber);
      if (lines.length) actions[band.id] = lines.join(' ');
      else if (band.severity === 'critical') actions[band.id] = fill(care.copy.urgentAction, { emergencyNumber: care.emergencyNumber });
    }
  }
  return {
    bands: bp.bands.map((b) => b.label),
    ...(Object.keys(actions).length ? { actions } : {}),
    ...(!hasLowerBounds(rule) ? { unclassified: fill(ui(locale).vital.unclassified, { emergencyNumber: care.emergencyNumber }) } : {}),
  };
}
