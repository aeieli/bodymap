import careProfile from '../../content/i18n/ko/care.json' with { type: 'json' };
import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { eulReul, eunNeun, gwaWa, iGa, iNa, joinComma } from '../ui/ko/josa';
import { terms } from '../ui/ko/terms';
import { descriptionFrom, textLength as len } from './text';
import type { SeoCopy } from './types';

const LIMITS = LOCALES.ko;
const DEPARTMENTS = terms.departments;
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) => descriptionFrom('ko', leads, ...details);
const fits = (candidates: readonly string[], fallback: string) =>
  candidates.find((c) => len(c) <= LIMITS.titleMax) ?? fallback;
const firstSentence = (text: string) => text.split(/(?<=[.!?])\s+/)[0]!;
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);
const conditionName = (disease: Disease) => shortName(disease.name);
const departmentList = (ids: readonly DepartmentId[]) => {
  const names = ids.slice(0, 2).map((id) => DEPARTMENTS[id]);
  return names.length === 2 ? `${iNa(names[0]!)} ${names[1]}` : (names[0] ?? '');
};

/** Progressively shorter disease lists so the surrounding sentence fits within Korean meta limits. */
function examples(diseases: readonly Disease[], max: number): string[] {
  return diseases.slice(0, max).map((_, i, shown) => {
    const count = shown.length - i;
    return joinComma(diseases.slice(0, count).map(conditionName));
  });
}

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const full = disease.name;
  const base = shortName(disease.name);
  const symptom = shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name);
  const repeats = base.includes(symptom) || symptom.includes(base) || (disease.id === 'tension-headache' && symptom === '두통');
  const candidates = [
    ...(repeats ? [] : [`${full}: ${symptom}, 진료과와 검사`, `${base}: ${symptom}, 진료과와 검사`]),
    `${full}: 증상, 진료과와 검사`,
    `${base}: 증상, 진료과와 검사`,
    `${full}: 진료과와 검사`,
    `${base}: 진료과와 검사`,
    `${base}: 증상과 검사`,
    full,
    base,
  ];
  return fits(candidates, base);
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  if (disease.id === 'angina') {
    return '지금 가슴이 아프거나 조여 협심증이 의심되면 즉시 119에 신고하세요. 증상이 가라앉았어도 활동할 때 반복되면 오늘 심전도 검사가 가능한 의료기관에 연락하세요.';
  }
  if (disease.id === 'giant-cell-arteritis') {
    return '거대세포동맥염이 의심되고 시야가 흐리거나 겹쳐 보이거나 잠시라도 안 보이면 즉시 안과 응급 진료를 받거나 응급실로 가세요. 새 관자놀이 두통이나 씹을 때 턱 통증이 있으면 오늘 진료받으세요.';
  }
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return '진한 갈색 소변';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return '대변에 피가 섞임';
    return shortName(symptoms.get(symptom)!.name);
  });
  const distinctSigns = signs.filter((s) => s !== name && !name.includes(s));
  const examNames = disease.exams
    .filter((id) => id !== 'physical-exam')
    .slice(0, 2)
    .map((id) => shortName(exams.get(id)!.name));
  const facts = disease.signs.map((sign) => sentence(firstSentence(sign))).filter((fact) => len(fact) >= 18);
  const emergency = disease.urgency === 'emergency';
  const emergencyAction = disease.id === 'subarachnoid-haemorrhage'
    ? `지주막하 출혈을 포함한 뇌졸중이 의심되면 즉시 ${careProfile.emergencyNumber}에 신고하세요.`
    : `${iGa(name)} 의심되면 즉시 ${careProfile.emergencyNumber}에 신고하세요.`;
  const symptomLeads = distinctSigns.length
    ? distinctSigns.map((_, i) => `${eunNeun(name)} ${joinComma(distinctSigns.slice(0, distinctSigns.length - i))} 등을 일으킬 수 있습니다.`)
    : [`${name}의 주요 증상과 병원 진료·검사 방법을 알기 쉽게 정리했습니다.`];
  const leads = emergency ? symptomLeads.map((lead) => `${lead} ${emergencyAction}`) : symptomLeads;
  const tests = examNames.map((_, i) => `주요 검사는 ${joinComma(examNames.slice(0, examNames.length - i))} 등입니다.`);
  const nonEmergencyDepts = disease.departments.filter((id) => id !== 'emergency');
  const first = disease.care.steps[0]?.label;
  const care = first ? [`먼저 진료받을 곳은 ${first}입니다.`] : nonEmergencyDepts.length ? [`주로 ${departmentList(nonEmergencyDepts)}에서 진료합니다.`] : [];
  return describe(
    leads,
    ...(emergency ? [facts, tests] : [tests, facts, care]),
    [disease.redFlags.length ? `즉시 ${careProfile.emergencyNumber}에 신고할 응급 위험 신호를 안내합니다.` : '곧 병원에 가야 하는 증상을 안내합니다.'],
    ['3D 인체에서 증상이 나타나는 부위도 확인할 수 있습니다.'],
  );
}

function painTitle(painType: PainType): string {
  const candidates = [
    `${painType.name}이란? ${painType.plain.short}`,
    `${painType.name}, 어떤 느낌일까요?`,
    `${painType.name}이란?`,
  ];
  return fits(candidates, painType.name);
}

const PAIN_LEADS: Partial<Record<string, string>> = {
  allodynia: '이질통은 가벼운 접촉처럼 원래 아프지 않은 자극이 통증으로 느껴지는 현상입니다.',
  hyperalgesia: '통각과민은 원래 아픈 자극이 평소보다 훨씬 심하게 느껴지는 현상입니다.',
  'rebound-tenderness': '반발통은 배를 눌렀다가 갑자기 손을 뗄 때 더 심하게 느껴지는 통증입니다.',
  'referred-pain': '연관통은 실제 문제가 있는 장기가 아닌 다른 부위에서 느껴지는 통증입니다.',
};

function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const first = sentence(firstSentence(painType.definition));
  const definition = PAIN_LEADS[painType.id] ?? (first.includes(painType.name) ? first : `${eunNeun(painType.name)} ${first}`);
  const where = diseaseNames.length
    ? [
        `이런 통증은 ${joinComma(diseaseNames.slice(0, 2))} 등에서도 나타날 수 있습니다.`,
        `이런 통증은 ${diseaseNames[0]} 등에서도 나타날 수 있습니다.`,
      ]
    : [];
  return describe(
    [definition, `${eunNeun(painType.name)} 어떤 느낌인지 3D 인체로 확인해 보세요.`],
    where,
    ['3D 인체 애니메이션으로 통증 양상을 확인하세요.'],
    ['비슷해서 헷갈리기 쉬운 통증과도 비교할 수 있습니다.'],
  );
}

function vitalTitle(vital: Vital): string {
  if (vital.seo?.title) return vital.seo.title;
  const base = shortName(vital.name);
  return fits([`${vital.name} 정상 범위와 측정 방법`, `${base} 정상 범위와 측정 방법`, `${base} 정상 범위`], base);
}

function vitalDescription(vital: Vital): string {
  const base = shortName(vital.name);
  const lead = vital.seo?.lead
    ?? `${base}의 정상 범위와 수치가 높거나 낮을 때 나타나는 증상을 알아보세요.`;
  const devices = [...new Set(vital.devices.filter((d) => d.measurement === 'direct').map((d) => shortName(d.name)))].slice(0, 2);
  const tools = devices.map((_, i) => `직접 측정 기기는 ${joinComma(devices.slice(i))} 등입니다.`);
  return describe(
    [lead, `${base} 측정 방법과 수치 해석 기준을 알기 쉽게 정리했습니다.`],
    tools,
    ['병원 진료가 필요한 수치 기준을 확인하세요.'],
    ['3D 인체에서 증상이 느껴지는 부위도 볼 수 있습니다.'],
  );
}

function symptomHeading(symptom: Symptom): string {
  return `${symptom.name}, 원인은 무엇일까요?`;
}

function symptomTitle(symptom: Symptom): string {
  const full = symptom.name;
  const base = shortName(symptom.name);
  return fits([
    `${full} 원인: 진료과와 검사`,
    `${base} 원인: 진료과와 검사`,
    `${full} 원인과 진료과`,
    `${base} 원인과 진료과`,
    `${base} 원인`,
  ], base);
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  if (symptom.id === 'urine-change') {
    return '혈뇨는 신장 결석, 진한 갈색 소변은 급성 간염, 탁한 소변은 요로 감염과 관련될 수 있습니다. 각 질환의 동반 증상과 주요 검사를 안내합니다.';
  }
  if (symptom.id === 'gi-bleeding') {
    return `피를 토하거나 검은 변을 보면 궤양 출혈일 수 있어 즉시 ${careProfile.emergencyNumber}에 신고하거나 응급실로 가세요. 게실염도 혈변을 일으킬 수 있으며 관련 검사를 안내합니다.`;
  }
  if (symptom.id === 'chest-pain') {
    return `가슴이 갑자기 아프거나 통증이 이어지면 즉시 ${careProfile.emergencyNumber}에 신고하세요. 가슴 통증은 심근경색, 대동맥 박리, 폐색전증의 신호일 수 있어 주의가 필요합니다.`;
  }
  if (symptom.id === 'chest-tightness') {
    return '지금 새로 가슴이 조이거나 짓눌리고 원인을 알 수 없으면 즉시 119에 신고하세요. 증상이 가라앉았어도 활동할 때 반복되면 오늘 의료기관에 연락하세요.';
  }
  if (symptom.id === 'facial-droop') {
    return '갑자기 얼굴 한쪽이 처지거나 웃기 어려우면 뇌졸중일 수 있습니다. 이 증상만 있거나 이미 사라졌어도 즉시 119에 신고하세요.';
  }
  if (symptom.id === 'weakness') {
    return '갑자기 한쪽 팔을 들기 어렵거나 몸 한쪽에 힘이 빠지거나 감각이 둔해지면 뇌졸중일 수 있습니다. 증상이 사라졌어도 즉시 119에 신고하세요.';
  }
  if (symptom.id === 'blurred-vision') {
    return '갑자기 시야가 흐려지거나 보이지 않거나 겹쳐 보이면 뇌졸중일 수 있으므로 즉시 119에 신고하세요. 새로 섬광이나 날파리 같은 점이 보이면 오늘 안과 진료를 받으세요.';
  }
  if (symptom.id === 'hearing-loss') {
    return '한쪽이나 양쪽 귀의 청력이 갑자기 떨어지면 귀가 먹먹하기만 해도 오늘 이비인후과에 연락해 24시간 안에 평가받으세요. 바로 진료받기 어렵다면 응급실로 가세요.';
  }
  const name = shortName(symptom.name);
  const causes = examples(diseases, 2);
  const leads = causes.map((cause) =>
    diseases.length === 1 && name === cause
      ? `${name}의 특징과 병원 진찰·검사 방법을 알기 쉽게 정리했습니다.`
      : `${eunNeun(name)} ${gwaWa(cause)} 관련될 수 있습니다.`);
  if (diseases[0]?.urgency === 'emergency') {
    const action = symptom.id === 'slurred-speech'
      ? `갑자기 말이 어눌해지면 즉시 ${careProfile.emergencyNumber}에 신고하세요.`
      : diseases[1]?.urgency === 'emergency'
      ? `위험 신호가 있으면 즉시 ${careProfile.emergencyNumber}에 신고하세요.`
      : `${iGa(conditionName(diseases[0]!))} 의심되면 즉시 ${careProfile.emergencyNumber}에 신고하세요.`;
    return describe(
      leads.map((lead) => `${lead} ${action}`),
      ['응급 위험 신호와 병원에서 시행하는 주요 검사를 확인하세요.'],
      ['3D 인체에서 증상이 나타나는 부위도 볼 수 있습니다.'],
    );
  }
  const nonEmergencyDepts = departments.filter((id) => id !== 'emergency');
  const care = nonEmergencyDepts.length
    ? [`주로 ${departmentList(nonEmergencyDepts)}에서 진료합니다.`, '어느 진료과에 가면 좋은지 확인하세요.']
    : ['어느 진료과에 가면 좋은지 확인하세요.'];
  return describe(
    leads,
    care,
    [diseases.some((d) => d.redFlags.length) ? '즉시 응급실에 가야 할 위험 신호와 주요 검사를 안내합니다.' : '병원에 가야 할 시기와 주요 검사를 안내합니다.'],
    ['3D 인체에서 증상이 나타나는 부위도 확인해 보세요.'],
  );
}

const DEPARTMENT_TITLES: Partial<Record<DepartmentId, string>> = {
  cardiology: '순환기내과(심장내과) 진료 질환과 검사',
  emergency: '응급실 진료와 119에 신고할 증상',
  'fever-clinic': '열이 날 때 갈 수 있는 진료과',
  'spine-surgery': '척추 질환 진료과 | 정형외과·신경외과',
};

function departmentHeading(id: DepartmentId): string {
  if (id === 'fever-clinic') return '열이 나면 어디에서 진료받을까요?';
  if (id === 'spine-surgery') return '척추 질환은 어디에서 진료받을까요?';
  return `${DEPARTMENTS[id]}에서는 어떤 질환을 보나요?`;
}

function departmentTitle(id: DepartmentId): string {
  if (DEPARTMENT_TITLES[id]) return DEPARTMENT_TITLES[id]!;
  const name = DEPARTMENTS[id];
  return fits([`${name} 진료 질환: 증상과 검사`, `${name} 진료 질환과 검사`, `${name} 진료 질환`], name);
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const name = DEPARTMENTS[id];
  const signs = symptoms.slice(0, 2).map((s) => shortName(s.name));
  const tests = exams.slice(0, 2).map((e) => shortName(e.name));
  return describe(
    examples(diseases, 3).map((conditions) =>
      diseases.length === 1
        ? `이 ${name} 안내에서는 주로 ${eulReul(conditions)} 다룹니다.`
        : `${name}에서는 ${conditions} 등을 진료합니다.`),
    [`주요 증상은 ${joinComma(signs)} 등입니다.`, `${signs[0]} 같은 증상을 다룹니다.`],
    [`주요 검사는 ${joinComma(tests)} 등입니다.`, `${tests[0]} 등의 검사를 시행합니다.`],
    [id === 'emergency' ? `즉시 ${careProfile.emergencyNumber}에 신고해야 하는 위험 신호를 안내합니다.` : '외래를 기다리지 말고 바로 응급실에 가야 할 신호를 안내합니다.', '진료가 필요한 시기를 확인하세요.'],
  );
}

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)}, 무엇을 확인하나요?`;
}

function examTitle(exam: Exam): string {
  const full = exam.name;
  const base = shortName(exam.name);
  return fits([
    `${full}: 검사 방법과 확인 항목`,
    `${full}: 무엇을 확인하나요?`,
    `${base}: 검사 방법과 확인 항목`,
    `${base}: 무엇을 확인하나요?`,
    full,
    base,
  ], base);
}

const EXAM_LEADS: Partial<Record<string, string>> = {
  'head-cta': '머리·목 혈관 CT 조영술은 조영제를 주사해 머리와 목 혈관의 동맥류나 협착을 확인하는 검사입니다.',
  'hepatitis-serology': '간염 종류에 따라 바이러스 항원이나 항체를 검사합니다. C형 간염의 현재 감염은 HCV RNA 검사로 확인합니다.',
  'office-bp': '의원이나 병원에서 재는 혈압과 집에서 여러 날 재어 평균 낸 혈압은 각각 다른 진단 기준을 적용합니다.',
  'exercise-ecg': '운동부하 심전도 검사는 러닝머신이나 자전거 운동 중 심전도를 기록해 심장 혈류 부족을 확인합니다.',
  gastroscopy: '위내시경 검사는 카메라가 달린 부드러운 관으로 식도, 위, 십이지장을 직접 관찰합니다.',
  'lumbar-puncture': '요추천자는 허리뼈 사이로 가는 바늘을 넣어 뇌척수액을 채취해 출혈이나 감염을 확인합니다.',
  'positional-test': '딕스-홀파이크 검사는 고개를 돌리고 빠르게 눕혀 어지럼증과 눈 떨림을 확인하는 검사입니다.',
  'slit-lamp': '세극등 현미경 검사는 가느다란 빛과 현미경으로 결막, 각막 등 눈 앞쪽 구조를 관찰합니다.',
};

function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const plain = sentence(firstSentence(exam.plain));
  const base = shortName(exam.name);
  const definition = EXAM_LEADS[exam.id] ?? (plain.includes(base) ? plain : `${eunNeun(base)} ${plain}`);
  const unmentioned = diseases.filter((d) => !definition.includes(conditionName(d)));
  return describe(
    [definition, `${base}의 검사 방법과 확인 항목을 알기 쉽게 설명합니다.`],
    examples(unmentioned, 2).map((conditions) => `${conditions} 등의 진단에 활용됩니다.`),
    [`${departmentList(departments)} 의료진이 이 검사를 의뢰할 수 있습니다.`],
    [exam.radiation ? '검사에 전리방사선을 사용합니다.' : '검사에 전리방사선을 사용하지 않습니다.'],
  );
}

export const ko: SeoCopy = {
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
