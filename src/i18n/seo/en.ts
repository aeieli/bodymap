import { orderedCareRoutes } from '../../domain/care';
import type { DepartmentId } from '../../domain/departments';
import care from '../../content/i18n/en/care.json' with { type: 'json' };
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { inSentence as lower, shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/en/terms';
import { descriptionFrom, textLength as len } from './text';
import type { SeoCopy } from './types';

const DEPARTMENTS = terms.departments;
const DOCTORS: Partial<Record<DepartmentId, string>> = {
  'general-practice': 'a primary care provider',
  cardiology: 'a cardiologist',
  respiratory: 'a pulmonologist',
  gastroenterology: 'a gastroenterologist',
  neurology: 'a neurologist',
  endocrinology: 'an endocrinologist',
  nephrology: 'a nephrologist',
  hematology: 'a hematologist',
  rheumatology: 'a rheumatologist',
  'general-surgery': 'a general surgeon',
  'vascular-surgery': 'a vascular surgeon',
  urology: 'a urologist',
  orthopedics: 'an orthopedist',
  'pain-management': 'a pain specialist',
  rehabilitation: 'a physical therapist or rehabilitation physician',
  dermatology: 'a dermatologist',
  gynecology: 'an OB-GYN',
  ophthalmology: 'an ophthalmologist',
  ent: 'an ENT doctor',
};

const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const list = (items: readonly string[], joiner = 'and') => {
  if (items.length < 2) return items[0] ?? '';
  const head = items.slice(0, -1).join(', ');
  return `${head}${items.length > 2 ? ',' : ''} ${joiner} ${items.at(-1)}`;
};
const examplesList = (items: readonly string[]) => list(items, items.some((item) => /\band\b/i.test(item)) ? 'or' : 'and');
const fits = (candidates: readonly string[], fallback: string) =>
  candidates.find((c) => len(c) <= LOCALES.en.titleMax) ?? fallback;
const words = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) => descriptionFrom('en', leads, ...details);
const firstSentence = (text: string) => text.split(/(?<!\b[A-Z]\.)(?<=[.!?])\s+/)[0]!;
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);
const DEPARTMENT_NAMES: Partial<Record<DepartmentId, string>> = {
  emergency: 'the emergency department',
  ent: 'ENT',
};
const departmentName = (id: DepartmentId) => DEPARTMENT_NAMES[id] ?? lower(shortName(DEPARTMENTS[id]));
const departmentList = (ids: readonly DepartmentId[]) => list(ids.slice(0, 2).map(departmentName), 'or');
const conditionName = (disease: Disease) => lower(shortName(disease.name));
const startsWithAmbulance = ({ careRoute }: Disease) =>
  orderedCareRoutes(careRoute).some(({ first }) => 'service' in first && first.service === 'ambulance');

/** Show progressively shorter examples so the surrounding sentence can fit. */
function examples(diseases: readonly Disease[], max: number): string[] {
  return diseases.slice(0, max).map((_, i, shown) => {
    const count = shown.length - i;
    const selected = diseases.slice(0, count).map(conditionName);
    return examplesList(selected);
  });
}

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const name = fits([disease.name], shortName(disease.name));
  const symptom = lower(shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name));
  const nameWords = new Set(words(name));
  const repeats = words(symptom).some((word) => nameWords.has(word) && !['a', 'an', 'the', 'in', 'of', 'on', 'and', 'or'].includes(word));
  return fits([
    ...(repeats ? [] : [`${name}: ${symptom} and when to get care`]),
    `${name}: symptoms and when to get care`,
    `${name}: where to get care`,
    `${name}: symptoms and tests`,
  ], name);
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return 'dark brown urine';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return 'blood in the stool';
    return lower(shortName(symptoms.get(symptom)!.name));
  });
  const examNames = disease.exams.filter((id) => id !== 'physical-exam').slice(0, 2)
    .map((id) => lower(shortName(exams.get(id)!.name)));
  const facts = disease.signs.map((sign) => sentence(firstSentence(sign))).filter((fact) => len(fact) >= 28);
  const shortFacts = facts.flatMap((fact) => fact.includes(';') ? [sentence(fact.split(';')[0]!)] : []);
  const emergency = disease.urgency === 'emergency';
  const distinctSigns = signs.filter((sign) => sign !== lower(name));
  const symptomLeads = distinctSigns.length
    ? distinctSigns.map((_, i) => `${name} can cause ${examplesList(distinctSigns.slice(0, distinctSigns.length - i))}.`)
    : [`This guide covers ${lower(name)} and how doctors evaluate it.`];
  const start = disease.care.steps[0]!;
  const timeframe = orderedCareRoutes(disease.careRoute)[0]!.timeframe;
  const action = startsWithAmbulance(disease) ? 'Call 911 right away.'
    : emergency ? 'Get emergency care right away.'
    : '';
  const contact = start.label === care.services['family-doctor'].label
    ? 'your primary care provider'
    : lower(start.label);
  const timing = timeframe ? ` ${sentence(timeframe)}` : '';
  const route = action || `Start with ${contact}.${timing}`;
  const shortRoute = action || (timeframe ? sentence(timeframe) : route);
  const leads = [
    ...symptomLeads.map((lead) => `${lead} ${route}`),
    `Learn about ${lower(name)}. ${route}`,
    ...symptomLeads.map((lead) => `${lead} ${shortRoute}`),
  ];
  const tests = examNames.map((_, i) => `Tests may include ${examplesList(examNames.slice(0, examNames.length - i))}.`);
  const details = [...facts, ...shortFacts];
  return describe(leads, ...(emergency ? [details, tests] : [tests, details]),
    ['The guide lists warning signs and when to get medical help.'],
    ['It also shows where symptoms can appear.']);
}

function painTitle(painType: PainType): string {
  return `What does ${lower(painType.name)} feel like?`;
}

const PAIN_LEADS: Partial<Record<string, string>> = {
  allodynia: 'Allodynia makes normally harmless sensations, such as a light touch, feel painful.',
  'rebound-tenderness': 'Rebound tenderness is pain that worsens when pressure on the abdomen is suddenly released.',
  'referred-pain': 'Referred pain is felt away from the part of the body where it starts.',
};

function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const name = lower(painType.name);
  const first = sentence(firstSentence(painType.definition));
  const definition = PAIN_LEADS[painType.id] ?? (/^(?:An? |Pain (?:that |deep |like |caused |felt )|Severe pain |Sudden, severe pain )/.test(first)
    ? `${painType.name} is ${lower(first)}`
    : first);
  const where = diseaseNames.length ? [`See how it can occur with ${lower(diseaseNames[0]!)}.`] : [];
  return describe(
    [definition, `See how ${name} feels and where it can occur on a 3D body.`],
    where,
    [`Explore its pattern on a 3D body.`],
    ['Compare it with other types of pain.'],
  );
}

function vitalTitle(vital: Vital): string {
  return vital.seo?.title ?? (vital.id === 'hrv' ? 'Heart rate variability and your usual range' : `${vital.name}: normal ranges`);
}

function vitalDescription(vital: Vital): string {
  const lead = vital.seo?.lead
    ?? (vital.id === 'hrv'
      ? 'Learn how to compare heart rate variability with your past readings and what your watch or ring measures.'
      : `See the usual U.S. range for ${lower(shortName(vital.name))} and what symptoms can come with highs or lows.`);
  const wellnessOnly = vital.id === 'respiratory-rate' || vital.id === 'spo2';
  const devices = [...new Set(vital.devices
    .filter((d) => d.measurement === 'direct' && !(wellnessOnly && d.name === 'Apple Watch'))
    .map((d) => lower(d.name)))].slice(0, 2);
  const tools = devices.map((_, i) => `Measurement options include ${examplesList(devices.slice(i))}.`);
  return describe([lead, `See how ${lower(vital.name)} is measured and what the results mean.`], tools,
    ['See which readings need medical attention.'],
    vital.devices.length ? [] : ['The guide names the units and explains the ranges.']);
}

function symptomHeading(symptom: Symptom): string {
  return `What causes ${SYMPTOM_PHRASES[symptom.id] ?? lower(symptom.name)}?`;
}

const SYMPTOM_PHRASES: Partial<Record<string, string>> = {
  'bladder-bowel-control': 'trouble controlling or passing urine or stool',
  'facial-droop': 'drooping on one side of the face',
  'groin-lump': 'a lump in the groin',
  'hearing-loss': 'hearing loss or a blocked ear',
  'knee-back-lump': 'a lump behind the knee',
  'nasal-congestion': 'a blocked or runny nose',
  'neck-swelling': 'neck swelling or a lump in the neck',
  'rash-blisters': 'a rash with blisters',
  'skin-band-pain': 'a painful band of skin on one side',
  'sore-throat': 'a sore throat',
  vertigo: 'a spinning sensation (vertigo)',
  'weight-loss': 'unintentional weight loss',
};

function symptomTitle(symptom: Symptom): string {
  const name = SYMPTOM_PHRASES[symptom.id] ?? lower(symptom.name);
  const question = symptomHeading(symptom);
  return fits([`${question} When to seek care`, question, upper(name)], symptomHeading(symptom));
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const name = SYMPTOM_PHRASES[symptom.id] ?? shortName(symptom.name);
  // These umbrella symptom records link different presentations to different conditions.
  if (symptom.id === 'urine-change') {
    return 'Kidney stones can cause blood in urine. Acute viral hepatitis can turn urine dark brown. Cloudy urine can occur with a urinary tract infection.';
  }
  if (symptom.id === 'gi-bleeding') {
    return 'Vomiting blood or passing black stools can signal a bleeding ulcer. Get emergency care right away. Diverticulitis can cause blood in the stool.';
  }
  if (symptom.id === 'chest-pain') {
    return 'If your chest hurts suddenly or the pain lasts, call 911. It can be a heart attack, aortic dissection or pulmonary embolism. See warning signs and tests.';
  }
  if (symptom.id === 'chest-tightness') {
    return 'Call 911 if chest tightness or pressure lasts or comes with sweating or shortness of breath. For other new chest symptoms that stop, call primary care today.';
  }
  const causes = examples(diseases, 2);
  const leads = causes.map((cause) =>
    diseases.length === 1 && lower(name) === cause
      ? `This guide to ${lower(name)} explains how it can feel and what doctors check.`
      : `${upper(name)} can occur with ${cause}.`);
  if (diseases[0]?.urgency === 'emergency') {
    const [first, second] = diseases;
    const action = symptom.id === 'slurred-speech'
      ? 'Call 911 for sudden slurred speech.'
      : second?.urgency === 'emergency'
      ? startsWithAmbulance(first) && startsWithAmbulance(second)
        ? 'Call 911 for any warning signs.'
        : 'Get emergency care right away for any warning signs.'
      : startsWithAmbulance(first)
      ? `Call 911 right away if you suspect ${conditionName(first)}.`
      : `Get emergency care right away if you suspect ${conditionName(first)}.`;
    const emergencyLeads = second?.urgency === 'emergency' && startsWithAmbulance(first) !== startsWithAmbulance(second)
      ? leads.slice(1).map((lead) => `${lead} ${startsWithAmbulance(first) ? 'Call 911 right away if you suspect it.' : action}`)
      : leads.map((lead) => `${lead} ${action}`);
    return describe(emergencyLeads,
      ['See the warning signs and what doctors check.']);
  }
  return describe(leads,
    [departments.includes('general-practice') ? 'Start with your primary care provider for nonemergency symptoms.' : 'See where to start getting care.'],
    [diseases.some((d) => d.redFlags.length) ? 'Learn which signs need emergency care.' : 'Learn when to see a doctor.'],
    ['See which tests doctors may order.']);
}

function departmentHeading(id: DepartmentId): string {
  if (care.unavailableDepartments.includes(id)) return `${DEPARTMENTS[id]} and U.S. care options`;
  return `What does ${DEPARTMENTS[id]} treat?`;
}

function departmentTitle(id: DepartmentId): string {
  if (care.unavailableDepartments.includes(id)) return departmentHeading(id);
  const heading = `What does ${DOCTORS[id] ?? `the ${lower(DEPARTMENTS[id])}`} treat?`;
  return fits([`${heading} Common symptoms and tests`, heading], departmentHeading(id));
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const name = shortName(DEPARTMENTS[id]);
  const signs = symptoms.slice(0, 2).map((s) => lower(shortName(s.name)));
  const tests = exams.slice(0, 2).map((e) => lower(shortName(e.name)));
  return describe(
    examples(diseases, 3).map((conditions) => diseases.length === 1
      ? `This ${lower(name)} guide focuses on ${conditions}.`
      : `Conditions seen in ${departmentName(id)} include ${conditions}.`),
    [`Common symptoms include ${examplesList(signs)}.`, `Read about symptoms such as ${signs[0]}.`],
    [`Common tests include ${examplesList(tests)}.`, `Read about tests such as ${tests[0]}.`],
    [id === 'emergency' ? 'Learn when to call 911.' : 'See where to start and when to get emergency care.', 'See when to seek care.'],
  );
}

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)}: what is it for?`;
}

function examTitle(exam: Exam): string {
  return fits([`${exam.name}: what it checks and how it is done`, `${exam.name}: what is it for?`, exam.name, examHeading(exam)], shortName(exam.name));
}

const EXAM_LEADS: Partial<Record<string, string>> = {
  'head-cta': 'A CT angiogram of the head and neck uses contrast dye to check blood vessels for aneurysms or narrowing.',
  'hepatitis-serology': 'Hepatitis blood tests look for viral antigens or antibodies to tell which virus is present and whether the infection is recent.',
  'office-bp': 'Your provider measures your blood pressure in the office. Readings taken at home or with an ambulatory monitor can help confirm high blood pressure.',
  'exercise-ecg': 'During an exercise stress test, an ECG records your heart activity while you pedal a bike or walk on a treadmill.',
  gastroscopy: 'In a gastroscopy, doctors use a flexible tube with a camera to examine your esophagus, stomach, and duodenum.',
  'lumbar-puncture': 'In a lumbar puncture, a thin needle collects fluid from your lower back so it can be checked for blood or infection.',
  'positional-test': 'In the Dix-Hallpike test, a doctor checks for vertigo and eye movements after helping you lie back with your head turned.',
  'slit-lamp': 'During a slit-lamp exam, a bright light and a microscope help the doctor look at the front of your eye.',
};

function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const plain = sentence(firstSentence(exam.plain));
  const definition = EXAM_LEADS[exam.id] ?? plain
    .replace(/^A blood test for /, 'This test checks your blood for ')
    .replace(/^A blood test that shows /, 'This blood test shows ')
    .replace(/^A scan that uses /, 'This scan uses ')
    .replace(/^(An ultrasound scan|An MRI scan|An X-ray|A (?:CT|magnetic) scan|A single X-ray picture) (?=of|for|that|done|after)/, (_, method: string) => `This exam uses ${lower(method)} `);
  return describe(
    [definition, `See how doctors carry out a test called ${lower(exam.name)}.`],
    examples(diseases.filter((d) => !definition.toLowerCase().includes(conditionName(d))), 2)
      .map((conditions) => `Doctors use it to evaluate ${conditions}.`),
    [`Doctors in ${departmentList(departments)} may order it.`],
    [exam.radiation ? 'The test uses ionizing radiation.' : 'The test does not use ionizing radiation.'],
  );
}

export const en: SeoCopy = {
  diseaseTitle,
  diseaseDescription,
  painTitle,
  painDescription,
  vitalTitle,
  vitalDescription,
  symptomHeading,
  symptomTitle,
  symptomDescription,
  departmentHeading,
  departmentTitle,
  departmentDescription,
  examHeading,
  examTitle,
  examDescription,
};
