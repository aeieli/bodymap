import care from '../../../content/i18n/en/care.json' with { type: 'json' };
import type { Dict } from '../types';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const site: Dict['site'] = {
  description: 'BodyMap is Safafish’s interactive 3D guide to symptoms, pain, and common medical tests.',
  home: 'Home',
  mainNav: 'Main navigation',
  menuNav: 'Main navigation (menu)',
  menu: 'Menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  search: {
    label: 'Search symptoms or conditions',
    placeholder: 'Search symptoms',
    menuPlaceholder: 'Type a symptom, e.g. lower right belly pain',
    results: 'Search results',
    kinds: { symptom: 'Symptom', disease: 'Condition', pain: 'Pain dictionary' },
    empty: 'Nothing found for "{text}". Try other words, or tap the place on the body.',
    unavailable: 'Search is temporarily unavailable. Try again.',
    bloodPressure: 'Blood pressure {reading} · {band} for this reading',
  },
  links: {
    symptoms: 'Common symptoms',
    departments: 'Care services and specialties',
    exams: 'Medical tests',
    diseases: 'Common conditions',
    about: 'About this site',
    credits: 'Sources',
  },
  footer: {
    note: care.copy.footer.replace('{emergencyNumber}', care.emergencyNumber),
    nav: 'Footer navigation',
  },
  tabs: { label: 'Bottom navigation', home: 'Home', symptom: 'Symptoms', disease: 'Conditions', pain: 'Pain', vital: 'Readings' },
  credits: {
    button: 'Copyright and credits',
    close: 'Close',
    modelHeading: '3D body model',
    modelText:
      'Adapted from Z-Anatomy, CC BY-SA 4.0; original geometry BodyParts3D © DBCLS, CC BY 4.0. We selected parts, reduced the mesh and converted the format.',
    textHeading: 'Text',
    textText: 'Written in our own words; each page lists its sources on the Sources page.',
    license: 'Full license',
    sources: 'Sources',
  },
  crumbs: 'Breadcrumb',
  trust: {
    updated: 'Last updated: ',
    reviewedBy: (name: string, credential: string) => `Reviewed by ${name} (${credential}), `,
    notReviewed: 'Not yet reviewed by a doctor',
    method: 'How we write these pages',
    date: (iso: string) => {
      const [y, m, d] = iso.split('-').map(Number);
      return `${MONTHS[m! - 1]} ${d}, ${y}`;
    },
  },
  sources: {
    heading: 'Sources',
    line: (shown: readonly string[], total: number) => `Sources for this page: ${shown.join(', ')}${total > shown.length ? ` and ${total - shown.length} more` : ''}.`,
    all: 'All sources for this page',
  },
  language: {
    label: 'Language',
    switchTo: 'Change language',
  },
  notFound: {
    title: 'Page not found',
    description:
      'There is nothing at this address. BodyMap looks up common conditions by body part or symptom, where to get care and which tests are common, on a 3D body.',
    before: 'There is nothing at this address. You can ',
    home: 'go to the home page',
    middle: ' or ',
    finder: 'look up a symptom',
    after: '.',
  },
};
