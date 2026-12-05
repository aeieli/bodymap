import type { Dict } from '../types';

const list = new Intl.ListFormat('de');

export const vital: Dict['vital'] = {
  list: (items) => list.format(items),
  phrases: (items) => list.format(items),
  feelings: (items) => items.join(' · '),
  shortUnit: (unit) => unit.split(';')[0]!.replace(/\s*\([^()]*\)$/, ''),
  measuresDirectly: (devices) => `Misst den Wert direkt: ${devices}`,
  hintOnly: (devices) => `Gibt nur Hinweise: ${devices}`,
  index: {
    title: 'Körpermesswerte in Deutschland einordnen',
    description: 'Blutdruck, Puls, Blutsauerstoff, Temperatur und Blutzucker einordnen. Mit Hinweisen zu Messgeräten, deutschen Richtwerten und Warnzeichen.',
    lede: 'Spürt man hohen Blutdruck? Kann eine Smartwatch ihn erkennen?',
    bandCount: (count) => `${count} Wertebereiche`,
    bandTitle: (label, range) => `${label}: ${range}`,
    bandHidden: (label, severity) => `${label} (${severity.toLowerCase()})`,
  },
  unclassified: 'Dieser Messwert ({reading}) lässt sich mit dieser Leitlinie nicht einordnen. Wenden Sie sich bei Schwindel, Ohnmacht oder Unwohlsein an eine Ärztin oder einen Arzt. Rufen Sie bei Notfallzeichen {emergencyNumber} an.',
  page: {
    unit: (unit) => {
      const [primary, secondary] = unit.split(' / ', 2);
      return secondary ? `Einheit: ${primary} (${secondary})` : `Einheit: ${primary}`;
    },
    bands: 'Wertebereiche und mögliche Beschwerden',
    bandsLabel: 'Wählen Sie einen Wertebereich, um die Beschwerden am Körper zu sehen',
    devices: 'Welche Geräte messen den Wert?',
    device: 'Gerät',
    feature: 'Funktion',
    reading: 'Messwert',
    caution: 'Worauf Sie achten sollten',
    estimate: 'Geschätzter Wert',
    direct: 'Misst direkt',
    hint: 'Nur ein Hinweis',
    notes: 'Was Sie außerdem wissen sollten',
    related: 'Erkrankungen, die damit zusammenhängen können',
    viewerLabel: (name) => `3D-Körper: mögliche Beschwerden im gewählten Wertebereich (${name})`,
    feltIn: (where) => `Betroffene Körperstellen: ${where}`,
    nothingFelt: 'Keine typische Körperstelle',
    check: {
      heading: 'Blutdruck aus Praxis oder Klinik einordnen',
      top: 'Oberer Wert (systolisch)',
      bottom: 'Unterer Wert (diastolisch)',
      result: 'Praxiswerte: {reading} · {band}. Ungewöhnlich niedrige Werte, besonders mit Schwindel oder Schwäche, ärztlich abklären lassen. Bei Bewusstlosigkeit sofort 112 wählen.',
      split: 'Die beiden Zahlen liegen in verschiedenen Bereichen. Es zählt der höhere Bereich.',
      invalid: 'Prüfen Sie die Eingabe. Verwenden Sie ganze Zahlen: oben 60–300, unten 30–200. Die obere Zahl muss größer sein.',
    },
  },
};
