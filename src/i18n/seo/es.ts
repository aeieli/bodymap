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
  'general-practice': 'un médico general',
  cardiology: 'un cardiólogo',
  respiratory: 'un neumólogo',
  gastroenterology: 'un gastroenterólogo',
  neurology: 'un neurólogo',
  endocrinology: 'un endocrinólogo',
  nephrology: 'un nefrólogo',
  hematology: 'un hematólogo',
  rheumatology: 'un reumatólogo',
  'general-surgery': 'un cirujano general',
  'hepatobiliary-surgery': 'un cirujano hepatobiliar',
  'vascular-surgery': 'un cirujano vascular',
  urology: 'un urólogo',
  orthopedics: 'un traumatólogo u ortopedista',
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
  const action = ' Busca atención de urgencia de inmediato.';
  const leads = [
    ...examples(signs, 3).map((signs) => `${brief}: síntomas como ${signs}.`),
    `${brief}. Conoce los síntomas y cómo se investiga la causa.`,
  ].map((lead) => emergency ? lead + action : lead);
  const checks = examples(tests, 2).map((tests) => `Pueden pedir pruebas como ${tests}.`);
  return describe(leads, ...(emergency ? [facts, checks] : [checks, facts, [
    ...(disease.departments.some((id) => id !== 'emergency')
      ? [`Consulta en ${departmentList(disease.departments.filter((id) => id !== 'emergency'))}.`]
      : []),
  ]]), [
    'Revisa también las señales de alarma.',
    'Conoce cuándo buscar atención médica.',
    'Mira dónde aparecen los síntomas.',
    'Consulta las señales de alarma y cuándo es necesario buscar atención médica.',
  ], ['Mira en qué zonas del cuerpo aparecen los síntomas.']);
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
    `${pain.name}. Descubre qué se siente y en qué parte del cuerpo puede aparecer este tipo de dolor.`,
  ], diseases.length ? [`Puede aparecer con problemas como ${lower(diseases[0]!)}.`] : [], [
    'Mira cómo se manifiesta en un cuerpo en 3D.',
    'Explóralo en un cuerpo en 3D.',
  ], ['Compáralo con otros tipos de dolor.']);
}

const vitalTopics: Partial<Record<string, { title: string; lead: string }>> = {
  'blood-pressure': {
    title: 'Presión arterial: valores normales, altos y bajos',
    lead: 'Consulta qué valores de presión arterial se consideran normales, altos o bajos.',
  },
  'heart-rhythm': {
    title: 'Ritmo cardíaco irregular y fibrilación auricular',
    lead: 'Descubre cómo se siente la fibrilación auricular y qué dispositivos ayudan a detectar un ritmo irregular.',
  },
  'sleep-breathing': {
    title: 'Apnea del sueño: ¿qué significan los grados de gravedad?',
    lead: 'Descubre cómo se mide la gravedad de la apnea del sueño y qué síntomas pueden aparecer de noche o durante el día.',
  },
  'body-weight': {
    title: 'Peso corporal e IMC: valores y qué significan',
    lead: 'Descubre cómo se definen los rangos de IMC y qué aportan las medidas de peso y cintura.',
  },
};

function vitalTitle(vital: Vital): string {
  return vitalTopics[vital.id]?.title ?? title(`${vital.name}: valores normales`, `${shortName(vital.name)}: valores normales`);
}

function vitalDescription(vital: Vital): string {
  const lead = vitalTopics[vital.id]?.lead ?? `${shortName(vital.name)}: valores normales y síntomas que pueden aparecer si la lectura es alta o baja.`;
  const devices = [...new Set(vital.devices.filter((device) => device.measuresDirectly).map((device) => device.name))];
  return describe([lead, `${shortName(vital.name)}: descubre cómo se mide, qué significan los resultados y qué valores requieren atención médica.`],
    examples(devices, 2, alternatives).map((devices) => `Opciones para medir: ${devices}.`),
    ['Mira qué resultados requieren atención médica.', 'Aprende cuándo consultar.']);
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
    return 'Vomitar sangre o tener heces negras puede indicar una úlcera que sangra. Ve a urgencias de inmediato. La diverticulitis puede causar sangre en las heces.';
  }
  if (symptom.id === 'chest-pain') {
    return 'Si te duele el pecho de repente o el dolor no cede, ve a urgencias de inmediato. Puede indicar un infarto, una disección aórtica o una embolia pulmonar.';
  }
  const brief = shortName(symptom.name);
  const conditions = diseases.map(name).filter((condition) => condition !== lower(brief));
  const leads = [...examples(conditions, 2, alternatives).map((conditions) => `${brief}: puede ser un síntoma de ${conditions}.`),
    `${brief}: qué puedes sentir y qué revisa el médico para averiguar la causa.`];
  if (diseases[0]?.urgency === 'emergency') {
    const action = symptom.id === 'slurred-speech'
      ? ' Si de repente te cuesta articular las palabras, ve a urgencias de inmediato.'
      : diseases[1]?.urgency === 'emergency'
        ? ' Ante cualquier señal de alarma, ve a urgencias de inmediato.'
        : ` Ante sospecha de ${name(diseases[0])}, ve a urgencias de inmediato.`;
    return describe([...leads, `${brief}: causas.`].map((lead) => lead + action),
      ['Revisa las señales de alarma y las pruebas habituales.', 'Consulta las señales de alarma.', 'Conoce las señales.'],
      ['Consulta qué pruebas suelen pedir.']);
  }
  const care = departmentList(departments.filter((id) => id !== 'emergency'));
  return describe(leads, [
    ...(care ? [`Averigua cuándo consultar en ${care}.`] : []),
    'Descubre a qué médico acudir.',
  ], [diseases.some((disease) => disease.redFlags.length)
    ? 'Identifica las señales que requieren ir a urgencias.'
    : 'Conoce cuándo conviene acudir al médico.'], ['Consulta qué pruebas suelen pedir.']);
}

function departmentHeading(id: DepartmentId): string {
  return `¿Qué se atiende en ${department(id)}?`;
}

function departmentTitle(id: DepartmentId): string {
  const heading = doctors[id] ? `¿Qué trata ${doctors[id]}?` : departmentHeading(id);
  return title(`${heading} Síntomas y pruebas`, heading, `${department(id)}: qué atiende`);
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const area = department(id);
  const signs = examples(symptoms.map(name), 2);
  const tests = examples(exams.map(name), 2);
  return describe([
    ...examples(diseases.map(name), 3).map((conditions) => `En ${area} se atienden casos de ${conditions}.`),
    `${area}: descubre qué problemas se atienden, qué síntomas puedes notar y qué pruebas suelen pedir en consulta.`,
  ], signs.map((signs) => `Algunos síntomas son ${signs}.`),
  tests.map((tests) => `Entre las pruebas habituales están ${tests}.`),
  [id === 'emergency' ? 'Conoce cuándo llamar a emergencias.' : 'Conoce cuándo acudir a urgencias.', 'Averigua cuándo consultar.']);
}

const examLeads: Partial<Record<string, string>> = {
  'head-cta': 'La angiotomografía de cabeza y cuello usa un medio de contraste para buscar aneurismas o estrechamientos en los vasos sanguíneos.',
  'hepatitis-serology': 'Los análisis de hepatitis buscan antígenos o anticuerpos en la sangre para saber qué virus causó la infección y si es reciente.',
  'office-bp': 'La presión arterial se mide en consulta y en casa durante varios días. El promedio ayuda a saber si tienes la presión alta.',
  'exercise-ecg': 'En la prueba de esfuerzo, un electrocardiograma registra la actividad del corazón mientras pedaleas o caminas en una cinta.',
  gastroscopy: 'En una gastroscopia, un tubo flexible con una cámara permite examinar el esófago, el estómago y el duodeno.',
  'lumbar-puncture': 'En una punción lumbar se extrae líquido de la parte baja de la espalda con una aguja fina para buscar sangre o una infección.',
  'positional-test': 'En la maniobra de Dix-Hallpike, el médico te recuesta con la cabeza girada para ver si aparecen vértigo y movimientos de los ojos.',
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
  departments.length ? [`Pueden pedirla en ${departmentList(departments)}.`] : [],
  [exam.radiation ? 'La prueba usa radiación ionizante.' : 'La prueba no usa radiación ionizante.']);
}

export const es: SeoCopy = {
  diseaseTitle, diseaseDescription, painTitle, painDescription, vitalTitle, vitalDescription,
  symptomHeading, symptomTitle, symptomDescription, departmentHeading, departmentTitle, departmentDescription,
  examHeading, examTitle, examDescription,
};
