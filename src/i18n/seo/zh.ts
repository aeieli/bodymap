import { orderedCareRoutes } from '../../domain/care';
import careProfile from '../../content/i18n/zh/care.json' with { type: 'json' };
import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { aliasName, shortName } from '../../lib/names';
import { descriptionFrom, textLength as len } from './text';
import { LOCALES } from '../locales';
import { terms } from '../ui/zh/terms';
import type { SeoCopy } from './types';

const LIMITS = LOCALES.zh;
const DEPARTMENTS = terms.departments;
const callNow = `立即拨打 ${careProfile.emergencyNumber}。`;
const describe = (leads: readonly string[], ...details: readonly (readonly string[])[]) => descriptionFrom('zh', leads, ...details);
const fits = (candidates: readonly string[], fallback: string) =>
  candidates.find((c) => len(c) <= LIMITS.titleMax) ?? fallback;

// How a pain feels only reads after a symptom that is a pain (头痛像刀割, not 咳嗽发酸发沉); a feeling that ends in 痛
// takes the place of the symptom's own 痛 (尾巴骨闷闷的痛, not 尾巴骨痛闷闷的痛).
function painPhrase(symptom: string, pain: string): string | null {
  if (!/痛$/.test(symptom)) return null;
  return /痛$/.test(pain) ? `${symptom.replace(/疼?痛$/, '')}${pain}` : `${symptom}${pain}`;
}

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, painTypes: ReadonlyMap<string, PainType>): string {
  const base = shortName(disease.name);
  const name = disease.id === 'kidney-stone' ? '肾结石（肾绞痛）' : fits([disease.name, aliasName(disease.name) ?? base], base);
  const symptom = shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name);
  const pain = disease.pain[0] ? painPhrase(symptom, painTypes.get(disease.pain[0].painType)!.plain.short) : null;
  const tail = '，挂什么科、做什么检查';
  const specific = name.includes(symptom) ? [] : [`${name}：${pain ?? symptom}${tail}`, `${name}：${symptom}${tail}`];
  return fits([...specific, `${name}：症状${tail}`, `${name}：挂什么科、做什么检查`, `${name}：症状和检查`], name);
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map(({ symptom }) => {
    if (disease.id === 'acute-hepatitis' && symptom === 'urine-change') return '尿色深如浓茶';
    if (disease.id === 'diverticulitis' && symptom === 'gi-bleeding') return '大便带血';
    return shortName(symptoms.get(symptom)!.name);
  });
  const departments = disease.departments.filter((d) => d !== 'emergency').slice(0, 2).map((d) => DEPARTMENTS[d]).join('或');
  const examNames = disease.exams.slice(0, 3).map((id) => exams.get(id)!.name);
  const facts = disease.signs.map((sign) => `${sign.split('。')[0]}。`);
  const emergency = disease.urgency === 'emergency';
  const first = orderedCareRoutes(disease.careRoute)[0]!.first;
  const timeframe = orderedCareRoutes(disease.careRoute)[0]!.timeframe;
  const emergencyAction = 'service' in first && first.service === 'ambulance'
    ? `怀疑${name}时，${callNow}不要自己开车。`
    : timeframe ?? `怀疑${name}时，立即去医院急诊。`;
  const careLead = emergency ? emergencyAction : timeframe ?? '';
  const lead = `${name}常见的症状有${signs.join('、')}。`;
  const tests = examNames.length ? [`常用检查包括${examNames.join('、')}。`, `常用检查包括${examNames[0]}。`] : [];
  return describe(
    [`${careLead}${lead}`, `${careLead}${name}的常见症状和就医提示。`],
    facts,
    tests,
    emergency ? [] : [`就诊可挂${departments}。`],
    [disease.redFlags.length ? '页面列出需要立即求助的危险信号。' : '页面列出了需要尽快就医的症状。'],
    ['还可以在三维人体上查看症状可能出现的位置。'],
    examNames.length ? [] : ['每个症状链接都可以打开，了解这种不适还可能和哪些疾病有关。'],
  );
}

function painTitle(painType: PainType): string {
  const heading = `${painType.name}是什么感觉`;
  return fits([`${heading}：${painType.plain.card.join('，')}`], heading);
}

const PAIN_LEADS: Partial<Record<string, string>> = {
  allodynia: '有痛觉超敏时，轻轻一碰等原本不会痛的刺激也会引起疼痛。',
  hyperalgesia: '有痛觉过敏时，原本就会痛的刺激会让人觉得比平时更痛。',
  'rebound-tenderness': '医生按压腹部后突然松手，如果松手时比按压时更痛，这种痛就叫反跳痛。',
};

function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const where = diseaseNames.length ? [`这种痛可见于${diseaseNames.slice(0, 3).join('、')}。`] : [];
  const definition = PAIN_LEADS[painType.id] ?? `${painType.name}是指${painType.definition.split('。')[0]}。`;
  return describe(
    [definition],
    where,
    ['用三维人体动画看这种痛会出现在哪里。'],
    ['还可以对比几种容易混淆的疼痛。'],
    ['看看医生怎样描述这种感觉。'],
  );
}

function vitalTitle(vital: Vital): string {
  if (vital.seo?.title) return vital.seo.title;
  if (vital.id === 'heart-rhythm') return '心律与房颤：有哪些症状，怎么监测';
  if (vital.id === 'sleep-breathing') return '睡眠呼吸暂停怎么分级，家用设备能测什么';
  return `${vital.name}多少算正常，家用设备能测什么`;
}

function vitalDescription(vital: Vital): string {
  const leads: Partial<Record<string, string>> = {
    'heart-rhythm': '了解房颤发作时可能有哪些症状，以及家用设备如何帮助发现心律不齐。',
    'respiratory-rate': `服用阿片类止痛药或喝酒后呼吸变慢、变弱或叫不醒，或怀疑一氧化碳中毒，${callNow}页面说明静息呼吸次数怎样数、什么时候需要就医。`,
    'sleep-breathing': '了解睡眠呼吸暂停如何划分严重程度，以及夜间和白天可能出现哪些症状。',
    spo2: `嘴唇发青、突然气短或胸痛，${callNow}血氧读数正常也一样。页面介绍指夹式血氧仪的读数如何解读，以及哪些情况需要就医。`,
  };
  const lead = vital.seo?.lead ?? leads[vital.id] ?? `了解${vital.name}的正常范围，以及数值偏高或偏低时可能出现的症状。`;
  const devices = [...new Set(vital.devices.filter((d) => d.measurement === 'direct' && (
    d.name !== 'Apple Watch' || (vital.id !== 'respiratory-rate' && vital.id !== 'spo2')
  )).map((d) => d.name))].slice(0, 2);
  return describe(
    [lead],
    devices.length ? [`能直接测的有${devices.join('、')}。`] : [],
    ['说明怎样解读读数，以及哪些结果需要到医院进一步检查。'],
    ['用三维人体查看症状可能出现的位置。'],
  );
}

const names = (diseases: readonly Disease[], n: number) => diseases.slice(0, n).map((d) => shortName(d.name)).join('、');
const more = (diseases: readonly Disease[], shown: number) => (diseases.length > shown ? `等 ${diseases.length} 种病` : '');
const PELVIC_PAIN_ACTION = `可能怀孕时一侧下腹痛，或一侧下腹突然剧痛，立即去医院急诊。可能怀孕且突然剧痛、头晕或晕倒，${callNow}`;
const SYMPTOM_ACTIONS: Partial<Record<string, string>> = {
  'chest-tightness': `新出现胸闷或胸口压迫感，即使不太痛、时有时无，${callNow}不要自己开车。`,
  'shortness-of-breath': `突然气短或呼吸困难，${callNow}不要自己开车。`,
  'facial-droop': `一侧脸突然歪斜或下垂，哪怕还能笑，${callNow}`,
  'slurred-speech': `突然说话含糊或听不懂话，${callNow}`,
  'blurred-vision': `突然看不清、看不见或重影，${callNow}眼前新出现闪光或像有帘子挡住视线，立即去医院眼科急诊。`,
  'hearing-loss': '听力突然明显下降，哪怕像耳朵堵住，也要当天到耳鼻喉科急诊。',
  'headache': `头痛突然发作并很快痛到极点，即使已经减轻，${callNow}`,
  'numbness': `一侧身体突然发麻，${callNow}`,
  'weakness': `一侧手臂或腿突然没力气，${callNow}`,
  'confusion': `突然糊涂或叫不醒，${callNow}`,
  'bladder-bowel-control': '新出现尿不出、大小便失控或外阴、肛门周围发麻，尤其伴腰背痛时，立即去医院急诊。',
  'rlq-pain': PELVIC_PAIN_ACTION,
  'llq-pain': PELVIC_PAIN_ACTION,
  'lower-abdominal-pain': PELVIC_PAIN_ACTION,
  'menstrual-pain': PELVIC_PAIN_ACTION,
};

function symptomHeading(symptom: Symptom): string {
  return `${symptom.name}是怎么回事`;
}

function symptomTitle(symptom: Symptom): string {
  const full = `${symptomHeading(symptom)}，挂什么科、做什么检查`;
  return len(full) <= LIMITS.titleMax ? full : symptomHeading(symptom);
}

// Departments and exams come from the related diseases, not from the symptom, so the description names departments
// (where the diseases are seen) but leaves exams to the page, which says which disease each exam is for.
function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  if (symptom.id === 'chest-pain') {
    return `胸痛突然发作或一直不缓解，请立即拨打 ${careProfile.emergencyNumber}。新发胸口压迫感也应立即拨打，不要自己开车。胸痛可能是肺栓塞、心梗或主动脉夹层引起的。页面列出了其他危险信号和常做的检查。`;
  }
  if (symptom.id === 'urine-change') {
    return '尿里带血，同时腰腹剧痛、发热或尿不出，立即去医院急诊。尿里带血可能和肾结石有关，急性病毒性肝炎可使尿色像浓茶，尿浑浊也可见于尿路感染。页面介绍相关症状和检查。';
  }
  if (symptom.id === 'gi-bleeding') {
    return `呕血、柏油样黑便或大量便血，立即去医院急诊。出血不止、头晕欲倒或晕倒，${callNow}页面介绍消化性溃疡、憩室炎等可能的原因，以及医生可能安排的检查。`;
  }
  const cause = diseases.length === 1
    ? `${symptom.name}在本站收录的常见病里主要见于${names(diseases, 1)}。`
    : `${symptom.name}可能和${names(diseases, 3)}${more(diseases, 3)}有关。`;
  const leading = diseases[0]!;
  const symptomAction = SYMPTOM_ACTIONS[symptom.id];
  if (symptomAction) {
    return describe([`${symptomAction}这里介绍${symptom.name}的常见原因和就医提示。`],
      ['页面也列出了可能伴随的其他不适和医生可能安排的检查。'],
      ['可以对照相关疾病的表现，了解哪些情况需要马上求助。']);
  }
  if (leading.urgency === 'emergency') {
    const emergencyCauses = diseases.slice(0, 3).filter((d) => d.urgency === 'emergency');
    const ambulance = emergencyCauses.some(({ careRoute }) => orderedCareRoutes(careRoute).some(({ first }) => 'service' in first && first.service === 'ambulance'));
    const action = ambulance || emergencyCauses.length > 1
      ? `出现这种症状时，如有任何危险信号，请立即拨打 ${careProfile.emergencyNumber}。`
      : '如有页面列出的危险信号，立即去医院急诊。';
    return describe([`${cause}${action}`],
      ['页面列出了需要急救的危险信号。'], ['还有医生可能安排的检查，以及症状可能出现的位置。']);
  }
  const visit = `一般挂${departments.filter((d) => d !== 'emergency').slice(0, 2).map((d) => DEPARTMENTS[d]).join('或')}。`;
  const when = diseases.some((d) => d.redFlags.length) ? `看哪些情况要马上打 ${careProfile.emergencyNumber}，医生一般安排哪些检查。` : '看什么时候该尽快去医院，医生一般安排哪些检查。';
  return describe([cause], [visit], [when], ['用三维人体查看症状可能出现的位置。'], ['也可以对照相关疾病的其他表现。']);
}

function departmentHeading(id: DepartmentId): string {
  return `${DEPARTMENTS[id]}看什么病`;
}

function departmentTitle(id: DepartmentId): string {
  return `${departmentHeading(id)}：常见病、症状和检查`;
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const name = DEPARTMENTS[id];
  const what =
    diseases.length === 1 ? `这份${name}指南主要介绍${names(diseases, 1)}。` : `${name}常看${names(diseases, 4)}${more(diseases, 4)}。`;
  const who = `这些病常见${symptoms.slice(0, 3).map((s) => s.name).join('、')}，常做${exams.slice(0, 3).map((e) => e.name).join('、')}。`;
  const instead = diseases.some(({ careRoute }) => orderedCareRoutes(careRoute).some(({ first }) => 'service' in first && first.service === 'ambulance'))
    ? `疑似心梗、卒中、肺栓塞或主动脉夹层，${callNow}`
    : '也列出哪些情况要立即拨打急救电话或到医院急诊。';
  return describe([what], [instead], [who], ['每种病都有详细介绍，包括哪些症状值得尽快就医。']);
}

function examHeading(exam: Exam): string {
  return `${exam.name}是查什么的`;
}

function examTitle(exam: Exam): string {
  const full = `${examHeading(exam)}：怎么做、能查哪些病`;
  const base = shortName(exam.name);
  return fits([full, examHeading(exam), exam.name, `${base}是查什么的`], base);
}

// Only diseases name an exam, so the description says which diseases it is for and never ties it to a symptom.
function examDescription(exam: Exam, diseases: readonly Disease[]): string {
  const plain = exam.plain.endsWith('。') ? exam.plain : `${exam.plain}。`;
  const used = diseases.length === 1 ? `本站收录的病里，主要用于查${names(diseases, 1)}。` : `常用于查${names(diseases, 3)}${more(diseases, 3)}。`;
  return describe([`${exam.name}：${plain}`, `了解${exam.name}怎么做、能查什么。`], [used],
    [exam.radiation ? '这项检查会用到电离辐射。' : '这项检查不使用电离辐射。'],
    ['医生会结合症状和其他检查结果一起判断。'], ['页面也列出了医生可能搭配安排的检查。']);
}

export const zh: SeoCopy = {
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
