import { orderedCareRoutes } from '../../domain/care';
import careProfile from '../../content/i18n/de/care.json' with { type: 'json' };
import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/de/terms';
import { descriptionFrom, textLength } from './text';
import type { SeoCopy } from './types';

const and = new Intl.ListFormat('de');
const or = new Intl.ListFormat('de', { type: 'disjunction' });
const departments = terms.departments;
const nameOf = (item: { name: string }) => shortName(item.name);
const firstSentence = (text: string) => text.split(/(?<!\b(?:z\. B|d\. h|bzw|ca|u\. a|H))(?<=[.!?])\s+/)[0]!;
const sentence = (text: string) => /[.!?]$/.test(text) ? text : `${text}.`;
const title = (...candidates: string[]) =>
  candidates.find((candidate) => textLength(candidate) <= LOCALES.de.titleMax) ?? candidates.at(-1)!;
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) => descriptionFrom('de', leads, ...details);
const fewer = (items: readonly string[], formatter = and) =>
  items.map((_, i) => formatter.format(items.slice(0, items.length - i)));

const DISEASE_NAMES: Partial<Record<string, string>> = {
  angina: 'Angina pectoris',
  'gallstones-cholecystitis': 'Gallensteine und Gallenblasenentzündung',
  'low-back-strain': 'Rückenzerrung und unspezifische Kreuzschmerzen',
  'greater-trochanteric-pain': 'Schmerzen an der Hüftaußenseite',
};

const diseaseName = (disease: Disease) => DISEASE_NAMES[disease.id] ?? nameOf(disease);

function emergencyAction(disease: Disease): string {
  const { first } = orderedCareRoutes(disease.careRoute)[0]!;
  if ('service' in first) {
    if (first.service === 'ambulance') return 'Bei Notfallzeichen sofort 112 wählen.';
    if (first.service === 'eye-emergency') return 'Sofort in die Augenklinik. Wenn Sie nicht sicher hinkommen, 112 wählen.';
    if (first.service === 'urology-emergency') return 'Sofort in die Notaufnahme mit Urologie. Bei sehr starken Schmerzen oder Kreislaufproblemen 112 wählen.';
  }
  return 'Sofort in die Notaufnahme. Bei sehr starken Beschwerden oder unsicherem Transport 112 wählen.';
}

const summary = 'Hier finden Sie typische Anzeichen und Informationen zur ärztlichen Abklärung.';
const symptomInSentence = (name: string) =>
  name.replace(/^(Gelbe|Geschwollene|Häufiges|Juckende|Plötzliche|Rote[rs]?|Seitliche|Schlechter|Starkes|Trüber|Ungewollter|Verstopfte|Verschwommenes|Pfeifende|Schwache|Verwaschene)\b/, (word) => word.toLowerCase());

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const name = disease.id === 'copd' ? 'COPD' : disease.id === 'gerd' ? 'Refluxkrankheit' : diseaseName(disease);
  const sign = nameOf(symptoms.get(disease.symptoms[0]!.symptom)!);
  return title(
    `${name}: Symptome, Anlaufstellen und Untersuchungen`,
    `${name}: Anlaufstellen und Untersuchungen`,
    `${name}: Symptome und Untersuchungen`,
    ...(!name.toLowerCase().includes(sign.toLowerCase()) ? [`${name}: ${sign}`] : []),
    `${name}: Symptome`,
    name,
  );
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = diseaseName(disease);
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return 'dunkelbrauner Urin';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return 'Blut im Stuhl';
    if (disease.id === 'carpal-tunnel-syndrome' && symptom === 'numbness') return 'Taubheit oder Kribbeln in den Fingern';
    if (disease.id === 'carpal-tunnel-syndrome' && symptom === 'weakness') return 'ein schwacher Daumen';
    return nameOf(symptoms.get(symptom)!);
  }).filter((sign) => sign !== name).map(symptomInSentence);
  const tests = disease.exams.filter((id) => id !== 'physical-exam').slice(0, 2).map((id) => nameOf(exams.get(id)!));
  const facts = disease.signs.map((sign) => sentence(firstSentence(sign))).filter((fact) => textLength(fact) >= 28);
  const action = disease.urgency === 'emergency' ? emergencyAction(disease) : undefined;
  const leads = fewer(signs, or).map((sign) => `${name}: Mögliche Symptome sind ${sign}.`);
  const diagnostic = fewer(tests).map((test) => `Zur Abklärung: ${test}.`);
  const care = disease.departments.filter((id) => id !== 'emergency').slice(0, 2).map((id) => nameOfDepartment(id));
  return describe(
    [...leads, `${name}: Welche Symptome sind typisch?`, name].map((lead) => action ? `${sentence(lead)} ${action}` : lead),
    ...(action ? [facts, diagnostic] : [diagnostic, facts, care.length ? [`Mögliche Anlaufstellen: ${or.format(care)}.`] : []]),
    [summary, 'Hier stehen auch die Warnzeichen.', 'Achten Sie auf Warnzeichen.'],
    ['Sehen Sie, wo am Körper die Beschwerden auftreten.', 'Hier finden Sie Anzeichen am Körper.'],
  );
}

const PAIN_LEADS: Partial<Record<string, string>> = {
  allodynia: 'Bei Allodynie tut ein Reiz weh, der sonst keinen Schmerz auslöst, etwa eine leichte Berührung.',
  'rebound-tenderness': 'Beim Loslassschmerz nehmen die Schmerzen zu, wenn der Druck auf den Bauch plötzlich nachlässt.',
  'referred-pain': 'Übertragener Schmerz ist an einer anderen Körperstelle zu spüren als dort, wo er entsteht.',
  'percussion-tenderness': 'Klopfschmerz ist ein tiefer Schmerz, den leichtes Klopfen bei der Untersuchung auslöst.',
  'migratory-shifting-pain': 'Der Schmerz zieht nach ein paar Stunden an eine andere Stelle und bleibt dort.',
};

function painTitle(pain: PainType): string {
  const name = nameOf(pain);
  return title(`${name}: Wie fühlt sich das an?`, `${name}: So fühlt es sich an`, name);
}

function painDescription(pain: PainType, diseaseNames: readonly string[]): string {
  const name = nameOf(pain);
  return describe(
    [PAIN_LEADS[pain.id] ?? sentence(firstSentence(pain.definition)), `${name}: So können sich die Schmerzen anfühlen.`],
    diseaseNames.length ? [`Ein Beispiel dafür: ${diseaseNames[0]}.`] : [],
    ['Sehen Sie am 3D-Körper, wo und wie der Schmerz auftritt.', 'Sehen Sie das Schmerzmuster am 3D-Körper.'],
    ['Vergleichen Sie ihn mit anderen Schmerzarten.', 'Mit Beispielen und Schmerzvergleich.'],
  );
}

function vitalTitle(vital: Vital): string {
  return vital.seo?.title ?? `${nameOf(vital)}: Welche Werte sind normal?`;
}

function vitalDescription(vital: Vital): string {
  const devices = [...new Set(vital.devices.filter((device) => device.measurement === 'direct').map((device) => device.name))].slice(0, 2);
  const tools = fewer(devices, or).map((device) => `Messmöglichkeiten: ${device}.`);
  return describe(
    [vital.seo?.lead ?? `${nameOf(vital)}: Welche Werte sind normal und wie können sich Abweichungen anfühlen?`],
    tools,
    ['Hier steht, welche Messwerte Sie ärztlich abklären lassen sollten.', 'Erfahren Sie, wann ärztlicher Rat nötig ist.'],
    ['Mit Tipps zum Messen und zur Einordnung.'],
  );
}

const SYMPTOM_PHRASES: Partial<Record<string, string>> = {
  'bladder-bowel-control': 'Probleme mit Blase oder Stuhlgang',
  'facial-droop': 'Hängende Gesichtshälfte',
  'groin-lump': 'Knoten in der Leiste',
  'hearing-loss': 'Schlechtes Hören oder verstopftes Ohr',
  'knee-back-lump': 'Knoten in der Kniekehle',
  'nasal-congestion': 'Verstopfte oder laufende Nase',
  'neck-swelling': 'Schwellung oder Knoten am Hals',
  'rash-blisters': 'Hautausschlag mit Bläschen',
  'skin-band-pain': 'Schmerzender Hautstreifen auf einer Seite',
  'sore-throat': 'Halsschmerzen',
  vertigo: 'Drehschwindel',
  'weight-loss': 'Ungewollter Gewichtsverlust',
};

const symptomName = (symptom: Symptom) => SYMPTOM_PHRASES[symptom.id] ?? nameOf(symptom);

function symptomHeading(symptom: Symptom): string {
  return `${symptomName(symptom)}: Was kann dahinterstecken?`;
}

function symptomTitle(symptom: Symptom): string {
  const name = symptomName(symptom);
  return title(`${name}: Ursachen und wann Hilfe nötig ist`, symptomHeading(symptom), `${name}: Ursachen`, name);
}

const SYMPTOM_DESCRIPTIONS: Partial<Record<string, string>> = {
  'urine-change': 'Nierensteine können Blut im Urin verursachen. Bei akuter Virushepatitis kann Urin dunkelbraun werden, bei einem Harnwegsinfekt trüb.',
  'gi-bleeding': 'Blut erbrechen oder schwarzer Stuhl: Ein Geschwür kann bluten. Holen Sie sofort Notfallhilfe. Bei Divertikulitis kann Blut im Stuhl auftreten.',
  'chest-pain': 'Plötzliche oder anhaltende Brustschmerzen? Wählen Sie sofort 112. Ursachen können Herzinfarkt, Aortendissektion oder Lungenembolie sein.',
};

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departmentIds: readonly DepartmentId[]): string {
  const name = symptomName(symptom);
  const custom = SYMPTOM_DESCRIPTIONS[symptom.id];
  if (custom) return custom;
  const names = diseases.slice(0, 2).map(diseaseName);
  const leads = diseases.length === 1 && name === names[0]
    ? [`${name}: So können sich die Beschwerden anfühlen und so werden sie untersucht.`]
    : [...fewer(names, or).map((cause, i) => `${name} – mögliche Ursache${names.length - i > 1 ? 'n' : ''}: ${cause}.`),
      `${name}: Was können die Beschwerden bedeuten?`];
  if (diseases[0]?.urgency === 'emergency') {
    const action = symptom.id === 'slurred-speech'
      ? 'Wählen Sie bei plötzlich verwaschener Sprache sofort 112.'
      : diseases[1]?.urgency === 'emergency'
        ? `Bei Notfallzeichen sofort ${careProfile.emergencyNumber} wählen.`
        : `Holen Sie bei Verdacht auf ${names[0]} sofort Notfallhilfe.`;
    return describe(leads.map((lead) => `${lead} ${action}`),
      ['Hier stehen die Warnzeichen und üblichen Untersuchungen.', 'Hier stehen die Warnzeichen.']);
  }
  const care = departmentIds.filter((id) => id !== 'emergency').slice(0, 2).map(nameOfDepartment);
  return describe(leads,
    [...(care.length ? [`Mögliche Anlaufstellen: ${or.format(care)}.`] : []), 'Erfahren Sie, welche Fachrichtung zuständig ist.'],
    [diseases.some((disease) => disease.redFlags.length) ? 'Hier stehen die Warnzeichen für einen Notfall.' : 'Hier steht, wann Sie zum Arzt sollten.'],
    ['Sehen Sie, welche Untersuchungen üblich sind.']);
}

const nameOfDepartment = (id: DepartmentId) => shortName(departments[id]);
const SPECIALISTS: Partial<Record<DepartmentId, string>> = {
  'general-practice': 'Hausarzt',
  cardiology: 'Kardiologen',
  respiratory: 'Lungenarzt',
  gastroenterology: 'Gastroenterologen',
  neurology: 'Neurologen',
  endocrinology: 'Endokrinologen',
  nephrology: 'Nephrologen',
  hematology: 'Hämatologen',
  rheumatology: 'Rheumatologen',
  urology: 'Urologen',
  orthopedics: 'Orthopäden',
  dermatology: 'Hautarzt',
  gynecology: 'Frauenarzt',
  ophthalmology: 'Augenarzt',
  ent: 'HNO-Arzt',
};

function departmentHeading(id: DepartmentId): string {
  const name = nameOfDepartment(id);
  const unavailable: readonly string[] = careProfile.unavailableDepartments;
  return unavailable.includes(id) ? `${name} in Deutschland` : `${name}: Was wird dort behandelt?`;
}

function departmentTitle(id: DepartmentId): string {
  const specialist = SPECIALISTS[id];
  return title(specialist ? `Wann zum ${specialist}?` : departmentHeading(id), departmentHeading(id), nameOfDepartment(id));
}

const DEPARTMENT_ACCESS: Partial<Record<DepartmentId, string>> = {
  'fever-clinic': 'Bei Fieber wenden Sie sich in Deutschland in der Regel zuerst an die Hausarztpraxis. Außerhalb der Sprechzeiten hilft bei dringenden Beschwerden die 116117.',
  'hepatobiliary-surgery': 'Die Leber- und Gallenchirurgie ist in Deutschland ein Krankenhausbereich. Bei planbaren Beschwerden hilft zuerst die Hausarztpraxis.',
  'spine-surgery': 'Bei planbaren Wirbelsäulenbeschwerden hilft zuerst die Hausarztpraxis oder die Orthopädie. Bei Bedarf folgt die Überweisung.',
  rehabilitation: 'Physiotherapie wird ärztlich verordnet. Eine medizinische Reha beantragen Sie mit ärztlicher Unterstützung beim zuständigen Kostenträger.',
};

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const access = DEPARTMENT_ACCESS[id];
  if (access) return access;
  const name = nameOfDepartment(id);
  const conditions = diseases.slice(0, 3).map(diseaseName);
  const signs = symptoms.slice(0, 2).map(nameOf);
  const tests = exams.slice(0, 2).map(nameOf);
  return describe(
    [...fewer(conditions).map((condition) => `${name} – Beispiele für behandelte Erkrankungen: ${condition}.`), `${name}: Welche Erkrankungen werden dort behandelt?`],
    fewer(signs).map((sign) => `Häufige Symptome: ${sign}.`),
    fewer(tests).map((test) => `Übliche Untersuchungen: ${test}.`),
    [id === 'emergency' ? `Erfahren Sie, wann Sie ${careProfile.emergencyNumber} wählen sollten.` : 'Erfahren Sie, wann Sie direkt in die Notaufnahme sollten.', 'Erfahren Sie, wann Sie dort Hilfe finden.'],
    ['Hier finden Sie typische Beschwerden und Untersuchungen.'],
  );
}

function examHeading(exam: Exam): string {
  return `${nameOf(exam)}: Wozu dient die Untersuchung?`;
}

function examTitle(exam: Exam): string {
  return title(`${exam.name}: Ablauf und Zweck`, exam.name, `${nameOf(exam)}: Ablauf und Zweck`, nameOf(exam));
}

const EXAM_LEADS: Partial<Record<string, string>> = {
  'blood-routine': 'Im Blutbild geben rote und weiße Blutkörperchen sowie Blutplättchen Hinweise auf Infektionen oder Blutarmut.',
  'head-cta': 'Ein CT mit Kontrastmittel zeigt Aussackungen oder Engstellen der Blutgefäße in Kopf und Hals.',
  'hepatitis-serology': 'Bluttests auf Virusbestandteile oder Antikörper zeigen, welches Hepatitisvirus vorliegt und ob die Infektion frisch ist.',
  'office-bp': 'Bei auffälligem Praxisblutdruck folgt möglichst eine Langzeitmessung. Auch Messungen zu Hause können zur Abklärung beitragen.',
  'exercise-ecg': 'Beim Belastungs-EKG wird die Herzaktivität aufgezeichnet, während Sie auf einem Fahrrad treten oder auf einem Laufband gehen.',
  gastroscopy: 'Bei der Magenspiegelung zeigt eine Kamera an einem biegsamen Schlauch Speiseröhre, Magen und Zwölffingerdarm.',
  'lumbar-puncture': 'Bei der Lumbalpunktion wird mit einer dünnen Nadel am unteren Rücken Flüssigkeit entnommen und auf Blut oder eine Infektion untersucht.',
  'positional-test': 'Beim Dix-Hallpike-Test legen Sie sich mit Hilfe und gedrehtem Kopf zurück. Dabei werden Schwindel und Augenbewegungen geprüft.',
  'slit-lamp': 'Bei der Spaltlampenuntersuchung wird der vordere Teil des Auges mit einem hellen Licht und einem Mikroskop untersucht.',
};

function examDescription(exam: Exam, diseases: readonly Disease[], departmentIds: readonly DepartmentId[]): string {
  const definition = EXAM_LEADS[exam.id] ?? sentence(firstSentence(exam.plain));
  const names = diseases.map(diseaseName).filter((name) => !definition.toLowerCase().includes(name.toLowerCase())).slice(0, 2);
  return describe(
    [definition, `${nameOf(exam)}: Erfahren Sie, wie die Untersuchung abläuft und was dabei geprüft wird.`],
    fewer(names).map((name) => `Zur Abklärung: ${name}.`),
    fewer(departmentIds.slice(0, 2).map(nameOfDepartment)).map((name) => `Beteiligte Fachrichtung: ${name}.`),
    [exam.radiation ? 'Dabei kommt ionisierende Strahlung zum Einsatz.' : 'Die Untersuchung kommt ohne ionisierende Strahlung aus.'],
    ['Erfahren Sie, wann die Untersuchung infrage kommt.'],
  );
}

export const de: SeoCopy = {
  diseaseTitle, diseaseDescription, painTitle, painDescription, vitalTitle, vitalDescription,
  symptomHeading, symptomTitle, symptomDescription, departmentHeading, departmentTitle,
  departmentDescription, examHeading, examTitle, examDescription,
};
