import { DEPARTMENT_ZH } from '../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../domain/types';
import { shortName } from './names';

export const SITE_NAME = '身体信号图鉴';
export const TITLE_MAX = 30;
export const DESCRIPTION_MIN = 70;
export const DESCRIPTION_MAX = 120;

// Search engines show about thirty Chinese characters of a title; the site name is the fixed suffix.
export function fullTitle(head: string): string {
  return head === SITE_NAME ? SITE_NAME : `${head} · ${SITE_NAME}`;
}

/** Clips a description to the length search results show, ending on a full stop where one fits. */
export function clipDescription(text: string): string {
  if ([...text].length <= DESCRIPTION_MAX) return text;
  const head = [...text].slice(0, DESCRIPTION_MAX).join('');
  const stop = head.lastIndexOf('。');
  return stop >= DESCRIPTION_MIN ? head.slice(0, stop + 1) : `${[...head].slice(0, DESCRIPTION_MAX - 1).join('')}…`;
}

const len = (text: string) => [...text].length;

export function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, painTypes: ReadonlyMap<string, PainType>): string {
  const name = shortName(disease.zh);
  const symptom = symptoms.get(disease.symptoms[0]!.symptom)!.zh.replace(/（.*）$/, '');
  const pain = disease.pain[0] ? painTypes.get(disease.pain[0].painType)!.plain.short : null;
  const tail = '，挂什么科、做什么检查';
  const candidates = [pain ? `${name}：${symptom}${pain}${tail}` : null, `${name}：${symptom}${tail}`, `${name}：挂什么科、做什么检查`];
  return candidates.find((c): c is string => c !== null && len(c) <= TITLE_MAX) ?? name;
}

export function diseaseDescription(
  disease: Disease,
  symptoms: ReadonlyMap<string, Symptom>,
  exams: ReadonlyMap<string, Exam>,
  painTypes: ReadonlyMap<string, PainType>,
): string {
  const name = shortName(disease.zh);
  const signs = disease.symptoms.slice(0, 3).map((s) => symptoms.get(s.symptom)!.zh.replace(/（.*）$/, ''));
  const departments = disease.departments.slice(0, 2).map((d) => DEPARTMENT_ZH[d]).join('或');
  const examNames = disease.exams.slice(0, 3).map((id) => exams.get(id)!.zh).join('、');
  const urgent = disease.redFlags.length > 0 ? '出现哪些情况要马上打 120' : '什么时候该尽快去医院';
  const pain = disease.pain[0] ? `痛起来${painTypes.get(disease.pain[0].painType)!.plain.card.join('，')}。` : '';
  const sign = disease.signs[0] ? `${disease.signs[0].replace(/。$/, '')}。` : '';
  return clipDescription(`${name}常见${signs.join('、')}。${pain}${sign}挂${departments}，常做${examNames}。用三维人体看痛在哪里，以及${urgent}。`);
}

export function painTitle(painType: PainType): string {
  const full = `${painType.zh}是什么感觉：${painType.plain.card.join('，')}`;
  return len(full) <= TITLE_MAX ? full : `${painType.zh}是什么感觉`;
}

export function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const where = diseaseNames.length ? `常见于${diseaseNames.slice(0, 3).join('、')}。` : '';
  const definition = painType.definition.split('。')[0];
  return clipDescription(`${painType.zh}用大白话说就是${painType.plain.card.join('，')}。${definition}。${where}用三维人体动画看它在身体上怎么出现，和容易混的痛有什么不同。`);
}

export function vitalTitle(vital: Vital): string {
  return `${vital.zh}多少算正常：分段、感觉和家用设备`;
}

export function vitalDescription(vital: Vital): string {
  const direct = [...new Set(vital.devices.filter((d) => d.measuresDirectly).map((d) => d.name))].slice(0, 2);
  const tools = direct.length ? `能直接测的有${direct.join('、')}` : '家用设备只能提示，确诊要去医院';
  return clipDescription(
    `${vital.zh}怎么分段、多少算正常、偏高偏低时身上会有什么感觉，在三维人体上看感觉出现在哪里。每项只按一个标准分段，中国指南优先。${tools}，手表的读数哪些只能当提示。`,
  );
}
