import type { Dict } from '../types';

const list = new Intl.ListFormat('de');

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `${n} häufige Symptome: Ursachen und welche Arztpraxis hilft`,
    description: (n: number) => `Kopfweh, Brustschmerzen, Bauchweh, Schwindel, Husten und ${n - 5} weitere Symptome. Mögliche Ursachen, Notfallzeichen, Fachrichtungen und Untersuchungen.`,
    heading: 'Häufige Symptome',
    lede: (n: number) => `${n} häufige Symptome in Alltagssprache. Öffnen Sie eines, um mögliche Ursachen, passende Fachrichtungen, übliche Untersuchungen und Anzeichen für einen Notfall zu sehen.`,
    hint: (shown: readonly string[], total: number) => list.format([...shown, ...(total > shown.length ? [`${total - shown.length} weitere`] : [])]),
  },
  departments: {
    title: (n: number) => `${n} medizinische Fachabteilungen und was sie behandeln`,
    description: (n: number) => `Welche Fachabteilung ist zuständig? ${n} Fachabteilungen mit typischen Erkrankungen, Symptomen und Untersuchungen sowie Hinweisen für die Notaufnahme.`,
    lede: 'Die Liste der Fachabteilungen und Fachrichtungen orientiert sich am Aufbau der Ambulanzen auf dem chinesischen Festland. Häufig kommen mehrere Fachabteilungen infrage. Auf jeder Seite steht, ob die Fachabteilung erste Wahl oder eine weitere Anlaufstelle ist.',
    hint: (shown: readonly string[], total: number) => `${total === 1 ? '1 Erkrankung' : `${total} Erkrankungen`}: ${shown.join(', ')}${total > shown.length ? ' und weitere' : ''}`,
  },
  exams: {
    title: (n: number) => `${n} häufige medizinische Untersuchungen einfach erklärt`,
    description: (n: number) => `Blutbild, EKG, Röntgen, Ultraschall, Spiegelung, CT, MRT u. a. Zu ${n} Untersuchungen: Erfahren Sie, wie sie ablaufen, was sie prüfen und ob Strahlung anfällt.`,
    heading: 'Häufige medizinische Untersuchungen',
    lede: 'Zu jeder Untersuchung erfahren Sie in einem Satz, wie sie abläuft und was sie prüft. „Instrument im Körper“ bedeutet, dass ein Instrument in Ihren Körper eingeführt wird. „Mit Strahlung“ bedeutet, dass Sie einer geringen Strahlendosis ausgesetzt sind.',
    invasive: 'Instrument im Körper',
    radiation: 'Mit Strahlung',
  },
  diseases: {
    title: (n: number) => `${n} häufige Erkrankungen nach Symptomen und Fachrichtung`,
    description: (n: number) => `${n} häufige Erkrankungen nach Organsystem, Fachrichtung, Schmerzart, Dringlichkeit oder Messgeräten für zu Hause. Mit Symptomen und üblichen Untersuchungen.`,
    heading: 'Häufige Erkrankungen im Überblick',
    lede: (n: number) => `${n} häufige Erkrankungen, nach verschiedenen Merkmalen sortiert`,
    filter: 'Liste filtern',
    placeholder: 'In der Liste suchen',
    tabs: 'Sortieren nach',
    system: { label: 'Organsystem' },
    department: {
      label: 'Fachabteilung',
      hint: 'Wählen Sie zuerst eine Fachabteilung. Eine Erkrankung lässt sich häufig in mehreren Abteilungen behandeln. Bei starken Schmerzen oder Notfallzeichen gehen Sie in die Notaufnahme.',
      emergencyNote: 'Gehen Sie zuerst in die Notaufnahme. Von dort werden Sie an die passende Fachabteilung weitergeleitet.',
    },
    pain: {
      label: 'Schmerzart',
      hint: 'Suchen Sie nach der Art der Schmerzen. Tippen Sie auf die kleine Bezeichnung, um die Animation zu sehen.',
      card: (card: readonly string[]) => card.join(', '),
      term: (name: string) => `Der medizinische Begriff lautet „${name}“`,
    },
    urgency: {
      label: 'Dringlichkeit',
      hint: 'Dieselbe Erkrankung kann leicht oder schwer verlaufen. Je nach Verlauf ist eine andere Anlaufstelle zuständig. Achten Sie auf die Warnzeichen auf der jeweiligen Seite.',
      emergencyNote: 'Rufen Sie bei Notfallzeichen 112 an oder gehen Sie direkt in die Notaufnahme.',
    },
    device: {
      label: 'Messungen zu Hause',
      hint: 'Bei diesen Erkrankungen können ein Messgerät für zu Hause oder eine Smartwatch Hinweise liefern. Ein Messwert ersetzt keine Diagnose.',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `Misst direkt: ${list.format(direct)}.` : '', flags.length ? `Gibt nur Hinweise: ${list.format(flags)}.` : ''].filter(Boolean).join(' '),
      term: 'Wertebereiche ansehen',
    },
    showAll: 'Alle anzeigen',
    noneBefore: 'Keine passenden Erkrankungen. Versuchen Sie es mit anderen Wörtern oder ',
    noneLink: 'suchen Sie nach einem Symptom',
    noneAfter: '.',
    client: {
      count: '{n} Erkrankungen',
      countOne: '{n} Erkrankung',
      hidden: '{n} Erkrankungen durch die Auswahl „{sex}“ ausgeblendet',
      hiddenOne: '{n} Erkrankung durch die Auswahl „{sex}“ ausgeblendet',
    },
  },
};
