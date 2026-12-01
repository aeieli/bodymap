import { describe, expect, it } from 'vitest';
import { DEPARTMENT_IDS } from '../domain/departments';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES, LOCALES, type Locale } from '../i18n/locales';
import { departmentLanding, examLanding, symptomLanding } from './landing';
import { shortName } from './names';
import { clipDescription, seo, textLength as len } from './seo';

function pagesFor(locale: Locale) {
  const content = loadContent(locale);
  const copy = seo(locale);
  const { diseases, painTypes, symptoms, exams, vitals, index } = content;
  const symptomById = new Map(symptoms.map((s) => [s.id, s]));
  const painById = new Map(painTypes.map((p) => [p.id, p]));
  const examById = new Map(exams.map((e) => [e.id, e]));
  return [
    ...diseases.map((d) => ({ id: d.id, title: copy.diseaseTitle(d, symptomById, painById), description: copy.diseaseDescription(d, symptomById, examById, painById) })),
    ...painTypes.map((p) => ({ id: p.id, title: copy.painTitle(p), description: copy.painDescription(p, (index.byPainType.get(p.id) ?? []).map((d) => shortName(d.name))) })),
    ...vitals.map((v) => ({ id: v.id, title: copy.vitalTitle(v), description: copy.vitalDescription(v) })),
    ...symptoms.map((s) => {
      const page = symptomLanding(s, content, locale);
      return { id: `symptom ${s.id}`, title: copy.symptomTitle(s), description: copy.symptomDescription(s, page.diseases, page.departments.map((t) => t.item.id)) };
    }),
    ...DEPARTMENT_IDS.map((id) => {
      const page = departmentLanding(id, content, locale);
      const description = copy.departmentDescription(id, page.diseases.map((x) => x.disease), page.symptoms.map((t) => t.item), page.exams.map((t) => t.item));
      return { id: `department ${id}`, title: copy.departmentTitle(id), description };
    }),
    ...exams.map((e) => {
      const page = examLanding(e, content, locale);
      return { id: `exam ${e.id}`, title: copy.examTitle(e), description: copy.examDescription(e, page.diseases.map((x) => x.disease), page.departments.map((t) => t.item.id)) };
    }),
  ];
}

describe.each(ENABLED_LOCALES)('%s page titles and descriptions', (locale) => {
  const pages = pagesFor(locale);
  const { titleMax, description } = LOCALES[locale];

  it.each(pages)('$id fits search results', ({ title, description: text }) => {
    expect(len(title)).toBeLessThanOrEqual(titleMax);
    expect(len(text)).toBeGreaterThanOrEqual(description.min);
    expect(len(text)).toBeLessThanOrEqual(description.max);
  });

  it('are unique across pages', () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });
});

describe('page copy', () => {
  const zh = pagesFor('zh');
  const en = pagesFor('en');

  it('say so plainly when only one disease leads to a symptom', () => {
    const rlq = zh.find((p) => p.id === 'symptom rlq-pain')!;
    expect(rlq.title).toBe('右下腹痛是怎么回事，挂什么科、做什么检查');
    expect(zh.find((p) => p.id === 'symptom tailbone-pain')!.description).toContain('在本站收录的常见病里主要见于尾骨痛');
    expect(en.find((p) => p.id === 'symptom tailbone-pain')!.description).toMatch(/mainly points to tailbone pain/i);
  });

  it('name the disease with a phrase people search', () => {
    expect(zh.find((p) => p.id === 'kidney-stone')!.title).toBe('肾结石：侧腰痛一阵一阵，挂什么科、做什么检查');
    expect(en.find((p) => p.id === 'kidney-stone')!.title).toMatch(/^Kidney stones: .*which doctor and what tests$/);
  });

  it('clip a long description at a full stop when one fits', () => {
    const long = `${'这是第一句话'.repeat(14)}。${'第二句'.repeat(20)}。`;
    const clipped = clipDescription(long, 'zh');
    expect(clipped.endsWith('。')).toBe(true);
    expect(len(clipped)).toBeLessThanOrEqual(LOCALES.zh.description.max);
    const english = clipDescription(`${'A short sentence here. '.repeat(6)}${'and then a very long tail '.repeat(10)}`, 'en');
    expect(english.endsWith('here.')).toBe(true);
    expect(len(english)).toBeLessThanOrEqual(LOCALES.en.description.max);
  });
});

describe('Chinese condition titles', () => {
  const { diseases, painTypes, symptoms } = loadContent('zh');
  const copy = seo('zh');
  const titles = new Map(
    diseases.map((d) => [d.id, copy.diseaseTitle(d, new Map(symptoms.map((s) => [s.id, s])), new Map(painTypes.map((p) => [p.id, p])))]),
  );

  it('describes the pain only after a symptom that is a pain, and never says 痛 twice in a row', () => {
    for (const [id, title] of titles) {
      const phrase = title.split('：')[1]!.split('，')[0]!;
      expect(phrase, id).not.toMatch(/痛.*痛/);
    }
    expect(titles.get('coccydynia')).toMatch(/：尾巴骨闷闷的痛，/);
  });

  it('keeps a symptom that is not a pain as it is', () => {
    const plain = [...titles.values()].map((t) => t.split('：')[1]!.split('，')[0]!);
    expect(plain.filter((p) => /^(咳嗽|心慌|气短|鼻塞流涕|皮肤和眼白发黄|呼吸有哨音|手脚发麻)./.test(p))).toEqual([]);
  });
});

describe.each(ENABLED_LOCALES)('%s condition titles', (locale) => {
  it('never repeat the condition name as its symptom', () => {
    const { diseases, painTypes, symptoms } = loadContent(locale);
    const copy = seo(locale);
    const symptomById = new Map(symptoms.map((s) => [s.id, s]));
    const painById = new Map(painTypes.map((p) => [p.id, p]));
    for (const d of diseases) {
      const [name, rest = ''] = copy.diseaseTitle(d, symptomById, painById).split(/[：:]\s*/);
      expect(rest.toLowerCase().startsWith(`${name!.toLowerCase()},`) || rest.startsWith(`${name}，`), d.id).toBe(false);
    }
  });
});
