import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { aliasName, shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/en/terms';
import { descriptionFrom, textLength as len } from './text';
import type { SeoCopy } from './types';

const DEPARTMENTS = terms.departments;
const DOCTORS: Partial<Record<DepartmentId, string>> = {
  'general-practice': 'a general practitioner',
  cardiology: 'a cardiologist',
  respiratory: 'a pulmonologist',
  gastroenterology: 'a gastroenterologist',
  neurology: 'a neurologist',
  endocrinology: 'an endocrinologist',
  nephrology: 'a nephrologist',
  hematology: 'a hematologist',
  rheumatology: 'a rheumatologist',
  'general-surgery': 'a general surgeon',
  'hepatobiliary-surgery': 'a hepatobiliary surgeon',
  'vascular-surgery': 'a vascular surgeon',
  urology: 'a urologist',
  orthopedics: 'an orthopedist',
  'spine-surgery': 'a spine surgeon',
  'pain-management': 'a pain specialist',
  rehabilitation: 'a rehabilitation physician',
  dermatology: 'a dermatologist',
  gynecology: 'a gynecologist',
  ophthalmology: 'an ophthalmologist',
  ent: 'an ENT doctor',
};

// "Chest pain" reads "chest pain" mid-sentence; "ECG" and "AFib" keep their capitals.
const lower = (text: string) =>
  /^[A-Z](?:[a-z]| )/.test(text) && !/^(?:Achilles|Apple Watch|Baker's|Bell's|FeNO)\b/.test(text)
    ? text[0]!.toLowerCase() + text.slice(1)
    : text;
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
  'fever-clinic': 'the fever clinic',
  'pain-management': 'the pain clinic',
  ent: 'ENT',
};
const departmentName = (id: DepartmentId) => DEPARTMENT_NAMES[id] ?? lower(shortName(DEPARTMENTS[id]));
const departmentList = (ids: readonly DepartmentId[]) => list(ids.slice(0, 2).map(departmentName), 'or');
const conditionName = (disease: Disease) => lower(shortName(disease.name));

/** Show progressively shorter examples so the surrounding sentence can fit. */
function examples(diseases: readonly Disease[], max: number): string[] {
  return diseases.slice(0, max).map((_, i, shown) => {
    const count = shown.length - i;
    const selected = diseases.slice(0, count).map(conditionName);
    return examplesList(selected);
  });
}

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const alias = aliasName(disease.name);
  const name = disease.id === 'bppv'
    ? 'Benign paroxysmal positional vertigo (BPPV)'
    : fits([disease.name, alias ? upper(alias) : disease.name], shortName(disease.name));
  const symptom = lower(shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name));
  const nameWords = new Set(words(name));
  const repeats = words(symptom).some((word) => nameWords.has(word) && !['a', 'an', 'the', 'in', 'of', 'on', 'and', 'or'].includes(word));
  return fits([
    ...(repeats ? [] : [`${name}: ${symptom}, which doctor and what tests`]),
    `${name}: symptoms, which doctor and what tests`,
    `${name}: which doctor and what tests`,
    `${name}: symptoms and tests`,
  ], name);
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map((s) => lower(shortName(symptoms.get(s.symptom)!.name)));
  const examNames = disease.exams.slice(0, 2).map((id) => exams.get(id)!.name);
  const urgent = disease.redFlags.length ? 'Learn which signs need emergency care.' : 'Learn when to see a doctor.';
  return describe(
    signs.map((_, i) => {
      const shown = signs.slice(0, signs.length - i);
      return `${name} can cause ${examplesList(shown)}.`;
    }),
    [`Common tests include ${examplesList(examNames.map((name) => lower(shortName(name))))}.`, `The guide explains ${lower(shortName(examNames[0]!))}.`],
    [`The guide covers care in ${departmentList(disease.departments)}.`],
    [urgent, 'Explore it in 3D.'],
    ['See where symptoms can appear on a 3D body.'],
  );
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

const VITAL_TOPICS: Partial<Record<string, { title: string; lead: string }>> = {
  'heart-rhythm': {
    title: 'Heart rhythm and atrial fibrillation: what to look for',
    lead: 'Learn what atrial fibrillation can feel like and how devices can help detect an irregular heart rhythm.',
  },
  'sleep-breathing': {
    title: 'Sleep apnea: what do the severity levels mean?',
    lead: 'Learn how sleep apnea severity is measured and which symptoms can appear during the night or during the day.',
  },
  'body-weight': {
    title: 'Body weight and BMI: ranges and what they mean',
    lead: 'Learn how BMI ranges are defined and how weight and waist measurements can help put them in context.',
  },
};

function vitalTitle(vital: Vital): string {
  return VITAL_TOPICS[vital.id]?.title ?? `${vital.name}: normal ranges`;
}

function vitalDescription(vital: Vital): string {
  const lead = VITAL_TOPICS[vital.id]?.lead
    ?? `Learn what counts as a normal ${lower(shortName(vital.name))} reading and what symptoms can come with readings outside that range.`;
  return describe(
    [lead],
    ['See where symptoms can appear on a 3D body.'],
    ['Learn what home devices can measure.'],
  );
}

function symptomHeading(symptom: Symptom): string {
  return `What causes ${lower(shortName(symptom.name))}?`;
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
  const question = `What causes ${name}?`;
  return fits([`${question} When to seek care`, question, upper(name)], symptomHeading(symptom));
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const name = SYMPTOM_PHRASES[symptom.id] ?? shortName(symptom.name);
  const alias = symptom.aliases.find((a) => !symptom.name.toLowerCase().includes(a.toLowerCase()));
  const subjects = alias ? [`${name} (sometimes described as “${alias}”)`, name] : [name];
  const causes = examples(diseases, 2);
  const leads = subjects.flatMap((subject) => causes.map((cause) => diseases.length === 1
    ? `Among the conditions covered here, ${lower(subject)} mainly points to ${cause}.`
    : `${upper(subject)} can occur with ${cause}.`));
  return describe(
    leads,
    [`Learn when to seek care in ${departmentList(departments)}.`, 'See which doctor to consult.'],
    [diseases.some((d) => d.redFlags.length) ? 'Learn which signs need emergency care.' : 'Learn when to see a doctor.'],
    ['See which tests doctors may order.', 'Explore it in 3D.'],
  );
}

function departmentHeading(id: DepartmentId): string {
  return `What does ${DEPARTMENTS[id]} treat?`;
}

function departmentTitle(id: DepartmentId): string {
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
    [id === 'emergency' ? 'Learn when to call emergency services.' : 'Learn when to go to the emergency department.', 'See when to seek care.'],
  );
}

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)}: what is it for?`;
}

function examTitle(exam: Exam): string {
  return fits([`${exam.name}: what it checks and how it is done`, `${exam.name}: what is it for?`, exam.name, examHeading(exam)], shortName(exam.name));
}

const EXAM_LEADS: Partial<Record<string, string>> = {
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
    [definition, `Learn what to expect from a test called ${lower(exam.name)} and what the results can show.`],
    examples(diseases, 2).map((conditions) => `Learn how it helps doctors evaluate ${conditions}.`),
    [`Doctors in ${departmentList(departments)} may order it.`],
    ['See what to expect during the test.'],
    ['Learn which other tests doctors may order.'],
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
