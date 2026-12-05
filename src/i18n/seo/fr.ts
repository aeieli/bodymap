import care from '../../content/i18n/fr/care.json' with { type: 'json' };
import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/fr/terms';
import { descriptionFrom, textLength } from './text';
import type { SeoCopy } from './types';

const and = new Intl.ListFormat('fr');
const or = new Intl.ListFormat('fr', { type: 'disjunction' });
const lower = (text: string) => text.replace(/^\p{Lu}(?=\p{Ll})/u, (letter) => letter.toLocaleLowerCase('fr'));
const label = (name: string) => lower(shortName(name));
const firstSentence = (text: string) => text.split(/(?<!\b[A-Z]\.)(?<=[.!?])\s+/)[0]!;
const sentence = (text: string) => /[.!?]$/.test(text) ? text : `${text}.`;
const fit = (...titles: string[]) => titles.find((title) => textLength(title) <= LOCALES.fr.titleMax) ?? titles.at(-1)!;
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) => descriptionFrom('fr', leads, ...details);
const action = `Appelez le ${care.emergencyNumber} ou le 112 sans attendre.`;

function examples(items: readonly string[], limit = 3): string[] {
  const shown = items.slice(0, limit);
  return shown.map((_, i) => {
    const selection = shown.slice(0, shown.length - i);
    return (selection.some((item) => /\bet\b/.test(item)) ? or : and).format(selection);
  });
}

function diseaseTitle(disease: Disease): string {
  const short = shortName(disease.name);
  return fit(
    `${disease.name} : symptômes et examens`,
    `${short} : symptômes et examens`,
    `${short} : symptômes`,
    disease.name,
    short,
  );
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = shortName(disease.name);
  if (disease.id === 'bells-palsy') {
    return 'Paralysie de Bell : contactez un médecin aujourd’hui. Si un côté du visage se met soudain à tomber, appelez le 15 ou le 112.';
  }
  if (disease.id === 'giant-cell-arteritis') {
    return 'Maladie de Horton suspectée : contactez un médecin aujourd’hui. Si votre vue se brouille, se voile ou se dédouble, appelez le 15 ou le 112.';
  }
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return 'urines brun foncé';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return 'sang dans les selles';
    return label(symptoms.get(symptom)!.name);
  }).filter((sign) => sign !== label(name));
  const tests = disease.exams.filter((id) => id !== 'physical-exam').map((id) => label(exams.get(id)!.name));
  const facts = disease.signs.map((sign) => sentence(firstSentence(sign))).filter((fact) => textLength(fact) >= 28);
  const leads = [
    ...examples(signs).map((sign) => `${name} : signes possibles, dont ${sign}.`),
    `${name} : quels symptômes doivent vous alerter ?`,
  ];
  const advice = disease.urgency === 'emergency' ? action
    : disease.care.timeframe.startsWith('Dans la journée') || disease.care.timeframe.startsWith('Contactez un médecin aujourd’hui')
      ? 'Contactez un médecin aujourd’hui.'
      : '';
  return describe(
    advice ? [...leads.map((lead) => `${lead} ${advice}`), `${name} : quels signes surveiller et quels examens sont possibles ? ${advice}`] : leads,
    ...(disease.urgency === 'emergency'
      ? [facts, examples(tests, 2).map((test) => `Examens possibles : ${test}.`)]
      : [examples(tests, 2).map((test) => `Examens possibles : ${test}.`), facts]),
    ['Voyez quand prendre contact avec votre médecin traitant.'],
    ['La fiche indique aussi où les symptômes peuvent se manifester et quels examens les médecins utilisent.'],
  );
}

function painTitle(pain: PainType): string {
  return fit(`${pain.name} : à quoi ressemble cette douleur ?`, `${pain.name} : quelle sensation ?`, pain.name);
}

const PAIN_LEADS: Partial<Record<string, string>> = {
  allodynia: 'En cas d’allodynie, une sensation normalement sans danger, comme un simple effleurement, fait mal.',
  'rebound-tenderness': 'Une douleur au relâchement augmente quand on cesse brusquement d’appuyer sur le ventre.',
  'referred-pain': 'On ressent une douleur projetée ailleurs que dans la partie du corps où elle prend naissance.',
};

function painDescription(pain: PainType, diseaseNames: readonly string[]): string {
  return describe(
    [PAIN_LEADS[pain.id] ?? sentence(firstSentence(pain.definition)), `${pain.name} : comment reconnaître cette sensation et où peut-elle se manifester ?`],
    diseaseNames.length ? [`Un exemple de maladie associée : ${label(diseaseNames[0]!)}.`] : [],
    ['Suivez le trajet de la douleur sur un corps en 3D.'],
    ['Comparez cette sensation avec d’autres types de douleur pour mieux les distinguer.'],
  );
}

function vitalTitle(vital: Vital): string {
  return vital.seo?.title ?? fit(
    `${shortName(vital.name)} : quelles valeurs sont normales ?`,
    `${shortName(vital.name)} : valeurs normales`,
    vital.name,
  );
}

function vitalDescription(vital: Vital): string {
  const name = shortName(vital.name);
  const lead = vital.seo?.lead ?? `${name} : quelles valeurs sont normales et que peut-on ressentir si elles sont trop hautes ou trop basses ?`;
  const devices = [...new Set(vital.devices.filter((d) => d.measurement === 'direct').map((d) => label(d.name)))];
  return describe(
    [lead, `${name} : comment prendre cette mesure et interpréter le résultat ?`],
    examples(devices, 2).map((device) => `Appareils de mesure : ${device}.`),
    ['Voyez dans quels cas la mesure justifie un avis médical.'],
    ['La fiche indique les signes possibles et les limites des appareils utilisés à domicile.'],
  );
}

const SYMPTOM_PHRASES: Partial<Record<string, string>> = {
  'bladder-bowel-control': 'Difficulté à retenir ou à évacuer les urines ou les selles',
  'facial-droop': 'Un côté du visage qui tombe',
  'groin-lump': 'Boule dans l’aine',
  'hearing-loss': 'Baisse d’audition ou oreille bouchée',
  'knee-back-lump': 'Boule derrière le genou',
  'nasal-congestion': 'Nez bouché ou qui coule',
  'neck-swelling': 'Cou gonflé ou boule dans le cou',
  'rash-blisters': 'Éruption avec des cloques',
  'skin-band-pain': 'Bande de peau douloureuse d’un côté',
  'sore-throat': 'Mal de gorge',
  vertigo: 'Sensation que tout tourne (vertige)',
  'weight-loss': 'Perte de poids sans le vouloir',
};

const SYMPTOM_WARNINGS: Partial<Record<string, string>> = {
  'bladder-bowel-control': 'Mal de dos avec rétention ou fuites nouvelles, insensibilité entre les jambes ou faiblesse marquée d’une jambe ? Appelez le 15 ou le 112.',
  'chest-tightness': 'Oppression thoracique nouvelle, inhabituelle ou au repos, même si elle diminue ? Appelez le 15 ou le 112 sans attendre l’effet d’un médicament.',
  'facial-droop': 'Un côté du visage tombe ou le sourire devient soudain asymétrique ? Appelez le 15 ou le 112, même si ce signe est isolé ou disparaît.',
  'hearing-loss': 'Baisse brutale et marquée de l’audition ? Consultez un ORL ou les urgences hospitalières sans attendre, même si l’oreille semble simplement bouchée.',
  'urine-change': 'Sang dans les urines ? Demandez un avis médical. Si cela arrive avec une douleur de colique néphrétique, appelez le 15 ou le 112.',
};

const PELVIC_PAIN_LEADS: Partial<Record<string, string>> = {
  'rlq-pain': 'Douleur en bas à droite',
  'llq-pain': 'Douleur en bas à gauche',
  'lower-abdominal-pain': 'Douleur du bas-ventre',
  'menstrual-pain': 'Douleur prise pour les règles',
};

const symptomName = (symptom: Symptom) => SYMPTOM_PHRASES[symptom.id] ?? shortName(symptom.name);

function symptomHeading(symptom: Symptom): string {
  return `${symptomName(symptom)} : quelles causes possibles ?`;
}

function symptomTitle(symptom: Symptom): string {
  const name = symptomName(symptom);
  return fit(symptomHeading(symptom), `${name} : causes`, name);
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const warning = SYMPTOM_WARNINGS[symptom.id];
  if (warning) return warning;
  const pelvicPain = PELVIC_PAIN_LEADS[symptom.id];
  if (pelvicPain && symptom.safety?.redFlags.length) {
    return `${pelvicPain} : si elle est brutale et intense d’un côté, ou d’un côté avec une grossesse possible, appelez le 15 ou le 112.`;
  }
  if (symptom.id === 'gi-bleeding') {
    return 'Vomissements de sang ou selles noires : un ulcère peut saigner. Appelez le 15 ou le 112. Une diverticulite peut donner du sang dans les selles.';
  }
  if (symptom.id === 'chest-pain') {
    return 'Mal à la poitrine, soudain ou persistant ? Appelez le 15 ou le 112. Causes possibles : infarctus, dissection aortique ou embolie pulmonaire.';
  }
  const name = symptomName(symptom);
  const causes = examples(diseases.map((disease) => label(disease.name)).filter((cause) => cause !== label(name)), 2);
  const leads = [
    ...causes.map((cause) => `${name} : causes possibles, dont ${cause}.`),
    `${name} : dans quels cas ce signe apparaît-il ?`,
  ];
  if (diseases[0]?.urgency === 'emergency') {
    const urgent = symptom.id === 'slurred-speech'
      ? 'Appelez le 15 ou le 112 si vous avez soudain du mal à articuler.'
      : diseases[1]?.urgency === 'emergency'
      ? 'Au moindre signe d’alerte, appelez le 15 ou le 112.'
      : 'En cas de signe d’urgence, appelez le 15 ou le 112.';
    return describe(
      [...leads.map((lead) => `${lead} ${urgent}`),
        `${name} : quels signes doivent vous inquiéter et que vérifie le médecin ? ${urgent}`],
      ['Voyez aussi les examens possibles.', 'La fiche indique les signes à surveiller.'],
    );
  }
  const hasFamilyDoctor = departments.includes('general-practice');
  return describe(leads,
    [hasFamilyDoctor ? 'Commencez par votre médecin traitant.' : 'Voyez qui contacter en France.'],
    [diseases.some((disease) => disease.redFlags.length)
      ? 'Repérez les signes qui imposent d’appeler le 15 ou le 112.'
      : 'Voyez quand prendre rendez-vous avec un médecin.'],
    ['Voyez les examens possibles.', 'La fiche indique les examens que le médecin peut prescrire.'],
    ['Repérez les signes à surveiller.']);
}

const DOCTORS: Partial<Record<DepartmentId, string>> = {
  'general-practice': 'son médecin traitant',
  cardiology: 'un cardiologue',
  respiratory: 'un pneumologue',
  gastroenterology: 'un gastro-entérologue',
  neurology: 'un neurologue',
  endocrinology: 'un endocrinologue',
  nephrology: 'un néphrologue',
  hematology: 'un hématologue',
  rheumatology: 'un rhumatologue',
  'general-surgery': 'un chirurgien digestif',
  'hepatobiliary-surgery': 'une équipe de chirurgie viscérale et digestive spécialisée en chirurgie hépato-biliaire',
  'vascular-surgery': 'un chirurgien vasculaire',
  urology: 'un urologue',
  orthopedics: 'un orthopédiste',
  'spine-surgery': 'un orthopédiste ou un neurochirurgien spécialisé dans le rachis',
  rehabilitation: 'un spécialiste en médecine physique et de réadaptation',
  dermatology: 'un dermatologue',
  gynecology: 'un gynécologue',
  ophthalmology: 'un ophtalmologue',
  ent: 'un ORL',
};

function departmentHeading(id: DepartmentId): string {
  const name = shortName(terms.departments[id]);
  if (id === 'emergency') return 'Urgences en France : quand appeler le 15 ?';
  if (id === 'fever-clinic') return 'Fièvre en France : qui contacter ?';
  if (id === 'general-practice') return 'Médecin traitant : quand le contacter ?';
  return fit(`${name} : quelles prises en charge ?`, name);
}

function departmentTitle(id: DepartmentId): string {
  const doctor = DOCTORS[id];
  if (id === 'pain-management') return 'Centre de la douleur chronique : comment y accéder ?';
  return doctor ? fit(`Quand consulter ${doctor} ?`, departmentHeading(id)) : departmentHeading(id);
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const name = shortName(terms.departments[id]);
  return describe(
    [...examples(diseases.map((disease) => label(disease.name))).map((cause) => `${name} : parmi les maladies prises en charge, on retrouve ${cause}.`),
      `${name} : découvrez les maladies et les symptômes pris en charge dans ce service.`],
    examples(symptoms.map((symptom) => label(symptom.name)), 2).map((sign) => `Symptômes fréquents : ${sign}.`),
    examples(exams.map((exam) => label(exam.name)), 2).map((test) => `Examens courants : ${test}.`),
    [id === 'emergency' ? 'Voyez quand appeler le 15 ou le 112.' : 'Votre médecin traitant peut vous orienter.'],
    ['La fiche indique aussi les examens que l’équipe peut proposer selon vos symptômes.'],
  );
}

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)} : à quoi sert cet examen ?`;
}

function examTitle(exam: Exam): string {
  const name = shortName(exam.name);
  return fit(
    `${exam.name} : à quoi sert cet examen ?`,
    `${exam.name} : à quoi ça sert ?`,
    `${name} : à quoi ça sert ?`,
    exam.name,
    name,
  );
}

const EXAM_LEADS: Partial<Record<string, string>> = {
  'head-cta': 'Un angioscanner de la tête et du cou utilise un produit de contraste pour repérer un anévrisme ou un rétrécissement des vaisseaux.',
  'hepatitis-serology': 'La prise de sang recherche des marqueurs selon l’hépatite suspectée. Pour l’hépatite C, seul un test de l’ARN viral confirme l’infection active.',
  'office-bp': 'Si votre tension est élevée au cabinet, votre médecin peut la vérifier à domicile par la règle des 3 ou avec une mesure sur 24 heures.',
  'exercise-ecg': 'Pendant une épreuve d’effort, un ECG enregistre l’activité de votre cœur pendant que vous pédalez ou marchez sur un tapis roulant.',
  gastroscopy: 'Pour une gastroscopie, le médecin examine l’œsophage, l’estomac et le duodénum à l’aide d’un tube souple muni d’une caméra.',
  'lumbar-puncture': 'Lors d’une ponction lombaire, une aiguille fine prélève du liquide dans le bas du dos pour rechercher du sang ou une infection.',
  'positional-test': 'Au test de Dix-Hallpike, le médecin recherche un vertige et des mouvements des yeux après vous avoir aidé à vous allonger, tête tournée.',
  'slit-lamp': 'Pour un examen à la lampe à fente, le médecin regarde l’avant de votre œil avec une lumière vive et un microscope.',
};

function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const definition = EXAM_LEADS[exam.id] ?? sentence(firstSentence(exam.plain));
  const related = diseases.map((disease) => label(disease.name)).filter((name) => !definition.toLocaleLowerCase('fr').includes(name));
  return describe(
    [definition, `${shortName(exam.name)} : découvrez comment se passe cet examen et ce que le médecin cherche à vérifier.`],
    examples(related, 2).map((name) => `Maladies recherchées : ${name}.`),
    examples(departments.map((id) => label(terms.departments[id])), 2).map((name) => `Services qui peuvent le prescrire : ${name}.`),
    [exam.radiation ? 'Cet examen utilise des rayonnements ionisants.' : 'Cet examen ne fait pas appel aux rayonnements ionisants.'],
    ['Consultez aussi la liste des examens souvent prescrits en même temps.'],
  );
}

export const fr: SeoCopy = {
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
