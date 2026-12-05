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
  reading: 'Zum Weiterlesen',
  msdConsumer: 'MSD Manual · Ausgabe für alle (Englisch)',
  msdConsumerNote: 'Allgemeinverständlich erklärt',
  msdProfessional: 'MSD Manual · Fachausgabe (Englisch)',
  msdProfessionalNote: 'Diagnose, Abgrenzung von ähnlichen Erkrankungen und Behandlung',
  hospital: 'An wen können Sie sich wenden?',
  departments: 'Anlaufstellen',
  severePain: (department) => `Bei starken Schmerzen: ${department}`,
  exams: 'Übliche Untersuchungen',
  ambulanceWarning: 'Rufen Sie bei einem dieser Warnzeichen sofort {emergencyNumber} an',
  redFlags: 'Wann Sie sofort den Notruf 112 wählen oder in die Notaufnahme müssen',
  seeDoctorSoon: 'Lassen Sie diese Anzeichen rasch ärztlich abklären. Wenn es außerhalb der Sprechzeiten nicht warten kann, wählen Sie 116117.',
  related: 'Andere Erkrankungen an dieser Körperstelle',
};
