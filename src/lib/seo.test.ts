import { describe, expect, it } from 'vitest';
import { loadContent } from '../domain/schema';
import { clipDescription, DESCRIPTION_MAX, DESCRIPTION_MIN, diseaseDescription, diseaseTitle, painDescription, painTitle, TITLE_MAX, vitalDescription, vitalTitle } from './seo';

const { diseases, painTypes, symptoms, exams, vitals, index } = loadContent();
const symptomById = new Map(symptoms.map((s) => [s.id, s]));
const painById = new Map(painTypes.map((p) => [p.id, p]));
const examById = new Map(exams.map((e) => [e.id, e]));
const len = (text: string) => [...text].length;

const pages = [
  ...diseases.map((d) => ({ id: d.id, title: diseaseTitle(d, symptomById, painById), description: diseaseDescription(d, symptomById, examById, painById) })),
  ...painTypes.map((p) => ({ id: p.id, title: painTitle(p), description: painDescription(p, (index.byPainType.get(p.id) ?? []).map((d) => d.zh)) })),
  ...vitals.map((v) => ({ id: v.id, title: vitalTitle(v), description: vitalDescription(v) })),
];

describe('page titles and descriptions', () => {
  it.each(pages)('$id fits search results', ({ title, description }) => {
    expect(len(title)).toBeLessThanOrEqual(TITLE_MAX);
    expect(len(description)).toBeGreaterThanOrEqual(DESCRIPTION_MIN);
    expect(len(description)).toBeLessThanOrEqual(DESCRIPTION_MAX);
  });

  it('are unique across pages', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });

  it('name the disease with a phrase people search', () => {
    const stone = diseases.find((d) => d.id === 'kidney-stone')!;
    expect(diseaseTitle(stone, symptomById, painById)).toBe('肾结石：侧腰痛一阵一阵，挂什么科、做什么检查');
  });

  it('clip a long description at a full stop when one fits', () => {
    const long = `${'这是第一句话'.repeat(14)}。${'第二句'.repeat(20)}。`;
    const clipped = clipDescription(long);
    expect(clipped.endsWith('。')).toBe(true);
    expect(len(clipped)).toBeLessThanOrEqual(DESCRIPTION_MAX);
  });
});
