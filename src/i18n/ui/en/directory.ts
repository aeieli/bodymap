import type { Dict } from '../types';

const list = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

export const directory: Dict['directory'] = {
  symptoms: {
    title: (n: number) => `${n} common symptoms: what they may mean and who to see`,
    description: (n: number) =>
      `Headache, chest pain, stomach ache, dizziness, cough and ${n - 5} more symptoms: linked conditions, when to get emergency care, which department and usual tests.`,
    heading: 'Common symptoms',
    lede: (n: number) =>
      `${n} common symptoms, named in everyday words. Open one to see which conditions it may be linked to, which department to see, which tests are usual and when to get emergency care right away.`,
    hint: (shown: readonly string[], total: number) => (total > shown.length ? `${shown.join(', ')} and ${total - shown.length} more` : list(shown)),
  },
  departments: {
    title: (n: number) => `${n} hospital departments and the conditions each one sees`,
    description: (n: number) =>
      `Not sure which department to see? ${n} hospital departments: the conditions each one sees, their symptoms, usual tests and when to skip the clinic for the ER.`,
    lede: 'These are hospital departments and specialties. The list follows how hospitals in mainland China organize their outpatient clinics. A condition can often be seen in several departments, and each department page says whether it is the first choice or another option.',
    hint: (shown: readonly string[], total: number) =>
      `${total === 1 ? '1 condition' : `${total} conditions`}: ${total > shown.length ? `${shown.join(', ')} and more` : list(shown)}`,
  },
  exams: {
    title: (n: number) => `${n} common hospital tests and what each one checks`,
    description: (n: number) =>
      `Blood count, ECG, chest X-ray, ultrasound, endoscopy, CT, MRI and more: ${n} tests in plain words, how each is done, what it checks and whether it uses radiation.`,
    heading: 'Common hospital tests',
    lede: 'Each test is explained in one sentence: how it is done and what it looks at. Tests marked "Goes inside the body" put an instrument inside you, and tests marked "Radiation" give a small dose of radiation.',
    invasive: 'Goes inside the body',
    radiation: 'Radiation',
  },
  diseases: {
    title: (n: number) => `${n} common conditions by department, pain and urgency`,
    description: (n: number) =>
      `${n} common conditions sorted by body system, department, how the pain feels, urgency and what home devices can measure, each with symptoms, department and tests.`,
    heading: 'Directory of common conditions',
    lede: (n: number) => `${n} common conditions, sorted several ways`,
    filter: 'Filter the list',
    placeholder: 'A condition or a symptom, e.g. chest pain',
    tabs: 'Sort by',
    system: {
      label: 'Body system',
      hint: (n: number) => `${n} groups by body system, matching the chapters of the MSD Manual Consumer Version`,
    },
    department: {
      label: 'Department',
      hint: 'Pick a department first. A condition can often be seen in several; if the pain is severe or you have emergency signs, go to the emergency department.',
      emergencyNote: 'Go to the emergency department first; they send you on to a specialist.',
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
      emergencyNote: 'If you have emergency signs, call emergency services or go straight to the emergency department.',
    },
    device: {
      label: 'Home checks',
      hint: 'Conditions a home device or watch can give clues to. A device reading is not a diagnosis.',
      note: (direct: readonly string[], flags: readonly string[]) =>
        [direct.length ? `Measures it: ${list(direct)}.` : '', flags.length ? `Only flags it: ${list(flags)}.` : ''].filter(Boolean).join(' '),
      term: 'See the ranges',
    },
    legend: 'Has signs that mean calling emergency services',
    showAll: 'Show all',
    redFlags: 'Has emergency signs',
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
