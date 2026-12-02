import type { Dict } from '../types';
import type { AboutCounts } from '../zh/about';

export const about: Dict['about'] = {
  title: 'Über BodyMap: Wer dahintersteht und wie die Texte entstehen',
  description: 'BodyMap bietet Gesundheitsinfos von Safafish. Erfahren Sie, welche Quellen wir nutzen, wie wir Texte schreiben und prüfen und wie Sie Fehler melden können.',
  heading: 'Über BodyMap',
  intro: 'BodyMap zeigt Schmerzen und andere Beschwerden am 3D-Körper. Sie erfahren, welche häufigen Erkrankungen infrage kommen, welche Fachrichtung zuständig ist, welche Untersuchungen üblich sind und wann Sie sofort Notfallhilfe brauchen. Diese Informationen ersetzen keine ärztliche Diagnose.',
  who: {
    heading: 'Wer dahintersteht',
    before: 'BodyMap wird erstellt und betreut von ',
    after: (c: AboutCounts) => ` unter bodymap.safafish.com. Die Website umfasst derzeit ${c.diseases} häufige Erkrankungen, ${c.symptoms} Symptome, ${c.departments} Fachabteilungen, ${c.exams} Untersuchungen, ${c.painTypes} Schmerzarten und ${c.vitals} Körpermesswerte.`,
  },
  method: {
    heading: 'Wie unsere Texte entstehen',
    sources: {
      lead: 'Wir beginnen mit den Quellen. ',
      before: 'Jeder Text zu einer Erkrankung, einer Schmerzart oder einem Körpermesswert stützt sich auf veröffentlichte medizinische Quellen. Dazu zählen vor allem die Gesundheitsseiten des britischen National Health Service (NHS), die allgemein verständliche Ausgabe des MSD Manual sowie einige Beiträge der American Heart Association und von MedlinePlus. Die Quellen finden Sie unten auf jeder Seite. Außerdem gibt es ',
      link: 'eine Übersicht aller Quellen (überwiegend auf Englisch)',
      after: '.',
    },
    steps: [
      {
        lead: 'Wir schreiben in eigenen Worten. ',
        text: 'Wir formulieren die Inhalte in Alltagssprache und ergänzen Fachbegriffe erst danach. Ein Skript vergleicht unsere chinesischen Texte Satz für Satz mit den dort verlinkten chinesischsprachigen Quellen. Wenn 16 oder mehr Zeichen am Stück übereinstimmen, markieren und überarbeiten wir den Satz.',
      },
      {
        lead: 'Die Gliederung orientiert sich an Krankenhäusern auf dem chinesischen Festland. ',
        text: 'Bei den Fachabteilungen folgen wir dem Aufbau der dortigen Ambulanzen. Die Liste zeigt, wohin man sich zuerst wenden kann. Untersuchungen stehen in der Reihenfolge, in der sie üblicherweise stattfinden. Bei jeder Erkrankung steht, wie dringend sie ist: möglicherweise sofortige Notfallhilfe, ärztliche Abklärung heute oder morgen oder ein regulärer Termin.',
      },
      {
        lead: 'Die Seiten zu Symptomen, Fachabteilungen und Untersuchungen beruhen auf den Erkrankungsseiten. ',
        text: 'Seiten wie „Was kann Brustschmerzen verursachen?“ fassen Erkrankungen, Fachabteilungen, Untersuchungen und Notfallzeichen aus den Erkrankungsseiten zusammen. Zu jedem Punkt steht, auf welche Erkrankung er sich bezieht. Die Texte dort werden aus diesen Angaben zusammengestellt.',
      },
      {
        lead: 'Das Datum ändert sich nur, wenn sich der Inhalt ändert. ',
        text: 'Unter „Zuletzt aktualisiert“ steht, wann sich der Inhalt der Seite zuletzt geändert hat. Änderungen am Layout zählen dabei nicht.',
      },
    ],
  },
  review: {
    heading: 'Ärztliche Prüfung',
    checklist: 'Alle Inhalte stehen in einer Checkliste für die ärztliche Prüfung. Für jede Erkrankung lassen sich die Symptome, die Fachabteilungen, die Reihenfolge der Untersuchungen und die Dringlichkeit bestätigen oder korrigieren. Das gilt auch für Warnzeichen, bei denen Sie sofort den Notruf wählen oder zeitnah ärztliche Hilfe suchen sollten. Punkte, bei denen wir uns beim Schreiben unsicher waren, sind zur genaueren Prüfung vermerkt.',
    none: (notice: string) => `Eine ärztliche Prüfung steht noch aus. Deshalb steht auf jeder Seite „${notice}“. Nach der Prüfung stehen dort der Name, die berufliche Qualifikation und das Datum.`,
    some: (n: number, notice: string) => `${n === 1 ? '1 Seite wurde' : `${n} Seiten wurden`} ärztlich geprüft. Dort stehen der Name, die berufliche Qualifikation und das Datum. Auf den übrigen Seiten steht „${notice}“.`,
  },
  disclaimer: {
    heading: 'Hinweise zur Nutzung',
    items: [
      'Diese Website hilft Ihnen, häufige Erkrankungen allgemein zu verstehen. Nutzen Sie sie nicht zur Selbstdiagnose. Sie ersetzt keine ärztliche Untersuchung.',
      'Dasselbe Symptom kann viele Ursachen haben. Die Website behandelt nur einige häufige Erkrankungen. Auch andere Erkrankungen kommen infrage.',
      'Bei Notfallzeichen oder wenn Sie das Gefühl haben, dass es ernst ist, rufen Sie sofort 112 an oder gehen Sie direkt in die nächste Notaufnahme. Suchen Sie vorher nicht erst im Internet.',
      'Halten Sie sich bei Medikamenten, Untersuchungen und Behandlungen an ärztlichen Rat. Messwerte von Blutdruckmessgeräten für zu Hause, Pulsoximetern und Smartwatches dienen nur zur Orientierung.',
    ],
  },
  contact: {
    heading: 'Kontakt',
    before: 'Wenn Sie einen Fehler finden oder etwas schwer verständlich ist, schreiben Sie an ',
    after: ' und nennen Sie die Seitenadresse und was Ihnen aufgefallen ist. Fragen zu Ihrer Gesundheit können wir nicht beantworten. Wenden Sie sich bei Beschwerden bitte an ein Krankenhaus.',
  },
  model: {
    before: 'Der 3D-Körper auf diesen Seiten basiert auf den offenen Anatomiemodellen Z-Anatomy und BodyParts3D. Die Lizenzen und Urheberangaben finden Sie unter ',
    after: '.',
  },
};
