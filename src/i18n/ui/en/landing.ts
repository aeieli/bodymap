import { shortName } from '../../../lib/names';
import type { Dict } from '../types';

const list = (items: readonly string[]) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
// Names such as "Nausea and vomiting" make "and" ambiguous in a run of names outside a sentence.
const labels = (items: readonly string[]) => items.join(', ');
// "Chest pain" reads "chest pain" mid-sentence; "ECG", "AFib" and "Bell's palsy" keep their capitals.
const lower = (text: string) => (/^[A-Z][a-z]/.test(text) && !/^[A-Z][a-z]*'s\b/.test(text) ? text[0]!.toLowerCase() + text.slice(1) : text);
const inText = (name: string) => lower(shortName(name));
const names = (items: readonly string[]) => list(items.map(inText));
const conditions = (n: number) => (n === 1 ? '1 condition' : `${n} conditions`);

export const landing: Dict['landing'] = {
  list,
  labels,
  linkSep: (i: number, n: number) => (i === 0 ? '' : i === n - 1 ? ' and ' : ', '),
  count: conditions,
  signs: {
    more: (n: number) => `${n} more`,
    from: (items: readonly string[]) => ` (${list(items)})`,
  },
  derived: {
    before: (n: number) => (n === 1 ? 'This page draws on one condition page: ' : `This page draws on these ${n} condition pages: `),
    link: (name: string) => `sources for ${inText(name)}`,
    after: (publishers: readonly string[]) => `. Sources include ${list(publishers)}.`,
  },
  usedFor: (items: readonly string[]) => `Used to check for ${names(items)}`,
  symptomsTitle: 'Common symptoms of these conditions',
  symptom: {
    crumb: 'Symptoms',
    aliases: (aliases: readonly string[]) => `Related search terms · ${labels(aliases)}`,
    answerOne: (symptom: string, items: readonly string[]) => `Among the common conditions on this site, ${inText(symptom)} is mainly seen in ${names(items)}.`,
    answerMany: (symptom: string, shown: readonly string[], total: number) =>
      `${shortName(symptom)} may be linked to ${list([...shown.map(inText), ...(total > shown.length ? [`${total - shown.length} other conditions`] : [])])}.`,
    answerUrgent: (items: readonly string[]) => ` Of these, ${names(items)} may need emergency care right away.`,
    viewer: (symptom: string, where: string) => `3D body showing where ${inText(symptom)} is felt: ${where}`,
    where: 'Where on the body',
    diseasesTitle: 'Conditions it may be linked to',
    introOne: (total: number, symptom: string, items: readonly string[]) =>
      `Of the ${total} common conditions on this site, only ${names(items)} lists ${inText(symptom)} as a common sign. Other conditions we have not covered yet can also cause it, so this does not rule them out.`,
    introMany: (total: number, symptom: string, n: number) =>
      `${n} of the ${total} common conditions on this site can cause ${inText(symptom)}. Those that may need emergency care come first; conditions equally urgent are sorted by name.`,
    departments: (items: readonly string[]) => `Departments: ${labels(items)}`,
    exams: (items: readonly string[]) => `Common tests: ${labels(items)}`,
    examsTitle: 'Usual tests',
    examsOne: (items: readonly string[]) => `These are the usual tests for ${names(items)}, the ones usually done first at the top.`,
    examsMany: 'Sorted by how many of these conditions use the test. Each one says which condition it checks for. A doctor decides which you need after seeing you.',
    examMeta: (items: readonly string[], plain: string) => `Used to check for ${names(items)}. ${plain}`,
    painChip: (card: readonly string[], name: string) => `${card.join(', ')} (${name})`,
    feelTitle: (symptom: string) => `${shortName(symptom)} by how it feels`,
    feelIntro: (symptom: string) =>
      `The same ${inText(symptom)} can feel different, and each feeling points to different conditions. These groups come from how each condition page on this site describes the pain; a condition can sit in more than one group. A feeling is only a clue: a doctor's examination decides.`,
    painTitle: 'What the pain may feel like',
    painIntro: 'Open one to watch a 3D animation and see which is most like your pain.',
    nearbyTitle: 'Often comes with',
    nearbyIntro: (symptom: string) => `Besides ${inText(symptom)}, these conditions often bring the following. The most common come first.`,
    emergencyTitle: 'When to get emergency care now',
    emergencyEmpty: (_symptom: string) =>
      `Get emergency care if symptoms suddenly become severe. Call 911 for life-threatening symptoms or if you cannot get to the emergency room safely.`,
    departmentsTitle: 'Care services and specialties',
    departmentsMany: 'Sorted by how many of these conditions each service helps with',
    departmentsOne: (items: readonly string[]) => `Care for ${names(items)}`,
    ctaTitle: 'Narrow it down in the symptom checker',
    ctaNote: 'Add how the pain feels and anything else that bothers you, and see which condition fits best',
    soonTitle: 'Contact a health care provider promptly if you notice',
    safetySources: 'The emergency signs that name no condition are about causes this site does not cover yet. Sources: ',
  },
  department: {
    noConditions: 'No conditions in this directory currently link to {department}.',
    role: {
      first: 'Go here first',
      'after-emergency': 'Specialist after emergency care',
      alternative: 'Also an option',
      'when-severe': 'Come here if the pain is severe',
    },
    ledeOne: (total: number, items: readonly string[], _department: string) =>
      `Of the ${total} conditions on this site, this service may be involved in care for ${names(items)}. Check the condition page for where to start.`,
    ledeMany: (total: number, n: number, firsts: number, _department: string) =>
      `This service may be involved in ${n} of the ${total} conditions here${firsts ? `, including ${firsts} where it is a first contact` : ''}. Check the condition page for where to start.`,
    order: (departments: readonly string[]) => `Care route · ${departments.join(' → ')}`,
    diseasesTitle: (department: string) => `${department}: common conditions`,
    examsTitle: 'Common tests',
    emergencyTitle: 'When to get emergency care right away',
    skipClinicTitle: 'Get emergency care now for any of these signs. For possible heart attack or stroke, trouble breathing or fainting, call 911 and wait for the ambulance.',
    emergencyEmpty:
      'Get emergency care if symptoms suddenly become severe. Call 911 for life-threatening symptoms or if you cannot get to the emergency room safely.',
    alongsideTitle: 'Other services involved in care',
    emergencyLink: 'What the emergency department sees',
  },
  exam: {
    crumb: 'Tests',
    invasive: {
      label: 'Goes inside the body',
      text: 'An instrument goes inside your body, such as a scope, a catheter or a needle. Your doctor will explain beforehand how to prepare and what the risks are.',
    },
    noninvasive: {
      label: 'Nothing goes inside the body',
      text: 'No instrument goes inside your body. Drawing blood, sticking on electrodes and putting gel on the skin do not count.',
    },
    radiation: {
      label: 'Small dose of radiation',
      text: 'You get a small dose of radiation. If you are or might be pregnant, tell your doctor before the test.',
    },
    noRadiation: {
      label: 'No radiation',
      text: 'This test does not use radiation (X-rays, CT or radioactive tracers).',
    },
    coverageOne: (total: number, items: readonly string[]) =>
      `Of the ${total} common conditions on this site, only ${names(items)} lists it as a usual test. It is also used for other conditions we have not covered yet.`,
    coverageMany: (total: number, n: number, firsts: number) =>
      `${n} of the ${total} common conditions on this site often use this test${firsts ? `, and for ${firsts} of them it is usually the first one` : ''}.`,
    first: 'Usually the first test',
    others: (items: readonly string[]) => `Other usual tests: ${labels(items) || 'none'}`,
    alongsideMeta: (items: readonly string[]) => `Done with it when checking for ${names(items)}`,
    diseasesTitle: 'What it checks for',
    symptomsIntro: 'If you have these and a doctor suspects one of the conditions above, they may order this test.',
    departmentsTitle: 'Departments that order it',
    departmentsNote: 'Sorted by how many of these conditions they order it for',
    alongsideTitle: 'Tests often done with it',
  },
};
