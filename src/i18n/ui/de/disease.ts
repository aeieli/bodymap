import care from '../../../content/i18n/de/care.json' with { type: 'json' };
import type { Dict } from '../types';

const list = new Intl.ListFormat('de');

export const disease: Dict['disease'] = {
  places: (names) => list.format(names),
  alsoCalled: (alias) => `Auch bekannt als ${alias}`,
  viewerPain: (name, card, where) => `3D-Körper: ${name}. So fühlt es sich an: ${card}. Körperstellen: ${where}`,
  viewerRegions: (name, where) => `3D-Körper: ${name}. Häufig betroffene Körperstellen: ${where}`,
  switchPains: 'Zwischen den Schmerzarten dieser Erkrankung wechseln',
  regionsTag: 'Häufig betroffene Körperstellen',
  regionsLine: (where) => `${where}. Schmerzen sind bei dieser Erkrankung meist kein Hauptsymptom.`,
  symptoms: 'Häufige Symptome',
  signs: 'Was Sie außerdem wissen sollten',
  devices: 'Was Smartwatches und Geräte für zu Hause anzeigen können',
  measuresDirectly: (devices) => `Misst den Wert direkt: ${devices}`,
  hintsOnly: (devices) => `Gibt Hinweise, ersetzt keine Diagnose: ${devices}`,
  vitalBands: 'Messwerte und ihre Bereiche ansehen →',
  reading: 'Zum Weiterlesen (auf Englisch)',
  msdConsumer: 'MSD Manual · Ausgabe für alle (Englisch)',
  msdConsumerNote: 'Allgemeinverständlich erklärt',
  msdProfessional: 'MSD Manual · Fachausgabe (Englisch)',
  msdProfessionalNote: 'Diagnose, Abgrenzung von ähnlichen Erkrankungen und Behandlung',
  hospital: 'Welche Fachrichtung ist zuständig?',
  departments: 'Fachabteilungen',
  severePain: (department) => `Bei starken Schmerzen: ${department}`,
  exams: 'Übliche Untersuchungen',
  redFlags: `Rufen Sie sofort ${care.emergencyNumber} an oder gehen Sie in die Notaufnahme, wenn Sie mindestens eines dieser Anzeichen bemerken`,
  seeDoctorSoon: 'Lassen Sie sich heute oder morgen ärztlich untersuchen, wenn Sie mindestens eines dieser Anzeichen bemerken',
  related: 'Andere Erkrankungen an dieser Körperstelle',
};
