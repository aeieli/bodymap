import care from '../../../content/i18n/en/care.json' with { type: 'json' };
import { fill } from '../../format';
import type { Dict } from '../types';

const list = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `${n} common symptoms: what they may mean and who to see`,
    description: (n: number) =>
      `Explore ${n} common symptoms, including headache, chest pain and dizziness. See possible causes, where to get care, and what tests are common.`,
    heading: 'Common symptoms',
    lede: (n: number) =>
      `${n} common symptoms, named in everyday words. Open one to see which conditions it may be linked to, where to get care, which tests are common and when to get emergency care right away.`,
    hint: (shown: readonly string[], total: number) => `${shown.join(', ')}${total > shown.length ? ` and ${total - shown.length} more` : ''}`,
  },
  departments: {
    title: (n: number) => `${n} care services and specialties and what they treat`,
    description: (n: number) =>
      `Explore ${n} U.S. care services and specialties, the conditions they treat, and when to start with primary care or get emergency help.`,
    lede: care.copy.directoryIntro,
    hint: (shown: readonly string[], total: number) =>
      `${total === 1 ? '1 condition' : `${total} conditions`}: ${shown.join(', ')}${total > shown.length ? ' and more' : ''}`,
  },
  exams: {
    title: (n: number) => `${n} common medical tests and what each one checks`,
    description: (n: number) =>
      `Blood count, ECG, chest X-ray, ultrasound, endoscopy, CT, MRI and more: ${n} tests in plain words, how each is done, what it checks and whether it uses radiation.`,
    heading: 'Common medical tests',
    lede: 'Each test is explained in one sentence: how it is done and what it looks at. Tests marked "Goes inside the body" put an instrument inside you, and tests marked "Radiation" give a small dose of radiation.',
    invasive: 'Goes inside the body',
    radiation: 'Radiation',
  },
  diseases: {
    title: (n: number) => `${n} common conditions by department, pain and urgency`,
    description: (n: number) =>
      `Browse ${n} common conditions by body system, care service, pain, urgency, and what home devices can measure. See where to start getting care.`,
    heading: 'Directory of common conditions',
    lede: (n: number) => `${n} common conditions, sorted several ways`,
    filter: 'Filter the list',
    placeholder: 'Filter this list',
    tabs: 'Sort by',
    system: {
      label: 'Body system',
    },
    department: {
      label: 'Care service or specialty',
      hint: 'Browse the care services and specialties involved. Each condition page says where to start and when to get emergency care.',
      emergencyNote: 'Get emergency care first. The hospital can arrange specialist care.',
    },
    pain: {
      label: 'How it hurts',
      hint: 'Find a condition by how the pain feels. Tap the small name to watch an animation.',
      card: (card: readonly string[]) => card.join(', '),
      term: (name: string) => `Doctors call it "${name}"`,
    },
    urgency: {
      label: 'Urgency',
      hint: 'The same condition can be mild or severe, and where to go changes with it. Go by the emergency signs on each condition page.',
      emergencyNote: fill(care.copy.urgentAction, { emergencyNumber: care.emergencyNumber }),
    },
    device: {
      label: 'Home checks',
      hint: 'Conditions a home device or watch can give clues to. A device reading is not a diagnosis.',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `Measures it: ${list(direct)}.` : '', flags.length ? `Only flags it: ${list(flags)}.` : ''].filter(Boolean).join(' '),
      term: 'See the ranges',
    },
    showAll: 'Show all',
    noneBefore: 'No matching conditions. Try other words, or ',
    noneLink: 'look up a symptom',
    noneAfter: '.',
    client: {
      count: '{n} conditions',
      countOne: '{n} condition',
      hidden: '{n} conditions hidden because you chose "{sex}"',
      hiddenOne: '{n} condition hidden because you chose "{sex}"',
    },
  },
};
