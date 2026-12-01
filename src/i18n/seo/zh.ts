import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { aliasName, shortName } from '../../lib/names';
import { descriptionFrom, textLength as len } from './text';
import { LOCALES } from '../locales';
import { terms } from '../ui/zh/terms';
import type { SeoCopy } from './types';

const LIMITS = LOCALES.zh;
const DEPARTMENTS = terms.departments;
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
  const name = fits([disease.name, aliasName(disease.name) ?? base], base);
  const symptom = shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name);
  const pain = disease.pain[0] ? painPhrase(symptom, painTypes.get(disease.pain[0].painType)!.plain.short) : null;
  const tail = '，挂什么科、做什么检查';
  const specific = name.includes(symptom) ? [] : [`${name}：${pain ?? symptom}${tail}`, `${name}：${symptom}${tail}`];
  return fits([...specific, `${name}：症状${tail}`, `${name}：挂什么科、做什么检查`, `${name}：症状和检查`], name);
}

function diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map((s) => shortName(symptoms.get(s.symptom)!.name));
  const departments = disease.departments.slice(0, 2).map((d) => DEPARTMENTS[d]).join('或');
  const examNames = disease.exams.slice(0, 3).map((id) => exams.get(id)!.name);
  const urgent = disease.redFlags.length > 0 ? '了解哪些情况需要马上拨打 120。' : '了解什么时候该尽快就医。';
  const sign = disease.signs[0] ? [`${disease.signs[0].replace(/。$/, '')}。`] : [];
  return describe(
    [`${name}常见的症状有${signs.join('、')}。`],
    [`就诊可挂${departments}，常用检查包括${examNames.join('、')}。`, `就诊可挂${departments}，常用检查包括${examNames[0]}。`],
    sign,
    [urgent],
    ['用三维人体查看症状可能出现的位置。'],
  );
}

function painTitle(painType: PainType): string {
  return `${painType.name}是什么感觉`;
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
  if (vital.id === 'heart-rhythm') return '心律与房颤：有哪些症状，怎么监测';
  if (vital.id === 'sleep-breathing') return '睡眠呼吸暂停怎么分级，家用设备能测什么';
  return `${vital.name}多少算正常，家用设备能测什么`;
}

function vitalDescription(vital: Vital): string {
  const leads: Partial<Record<string, string>> = {
    'heart-rhythm': '了解房颤发作时可能有哪些症状，以及家用设备如何帮助发现心律不齐。',
    'sleep-breathing': '了解睡眠呼吸暂停如何划分严重程度，以及夜间和白天可能出现哪些症状。',
  };
  const lead = leads[vital.id] ?? `了解${vital.name}的正常范围，以及数值偏高或偏低时可能出现的症状。`;
  return describe(
    [lead],
    ['用三维人体查看症状可能出现的位置。'],
    ['了解家用设备能测什么，怎样解读读数，以及哪些结果需要到医院进一步检查。'],
  );
}

const names = (diseases: readonly Disease[], n: number) => diseases.slice(0, n).map((d) => shortName(d.name)).join('、');
const more = (diseases: readonly Disease[], shown: number) => (diseases.length > shown ? `等 ${diseases.length} 种病` : '');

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
  const aliases = symptom.aliases.filter((a) => !symptom.name.includes(a)).slice(0, 2);
  const said = aliases.length ? `（也有人说“${aliases.join('”、“')}”）` : '';
  const cause =
    diseases.length === 1
      ? `${symptom.name}${said}在本站收录的常见病里主要见于${names(diseases, 1)}。`
      : `${symptom.name}${said}可能和${names(diseases, 3)}${more(diseases, 3)}有关。`;
  const urgent = diseases.filter((d) => d.urgency === 'emergency');
  const emergency = urgent.length ? [`其中${names(urgent, 2)}可能需要立即就医。`] : [];
  const visit = `一般挂${departments.slice(0, 2).map((d) => DEPARTMENTS[d]).join('或')}。`;
  const when = diseases.some((d) => d.redFlags.length) ? '看哪些情况要马上打 120，医生一般安排哪些检查。' : '看什么时候该尽快去医院，医生一般安排哪些检查。';
  return describe([cause], emergency, [visit], [when], ['用三维人体查看症状可能出现的位置。']);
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
  const instead = id === 'emergency' ? '也列出哪些情况要马上拨打 120。' : '也写明哪些情况别等门诊、直接去急诊。';
  return describe([what], [who], [instead], ['每种病都有详细介绍，包括哪些症状值得尽快就医。']);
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
function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const plain = exam.plain.endsWith('。') ? exam.plain : `${exam.plain}。`;
  const used = diseases.length === 1 ? `本站收录的病里，主要用于查${names(diseases, 1)}。` : `常用于查${names(diseases, 3)}${more(diseases, 3)}。`;
  const where = `多在${departments.slice(0, 2).map((d) => DEPARTMENTS[d]).join('或')}开这项检查。`;
  return describe([`${exam.name}：${plain}`, `了解${exam.name}怎么做、能查什么。`], [used], [where], ['了解检查前要做哪些准备，以及还可能安排哪些检查。']);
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
