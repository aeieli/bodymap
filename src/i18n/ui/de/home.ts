import type { Dict } from '../types';

const and = new Intl.ListFormat('de', { type: 'conjunction' });
const or = new Intl.ListFormat('de', { type: 'disjunction' });

export const home: Dict['home'] = {
  title: 'Wo tut es weh? Mögliche Ursachen am 3D-Körper finden',
  description: 'Tippe auf eine Stelle am 3D-Körper oder suche nach einem Symptom. Sieh mögliche Ursachen, passende Fachrichtungen und übliche Untersuchungen.',
  heading: { first: 'Wo tut es weh?', rest: 'Was deine Beschwerden bedeuten können' },
  lede: 'Tippe auf eine Körperstelle oder gib ein Symptom ein. Erfahre, was dahinterstecken kann, wohin du dich wenden kannst und welche Untersuchungen üblich sind.',
  search: { placeholder: 'Zum Beispiel Bauchweh, Schwindel', label: 'Symptom eingeben', button: 'Suchen' },
  popular: 'Häufig gesucht',
  viewerLabel: '3D-Körpermodell. Tippe auf eine Stelle, um häufige Beschwerden dort zu sehen',
  regionLine: (names) => `Häufige Ursachen an dieser Stelle: ${or.format(names)}`,
  regionGo: 'Mögliche Ursachen ansehen →',
  hint: 'Tippe auf eine Körperstelle, um häufige Beschwerden dort zu sehen',
  tip: '{name} antippen und nachsehen',
  missing: 'Zu dieser Stelle gibt es noch keine Informationen. Tippe woanders hin oder gib oben ein Symptom ein.',
  symptomsHeading: 'Häufige Symptome',
  allSymptoms: 'Alle Symptome →',
  painCount: (n) => `Alle ${n} Schmerzarten →`,
  vitalsLede: 'Spürt man hohen Blutdruck? Kann eine Smartwatch ihn erkennen?',
  offReading: (label, feelings) => `${label}: ${and.format(feelings)}.`,
  device: (name, direct) => `${name}: ${direct ? 'misst den Wert direkt' : 'gibt nur Hinweise, ohne Messwert'}`,
  emergencyHeading: 'Suche jetzt sofort eine Notaufnahme auf oder ruf 112 an',
};
