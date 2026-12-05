import care from '../../../content/i18n/de/care.json' with { type: 'json' };
import type { Dict } from '../types';

const and = new Intl.ListFormat('de', { type: 'conjunction' });
const or = new Intl.ListFormat('de', { type: 'disjunction' });

export const home: Dict['home'] = {
  title: 'Wo tut es weh? Mögliche Ursachen am 3D-Körper finden',
  description: 'Tippen Sie auf den 3D-Körper oder suchen Sie nach einem Symptom. Finden Sie mögliche Ursachen und die erste Anlaufstelle in Deutschland.',
  heading: { first: 'Wo tut es weh?', rest: 'Was Ihre Beschwerden bedeuten können' },
  lede: 'Tippen Sie auf eine Körperstelle oder geben Sie ein Symptom ein. Erfahren Sie, was dahinterstecken kann, wohin Sie sich wenden können und welche Untersuchungen üblich sind.',
  search: { placeholder: 'Zum Beispiel Bauchweh, Schwindel', label: 'Symptom eingeben', button: 'Suchen' },
  popular: 'Beispiele für die Suche',
  viewerLabel: '3D-Körpermodell. Tippen Sie auf eine Stelle, um häufige Beschwerden dort zu sehen',
  regionLine: (names) => `Häufige Ursachen an dieser Stelle: ${or.format(names)}`,
  regionGo: 'Mögliche Ursachen ansehen →',
  hint: 'Tippen Sie auf eine Körperstelle, um häufige Beschwerden dort zu sehen',
  tip: '{name} antippen und nachsehen',
  missing: 'Zu dieser Stelle gibt es noch keine Informationen. Tippen Sie woanders hin oder geben Sie oben ein Symptom ein.',
  symptomsHeading: 'Häufige Symptome',
  allSymptoms: 'Alle Symptome →',
  painCount: (n) => `Alle ${n} Schmerzarten →`,
  vitalsLede: 'Spürt man hohen Blutdruck? Kann eine Smartwatch ihn erkennen?',
  offReading: (label, feelings) => `${label}: ${and.format(feelings)}.`,
  device: (name, measurement) => `${name}: ${measurement === 'estimate' ? 'Geschätzter Wert' : measurement === 'direct' ? 'misst den Wert direkt' : 'gibt nur Hinweise, ohne Messwert'}`,
  emergencyHeading: `Rufen Sie bei diesen Warnzeichen sofort ${care.emergencyNumber} an. Schlagen Sie vorher nicht erst nach.`,
};
