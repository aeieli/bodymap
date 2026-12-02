import care from '../../../content/i18n/de/care.json' with { type: 'json' };
import type { Dict } from '../types';

const date = new Intl.DateTimeFormat('de', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const list = new Intl.ListFormat('de');

export const site: Dict['site'] = {
  description: "BodyMap ist die Gesundheitsseite von Safafish: Sie erklärt Symptome, Schmerzen und häufige Untersuchungen an einem 3D-Modell des menschlichen Körpers.",
  home: 'Startseite',
  mainNav: 'Hauptnavigation',
  menuNav: 'Hauptnavigation (Menü)',
  menu: 'Menü',
  openMenu: 'Menü öffnen',
  closeMenu: 'Menü schließen',
  search: {
    label: 'Nach Symptomen oder Erkrankungen suchen',
    placeholder: 'Symptome suchen',
    menuPlaceholder: 'Symptom eingeben, z. B. Bauchschmerzen unten rechts',
    results: 'Suchergebnisse',
    kinds: { symptom: 'Symptom', disease: 'Erkrankung', pain: 'Schmerzlexikon' },
    empty: 'Keine Treffer für „{text}“. Versuchen Sie es mit anderen Wörtern oder tippen Sie auf die Stelle am Körper.',
    unavailable: 'Die Suche ist vorübergehend nicht verfügbar. Versuchen Sie es erneut.',
    bloodPressure: 'Blutdruck {reading} · {band}',
  },
  links: {
    symptoms: 'Häufige Symptome',
    departments: 'Medizinische Fachabteilungen',
    exams: 'Medizinische Untersuchungen',
    diseases: 'Häufige Erkrankungen',
    about: 'Über diese Website',
    credits: 'Quellen',
  },
  footer: {
    note: care.copy.footer.replace('{emergencyNumber}', care.emergencyNumber),
    nav: 'Navigation am Seitenende',
  },
  tabs: { label: 'Navigation am unteren Bildschirmrand', home: 'Start', symptom: 'Symptome', disease: 'Erkrankungen', pain: 'Schmerzen', vital: 'Messwerte' },
  credits: {
    button: 'Urheberrecht und Quellen',
    close: 'Schließen',
    modelHeading: '3D-Körpermodell',
    modelText: 'Bearbeitet nach Z-Anatomy (CC BY-SA 4.0). Originalgeometrie BodyParts3D © DBCLS (CC BY 4.0). Wir haben Teile ausgewählt, das Gitternetz vereinfacht und das Dateiformat geändert.',
    textHeading: 'Text',
    textText: 'Wir haben die Texte selbst formuliert. Auf der Quellenseite finden Sie die Quellen zu jeder Seite.',
    license: 'Vollständige Lizenz',
    sources: 'Quellen',
  },
  crumbs: 'Navigationspfad',
  trust: {
    updated: 'Zuletzt aktualisiert am ',
    reviewedBy: (name: string, credential: string) => `Geprüft von ${name} (${credential}), `,
    notReviewed: 'Noch nicht ärztlich geprüft',
    method: 'Wie unsere Texte entstehen',
    date: (iso: string) => date.format(new Date(iso)),
  },
  sources: {
    heading: 'Quellen (überwiegend auf Englisch)',
    line: (shown: readonly string[], total: number) => `Quellen für diese Seite: ${list.format([...shown, ...(total > shown.length ? [`${total - shown.length} weitere`] : [])])}.`,
    all: 'Alle Quellen zu dieser Seite (überwiegend auf Englisch)',
  },
  language: { label: 'Sprache', switchTo: 'Sprache wechseln' },
  notFound: {
    title: 'Seite nicht gefunden',
    description: 'Unter dieser Adresse gibt es keine Seite. Auf BodyMap finden Sie häufige Erkrankungen, passende Fachrichtungen und übliche Untersuchungen am 3D-Körper.',
    before: 'Unter dieser Adresse gibt es keine Seite. Sie können ',
    home: 'zur Startseite gehen',
    middle: ' oder ',
    finder: 'nach einem Symptom suchen',
    after: '.',
  },
};
