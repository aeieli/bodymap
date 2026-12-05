import careProfile from '../../content/i18n/es/care.json' with { type: 'json' };
import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/es/terms';
import { descriptionFrom, textLength } from './text';
import type { SeoCopy } from './types';

const list = new Intl.ListFormat('es', { type: 'conjunction' });
const alternatives = new Intl.ListFormat('es', { type: 'disjunction' });
const lower = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll}|\s)/u, (initial) => initial.toLowerCase());
const name = (item: { name: string }) => lower(shortName(item.name));
const firstSentence = (text: string) => text.split(/(?<!\b[A-Z]\.)(?<=[.!?])\s+/)[0]!;
const sentence = (text: string) => /[.!?]$/.test(text) ? text : `${text}.`;
const title = (...choices: readonly string[]) =>
  choices.find((choice) => textLength(choice) <= LOCALES.es.titleMax) ?? choices.at(-1)!;
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) =>
  descriptionFrom('es', leads, ...details);

function examples(items: readonly string[], max: number, formatter = list): string[] {
  const selected = items.slice(0, max);
  return selected.map((_, i) => formatter.format(selected.slice(0, selected.length - i)));
}

const doctors: Partial<Record<DepartmentId, string>> = {
  'general-practice': 'un médico de familia',
  cardiology: 'un cardiólogo',
  respiratory: 'un neumólogo',
  gastroenterology: 'un especialista en Aparato Digestivo',
  neurology: 'un neurólogo',
  endocrinology: 'un endocrinólogo',
  nephrology: 'un nefrólogo',
  hematology: 'un hematólogo',
  rheumatology: 'un reumatólogo',
  'general-surgery': 'un cirujano general',
  'hepatobiliary-surgery': 'un cirujano hepatobiliar',
  'vascular-surgery': 'un cirujano vascular',
  urology: 'un urólogo',
  orthopedics: 'un traumatólogo',
  'spine-surgery': 'un cirujano de columna',
  'pain-management': 'un especialista en dolor',
  rehabilitation: 'un médico rehabilitador',
  dermatology: 'un dermatólogo',
  gynecology: 'un ginecólogo',
  ophthalmology: 'un oftalmólogo',
  ent: 'un otorrinolaringólogo',
};
const department = (id: DepartmentId) => shortName(terms.departments[id]);
const departmentList = (ids: readonly DepartmentId[]) => alternatives.format(ids.slice(0, 2).map(department));
const unavailableDepartments: readonly string[] = careProfile.unavailableDepartments;

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const full = disease.name;
  const brief = shortName(full);
  const sign = name(symptoms.get(disease.symptoms[0]!.symptom)!);
  const words = (text: string): string[] => text.toLowerCase().match(/\p{L}{4,}/gu) ?? [];
  const repeated = words(sign).some((word) => words(brief).includes(word));
  return title(
    `${full}: síntomas, pruebas y a qué médico acudir`,
    `${full}: síntomas y pruebas`,
    ...(repeated ? [] : [`${brief}: ${sign}, consulta y pruebas`]),
    `${brief}: síntomas y pruebas`,
    full,
    brief,
  );
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const brief = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return 'orina de color marrón oscuro';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return 'sangre en las heces';
    return name(symptoms.get(symptom)!);
  }).filter((sign) => sign !== lower(brief));
  const tests = disease.exams.filter((id) => id !== 'physical-exam').map((id) => name(exams.get(id)!));
  const facts = disease.signs.map((sign) => sentence(firstSentence(sign)));
  const emergency = disease.urgency === 'emergency';
  const action = emergency
    ? sentence(disease.care.timeframe)
    : disease.urgency === 'soon'
      ? 'Pida atención hoy en su centro de salud.'
      : `Primer contacto: ${lower(disease.care.steps[0]!.label)}.`;
  const leads = [
    ...examples(signs, 3).map((signs) => `${brief}: síntomas como ${signs}.`),
    `${brief}. Conozca los síntomas y cómo se investiga la causa.`,
    `${brief}.`,
  ].map((lead) => `${lead} ${action}`);
  const checks = examples(tests, 2).map((tests) => `Pueden pedir pruebas como ${tests}.`);
  return describe(leads, ...(emergency ? [facts, checks] : [checks, facts]), [
    'Revise también las señales de alarma.',
    'Conozca cuándo buscar atención médica.',
    'Mire dónde aparecen los síntomas.',
    'Consulte las señales de alarma y cuándo es necesario buscar atención médica.',
  ], ['Mire en qué zonas del cuerpo aparecen los síntomas.']);
}

const painLeads: Partial<Record<string, string>> = {
  allodynia: 'Con la alodinia, sensaciones que suelen ser inofensivas, como un roce, se vuelven dolorosas.',
  'rebound-tenderness': 'El dolor de rebote empeora al dejar de presionar el abdomen de golpe.',
  'referred-pain': 'El dolor referido se siente lejos de la zona del cuerpo donde se origina.',
};

function painTitle(pain: PainType): string {
  const term = lower(pain.name);
  const article = term.startsWith('dolor ') ? 'el' : 'la';
  return title(`¿Cómo se siente ${article} ${term}?`, `${pain.name}: cómo se siente`, pain.name);
}

function painDescription(pain: PainType, diseases: readonly string[]): string {
  return describe([
    painLeads[pain.id] ?? sentence(firstSentence(pain.definition)),
    `${pain.name}. Descubra qué se siente y en qué parte del cuerpo puede aparecer este tipo de dolor.`,
  ], diseases.length ? [`Puede aparecer con problemas como ${lower(diseases[0]!)}.`] : [], [
    'Mire cómo se manifiesta en un cuerpo en 3D.',
    'Explórelo en un cuerpo en 3D.',
  ], ['Compárelo con otros tipos de dolor.']);
}

function vitalTitle(vital: Vital): string {
  return vital.seo?.title ?? title(`${vital.name}: valores normales`, `${shortName(vital.name)}: valores normales`);
}

function vitalDescription(vital: Vital): string {
  const lead = vital.seo?.lead ?? `${shortName(vital.name)}: valores normales y síntomas que pueden aparecer si la lectura es alta o baja.`;
  const devices = [...new Set(vital.devices.filter((device) => device.measurement === 'direct').map((device) => device.name))];
  return describe([lead, `${shortName(vital.name)}: descubra cómo se mide, qué significan los resultados y qué valores requieren atención médica.`],
    examples(devices, 2, alternatives).map((devices) => `Opciones para medir: ${devices}.`),
    ['Mire qué resultados requieren atención médica.', 'Aprenda cuándo consultar.']);
}

const symptomPhrases: Partial<Record<string, string>> = {
  'bladder-bowel-control': 'no poder retener o expulsar la orina o las heces',
  'facial-droop': 'la caída de un lado de la cara',
  'groin-lump': 'un bulto en la ingle',
  'hearing-loss': 'la pérdida de audición o la sensación de oído tapado',
  'knee-back-lump': 'un bulto detrás de la rodilla',
  'nasal-congestion': 'la nariz tapada o el moqueo',
  'neck-swelling': 'la hinchazón o un bulto en el cuello',
  'rash-blisters': 'un sarpullido con ampollas',
  'skin-band-pain': 'una franja de piel dolorosa de un solo lado',
  'sore-throat': 'el dolor de garganta',
  vertigo: 'la sensación de que todo da vueltas (vértigo)',
  'weight-loss': 'la pérdida de peso sin proponérselo',
};

function symptomHeading(symptom: Symptom): string {
  const phrase = symptomPhrases[symptom.id];
  return phrase ? `¿A qué se debe ${phrase}?` : `${shortName(symptom.name)}: posibles causas`;
}

function symptomTitle(symptom: Symptom): string {
  return title(`${shortName(symptom.name)}: causas y cuándo consultar`,
    symptomHeading(symptom), `${shortName(symptom.name)}: causas`, shortName(symptom.name));
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  if (symptom.id === 'urine-change') {
    return 'Los cálculos renales pueden causar sangre en la orina. La hepatitis viral aguda puede volverla marrón oscuro. Con una infección urinaria puede verse turbia.';
  }
  if (symptom.id === 'gi-bleeding') {
    return 'Vomitar sangre o tener heces negras puede indicar una úlcera que sangra. Vaya a urgencias de inmediato. La diverticulitis puede causar sangre en las heces.';
  }
  if (symptom.id === 'chest-pain') {
    return 'Dolor de pecho repentino, persistente u opresión nueva: llame al 112 aunque vaya y venga. Puede ser un infarto, una disección aórtica o una embolia pulmonar.';
  }
  const brief = shortName(symptom.name);
  const conditions = diseases.map(name).filter((condition) => condition !== lower(brief));
  const leads = [...examples(conditions, 2, alternatives).map((conditions) => `${brief}: puede ser un síntoma de ${conditions}.`),
    `${brief}: qué puede sentir y qué revisa el médico para averiguar la causa.`];
  if (diseases[0]?.urgency === 'emergency') {
    const action = symptom.id === 'slurred-speech'
      ? ' Si de repente le cuesta articular las palabras, llame al 112.'
      : diseases[1]?.urgency === 'emergency'
        ? ' Ante cualquier señal de alarma, vaya a urgencias de inmediato.'
        : ` Ante sospecha de ${name(diseases[0])}, vaya a urgencias de inmediato.`;
    return describe([...leads, `${brief}: causas.`].map((lead) => lead + action),
      ['Revise las señales de alarma y las pruebas habituales.', 'Consulte las señales de alarma.', 'Conozca las señales.'],
      ['Consulte qué pruebas suelen pedir.']);
  }
  const care = departmentList(departments.filter((id) => id !== 'emergency'));
  return describe(leads, [
    ...(care ? [`En su centro de salud valorarán si necesita derivación.`] : []),
    'Descubra a qué médico acudir.',
  ], [diseases.some((disease) => disease.redFlags.length)
    ? 'Identifique las señales que requieren ir a urgencias.'
    : 'Conozca cuándo conviene acudir al médico.'], ['Consulte qué pruebas suelen pedir.']);
}

function departmentHeading(id: DepartmentId): string {
  if (unavailableDepartments.includes(id)) return `${department(id)}: ${lower(careProfile.labels.unavailable)}`;
  return `¿Qué se atiende en ${department(id)}?`;
}

function departmentTitle(id: DepartmentId): string {
  if (unavailableDepartments.includes(id)) return departmentHeading(id);
  const heading = doctors[id] ? `¿Qué trata ${doctors[id]}?` : departmentHeading(id);
  return title(`${heading} Síntomas y pruebas`, heading, `${department(id)}: qué atiende`);
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const area = department(id);
  const signs = examples(symptoms.map(name), 2);
  const tests = examples(exams.map(name), 2);
  return describe([
    ...examples(diseases.map(name), 3).map((conditions) => `En ${area} se atienden casos de ${conditions}.`),
    `${area}: descubra qué problemas se atienden, qué síntomas puede notar y qué pruebas suelen pedir en consulta.`,
  ], signs.map((signs) => `Algunos síntomas son ${signs}.`),
  tests.map((tests) => `Entre las pruebas habituales están ${tests}.`),
  [id === 'emergency' ? 'Conozca cuándo llamar al 112.' : 'Conozca cuándo acudir a urgencias.', 'Averigüe cuándo consultar.']);
}

const examLeads: Partial<Record<string, string>> = {
  'head-cta': 'La angiotomografía de cabeza y cuello usa un medio de contraste para buscar aneurismas o estrechamientos en los vasos sanguíneos.',
  'hepatitis-serology': 'Los análisis de hepatitis buscan antígenos o anticuerpos en la sangre para saber qué virus causó la infección y si es reciente.',
  'office-bp': 'La tensión arterial se mide en consulta y puede confirmarse con un promedio de tomas en casa o con un monitor ambulatorio.',
  'exercise-ecg': 'En la prueba de esfuerzo, un electrocardiograma registra la actividad del corazón mientras pedalea o camina en una cinta.',
  gastroscopy: 'En una gastroscopia, un tubo flexible con una cámara permite examinar el esófago, el estómago y el duodeno.',
  'lumbar-puncture': 'En una punción lumbar se extrae líquido de la parte baja de la espalda con una aguja fina para buscar sangre o una infección.',
  'positional-test': 'En la maniobra de Dix-Hallpike, el médico lo recuesta con la cabeza girada para ver si aparecen vértigo y movimientos de los ojos.',
  'slit-lamp': 'En el examen con lámpara de hendidura, el médico usa una luz brillante y un microscopio para observar la parte delantera del ojo.',
};

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)}: ¿para qué sirve?`;
}

function examTitle(exam: Exam): string {
  return title(`${exam.name}: para qué sirve y cómo se hace`, `${exam.name}: ¿para qué sirve?`, examHeading(exam), exam.name, shortName(exam.name));
}

function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const definition = examLeads[exam.id] ?? sentence(firstSentence(exam.plain));
  return describe([
    definition,
    `${shortName(exam.name)}: cómo se realiza la prueba, qué problemas ayuda a detectar y en qué casos suelen pedirla.`,
  ], examples(diseases.map(name).filter((condition) => !definition.toLowerCase().includes(condition)), 2, alternatives)
    .map((conditions) => `Se usa para evaluar casos de ${conditions}.`),
  departments.length ? [`Se puede indicar desde ${departmentList(departments)}.`] : [],
  [exam.radiation ? 'La prueba usa radiación ionizante.' : 'La prueba no usa radiación ionizante.']);
}

export const es: SeoCopy = {
  diseaseTitle, diseaseDescription, painTitle, painDescription, vitalTitle, vitalDescription,
  symptomHeading, symptomTitle, symptomDescription, departmentHeading, departmentTitle, departmentDescription,
  examHeading, examTitle, examDescription,
};
