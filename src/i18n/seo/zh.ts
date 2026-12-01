import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { clipDescription, textLength as len } from './text';
import { LOCALES } from '../locales';
import { terms } from '../ui/zh/terms';
import type { SeoCopy } from './types';

const LIMITS = LOCALES.zh;
const DEPARTMENTS = terms.departments;
const clip = (text: string) => clipDescription(text, 'zh');


// How a pain feels only reads after a symptom that is a pain (头痛像刀割, not 咳嗽发酸发沉); a feeling that ends in 痛
// takes the place of the symptom's own 痛 (尾巴骨闷闷的痛, not 尾巴骨痛闷闷的痛).
function painPhrase(symptom: string, pain: string): string | null {
  if (!/痛$/.test(symptom)) return null;
  return /痛$/.test(pain) ? `${symptom.replace(/疼?痛$/, '')}${pain}` : `${symptom}${pain}`;
}

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, painTypes: ReadonlyMap<string, PainType>): string {
  const name = shortName(disease.name);
  const symptom = symptoms.get(disease.symptoms[0]!.symptom)!.name.replace(/（.*）$/, '');
  const pain = disease.pain[0] ? painPhrase(symptom, painTypes.get(disease.pain[0].painType)!.plain.short) : null;
  const tail = '，挂什么科、做什么检查';
  const named = symptom === name;
  const candidates = [pain ? `${name}：${pain}${tail}` : null, named ? null : `${name}：${symptom}${tail}`, `${name}：症状${tail}`, `${name}：挂什么科、做什么检查`];
  return candidates.find((c): c is string => c !== null && len(c) <= LIMITS.titleMax) ?? name;
}

function diseaseDescription(
  disease: Disease,
  symptoms: ReadonlyMap<string, Symptom>,
  exams: ReadonlyMap<string, Exam>,
  painTypes: ReadonlyMap<string, PainType>,
): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map((s) => symptoms.get(s.symptom)!.name.replace(/（.*）$/, ''));
  const departments = disease.departments.slice(0, 2).map((d) => DEPARTMENTS[d]).join('或');
  const examNames = disease.exams.slice(0, 3).map((id) => exams.get(id)!.name).join('、');
  const urgent = disease.redFlags.length > 0 ? '出现哪些情况要马上打 120' : '什么时候该尽快去医院';
  const pain = disease.pain[0] ? `痛起来${painTypes.get(disease.pain[0].painType)!.plain.card.join('，')}。` : '';
  const sign = disease.signs[0] ? `${disease.signs[0].replace(/。$/, '')}。` : '';
  return clip(`${name}常见${signs.join('、')}。${pain}${sign}挂${departments}，常做${examNames}。用三维人体看痛在哪里，以及${urgent}。`);
}

function painTitle(painType: PainType): string {
  const full = `${painType.name}是什么感觉：${painType.plain.card.join('，')}`;
  return len(full) <= LIMITS.titleMax ? full : `${painType.name}是什么感觉`;
}

function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const where = diseaseNames.length ? `常见于${diseaseNames.slice(0, 3).join('、')}。` : '';
  const definition = painType.definition.split('。')[0];
  return clip(`${painType.name}用大白话说就是${painType.plain.card.join('，')}。${definition}。${where}用三维人体动画看它在身体上怎么出现，和容易混的痛有什么不同。`);
}

function vitalTitle(vital: Vital): string {
  return `${vital.name}多少算正常：分段、感觉和家用设备`;
}

function vitalDescription(vital: Vital): string {
  const direct = [...new Set(vital.devices.filter((d) => d.measuresDirectly).map((d) => d.name))].slice(0, 2);
  const tools = direct.length ? `能直接测的有${direct.join('、')}` : '家用设备只能提示，确诊要去医院';
  return clip(
    `${vital.name}怎么分段、多少算正常、偏高偏低时身上会有什么感觉，在三维人体上看感觉出现在哪里。每项只按一个标准分段，中国指南优先。${tools}，手表的读数哪些只能当提示。`,
  );
}

const names = (diseases: readonly Disease[], n: number) => diseases.slice(0, n).map((d) => shortName(d.name)).join('、');
const more = (diseases: readonly Disease[], shown: number) => (diseases.length > shown ? `等 ${diseases.length} 种病` : '');

/** Pads a description that came out short with a line that is true of every landing page. */
function landingDescription(text: string, tail: string): string {
  return clip(len(text) < LIMITS.description.min ? `${text}${tail}` : text);
}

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
  const said = aliases.length ? `，也有人说${aliases.join('、')}，` : '';
  const cause =
    diseases.length === 1
      ? `${symptom.name}${said}在本站收录的常见病里主要见于${names(diseases, 1)}。`
      : `${symptom.name}${said}可能和${names(diseases, 3)}${more(diseases, 3)}有关。`;
  const urgent = diseases.filter((d) => d.urgency === 'emergency');
  const emergency = urgent.length ? `其中${names(urgent, 2)}可能要立即急诊。` : '';
  const visit = `一般挂${departments.slice(0, 2).map((d) => DEPARTMENTS[d]).join('或')}。`;
  const when = diseases.some((d) => d.redFlags.length) ? '看哪些情况要马上打 120，医生一般安排哪些检查。' : '看什么时候该尽快去医院，医生一般安排哪些检查。';
  return landingDescription(`${cause}${emergency}${visit}${when}`, '用三维人体看它在身上的位置。');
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
    diseases.length === 1 ? `本站收录的常见病里，挂${name}的主要是${names(diseases, 1)}。` : `${name}常看${names(diseases, 4)}${more(diseases, 4)}。`;
  const who = `这些病常见${symptoms.slice(0, 3).map((s) => s.name).join('、')}，常做${exams.slice(0, 3).map((e) => e.name).join('、')}。`;
  const instead = id === 'emergency' ? '也列出哪些情况要马上拨打 120。' : '也写明哪些情况别等门诊、直接去急诊。';
  return landingDescription(`${what}${who}${instead}`, '每种病都链到它的详细页面。');
}

function examHeading(exam: Exam): string {
  return `${exam.name}是查什么的`;
}

function examTitle(exam: Exam): string {
  const full = `${examHeading(exam)}：怎么做、能查哪些病`;
  return len(full) <= LIMITS.titleMax ? full : examHeading(exam);
}

// Only diseases name an exam, so the description says which diseases it is for and never ties it to a symptom.
function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const plain = exam.plain.endsWith('。') ? exam.plain : `${exam.plain}。`;
  const body = `${exam.invasive ? '器械要进入身体。' : ''}${exam.radiation ? '有少量辐射。' : ''}`;
  const used = diseases.length === 1 ? `本站收录的病里，主要用于查${names(diseases, 1)}。` : `常用于查${names(diseases, 3)}${more(diseases, 3)}。`;
  const where = `多在${departments.slice(0, 2).map((d) => DEPARTMENTS[d]).join('或')}开这项检查。`;
  return landingDescription(`${exam.name}：${plain}${body}${used}${where}`, '页面里写明做之前要知道什么、常和哪些检查一起做。');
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
