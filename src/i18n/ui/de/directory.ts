import care from '../../../content/i18n/de/care.json' with { type: 'json' };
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
    title: (n: number) => `Anlaufstellen in Deutschland: ${n} Fachrichtungen`,
    description: (n: number) => `Erste Anlaufstellen in Deutschland und ${n} Fachrichtungen im Überblick. Wann die Hausarztpraxis, 116117 oder der Notruf 112 hilft.`,
    lede: care.copy.directoryIntro,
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
      label: 'Anlaufstelle oder Fachrichtung',
      hint: 'Sortieren Sie nach Anlaufstelle oder Fachrichtung. Die Hausarztpraxis ist meist der erste Kontakt. Bei Notfallzeichen wählen Sie 112 oder gehen Sie sofort in die Notaufnahme.',
      emergencyNote: 'Bei einem Notfall sorgt der Rettungsdienst oder die Notaufnahme für die weitere Versorgung.',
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
      emergencyNote: `Wählen Sie bei Notfallzeichen ${care.emergencyNumber} oder gehen Sie sofort in die Notaufnahme. Bei dringenden Beschwerden außerhalb der Sprechzeiten hilft ${care.adviceLine}.`,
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
