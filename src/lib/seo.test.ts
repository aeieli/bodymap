import { describe, expect, it } from 'vitest';
import { DEPARTMENT_IDS } from '../domain/departments';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES, LOCALES, type Locale } from '../i18n/locales';
import { departmentLanding, examLanding, symptomLanding } from './landing';
import { shortName } from './names';
import { descriptionFrom } from '../i18n/seo/text';
import { seo, textLength as len } from './seo';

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

  it('ends descriptions with a complete sentence', () => {
    for (const page of pages) {
      expect(page.description, page.id).toMatch(/\p{Sentence_Terminal}$/u);
    }
  });
});

it('can describe readings with no local devices and diseases with no initial exam or local signs', () => {
  for (const locale of ENABLED_LOCALES) {
    const content = loadContent(locale);
    const copy = seo(locale);
    const symptoms = new Map(content.symptoms.map((s) => [s.id, s]));
    const exams = new Map(content.exams.map((e) => [e.id, e]));
    const pains = new Map(content.painTypes.map((p) => [p.id, p]));
    for (const vital of content.vitals) expect(copy.vitalDescription({ ...vital, devices: [] })).toBeTruthy();
    for (const d of content.diseases) {
      expect(copy.diseaseDescription({ ...d, exams: [], signs: [] }, symptoms, exams, pains)).not.toContain('undefined');
    }
  }
});

describe('page copy', () => {
  const zh = pagesFor('zh');
  const en = pagesFor('en');

  it('keeps pain card fragments out of English descriptions', () => {
    for (const page of en) {
      expect(page.description, page.id).not.toMatch(/\bThe pain (?:[A-Z]|press\b)/);
    }
  });

  it('uses one conjunction in the cardiology condition list', () => {
    const text = en.find((p) => p.id === 'department cardiology')!.description;
    const listSentence = text.split(/[.!?]/).find((sentence) => /heart attack/i.test(sentence))!;
    expect(listSentence).toBeDefined();
    expect(listSentence.match(/ and /g)?.length ?? 0).toBeLessThanOrEqual(1);
  });

  it('does not repeat headache in the symptom part of the tension-type headache title', () => {
    for (const [pages, word] of [[en, /\bheadache\b/i], [zh, /头痛/]] as const) {
      const title = pages.find((p) => p.id === 'tension-headache')!.title;
      expect(title.split(/[:：]/)[1] ?? '').not.toMatch(word);
    }
  });

  it('keeps searchable exam and disease aliases in English titles', () => {
    const aliases = {
      'exam gastroscopy': '(upper endoscopy)',
      'exam blood-routine': '(CBC)',
      'exam bone-density-scan': '(DEXA)',
      'exam ctpa': '(CTPA)',
      'exam positional-test': '(Dix-Hallpike test)',
      'lumbar-disc-herniation': '(sciatica)',
    };
    for (const [id, alias] of Object.entries(aliases)) {
      expect(en.find((p) => p.id === id)!.title, id).toContain(alias);
    }
  });

  it('includes an everyday alias in English symptom descriptions', () => {
    expect(en.find((p) => p.id === 'symptom chest-pain')!.description).toContain('chest hurts');
  });

  it('gives chest-pain emergency advice for the symptom itself', () => {
    const english = en.find((p) => p.id === 'symptom chest-pain')!.description;
    const chinese = zh.find((p) => p.id === 'symptom chest-pain')!.description;
    expect(english).toMatch(/if your chest hurts suddenly or the pain lasts, (?:get emergency care right away|call 911)/i);
    expect(chinese).toContain('胸痛突然发作或一直不缓解，请立即拨打 120');
    for (const cause of ['heart attack', 'aortic dissection', 'pulmonary embolism']) expect(english).toContain(cause);
    for (const cause of ['心梗', '主动脉夹层', '肺栓塞']) expect(chinese).toContain(cause);
  });

  it.each([
    { locale: 'zh', pages: zh, action: /(?:出现这种症状时，如有任何危险信号|突然说话含糊时)，请立即拨打 120/ },
    { locale: 'en', pages: en, action: /(?:Get emergency care right away|Call 911) for (?:any warning signs|sudden slurred speech)\./ },
  ] as const)('covers all named emergencies in $locale symptom descriptions', ({ locale, pages, action }) => {
    const { diseases } = loadContent(locale);
    const emergencies = diseases.filter((d) => d.urgency === 'emergency').map((d) => shortName(d.name).toLowerCase());
    for (const { id, description } of pages.filter((p) => p.id.startsWith('symptom ') && p.id !== 'symptom chest-pain')) {
      const named = emergencies.filter((name) => description.toLowerCase().includes(name));
      if (named.length < 2) continue;
      expect(description, id).toMatch(action);
    }
  });

  it('uses doctor names in English department titles where they fit', () => {
    for (const [id, doctor] of Object.entries({ cardiology: 'a cardiologist', gastroenterology: 'a gastroenterologist', neurology: 'a neurologist', ent: 'an ENT doctor' })) {
      expect(en.find((p) => p.id === `department ${id}`)!.title).toContain(`What does ${doctor} treat?`);
    }
  });

  it('describes single-condition symptom pages without repeating the symptom as its own cause', () => {
    const rlq = zh.find((p) => p.id === 'symptom rlq-pain')!;
    expect(rlq.title).toBe('右下腹痛是怎么回事，挂什么科、做什么检查');
    expect(zh.find((p) => p.id === 'symptom tailbone-pain')!.description).toContain('在本站收录的常见病里主要见于尾骨痛');
    expect(en.find((p) => p.id === 'symptom tailbone-pain')!.description).toContain('This guide to tailbone pain explains how it can feel');
    expect(en.find((p) => p.id === 'symptom snoring')!.description).toMatch(/can occur with obstructive sleep apnea/i);
  });

  it('name the disease with a phrase people search', () => {
    expect(zh.find((p) => p.id === 'kidney-stone')!.title).toBe('肾结石（肾绞痛）：侧腰痛一阵一阵，挂什么科、做什么检查');
    expect(en.find((p) => p.id === 'kidney-stone')!.title).toMatch(/^Kidney stones (\(renal colic\))?: .*when to get care$/);
  });

  it('puts emergency care in emergency symptom and disease descriptions', () => {
    for (const id of ['symptom slurred-speech', 'myocardial-infarction']) {
      const english = en.find((p) => p.id === id)!.description;
      const chinese = zh.find((p) => p.id === id)!.description;
      expect(english).toMatch(/Get emergency care right away|Call 911/);
      expect(english).not.toMatch(/Usually seen in|which doctor|seek care in/i);
      expect(chinese).toContain('立即拨打 120');
      expect(chinese).not.toContain('挂');
    }
  });

  it('keeps the everyday Chinese pain title and selects locally listed direct-measurement devices', () => {
    expect(zh.find((p) => p.id === 'colic')!.title).toBe('绞痛是什么感觉：一阵一阵，紧了又松');
    for (const locale of ['zh', 'en'] as const) {
      const bp = loadContent(locale).vitals.find((v) => v.id === 'blood-pressure')!;
      const devices = [
        { name: 'DEMO', measurement: 'direct' as const, feature: 'Reading', notes: 'Fixture' },
        { name: 'HINT', measurement: 'alert' as const, feature: 'Alert', notes: 'Fixture' },
      ];
      const description = seo(locale).vitalDescription({ ...bp, seo: undefined, devices });
      expect(description).toContain('DEMO');
      expect(description).not.toContain('HINT');
    }
  });

  it('selects shorter sentences when longer copy would exceed the limit', () => {
    const lead = 'A short sentence here. '.repeat(5).trimEnd();
    const shorter = 'A short detail fits.';
    const english = descriptionFrom('en', [lead], ['A much longer detail. '.repeat(4), shorter]);
    expect(english).toBe(`${lead} ${shorter}`);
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
