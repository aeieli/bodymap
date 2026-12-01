import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES } from '../i18n/locales';
import { byFeeling, departmentLanding, departmentRole, doctorAdvice, examLanding, mergeSigns, symptomLanding, tally } from './landing';

const content = loadContent('zh');
const disease = (id: string) => content.diseases.find((d) => d.id === id)!;
const symptom = (id: string) => content.symptoms.find((s) => s.id === id)!;
const exam = (id: string) => content.exams.find((e) => e.id === id)!;

describe('tally', () => {
  const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const d = (refs: string[]) => ({ ...disease('hypertension'), exams: refs });

  it('ranks by count and keeps item order on ties', () => {
    const result = tally([d(['c', 'b']), d(['c']), d(['a'])], (x) => x.exams, items);
    expect(result.map((t) => [t.item.id, t.count])).toEqual([['c', 2], ['a', 1], ['b', 1]]);
  });

  it('counts a disease once however often it repeats an id, and leaves out the skipped id', () => {
    const result = tally([d(['a', 'a', 'b'])], (x) => x.exams, items, 'b');
    expect(result.map((t) => [t.item.id, t.count])).toEqual([['a', 1]]);
  });
});

describe('mergeSigns', () => {
  it('lists a sign two diseases share once, crediting both', () => {
    const merged = mergeSigns([disease('myocardial-infarction'), disease('copd')], (d) => d.redFlags);
    const shared = merged.filter((s) => s.diseases.length === 2);
    expect(shared.map((s) => s.text)).toEqual(['呼吸非常困难：大口喘气、像被噎住，或说不出话']);
    expect(new Set(merged.map((s) => s.text)).size).toBe(merged.length);
  });
});

describe('departmentRole', () => {
  it('reads the order a disease lists departments in', () => {
    expect(departmentRole(disease('appendicitis'), 'emergency')).toBe('first');
    expect(departmentRole(disease('appendicitis'), 'general-surgery')).toBe('after-emergency');
    expect(departmentRole(disease('gallstones-cholecystitis'), 'gastroenterology')).toBe('alternative');
    expect(departmentRole(disease('kidney-stone'), 'emergency')).toBe('when-severe');
  });
});

describe('landing pages', () => {
  it('put emergencies first and rank departments by how many of the diseases list them', () => {
    const page = symptomLanding(symptom('chest-pain'), content, 'zh');
    expect(page.diseases[0]!.urgency).toBe('emergency');
    const counts = page.departments.map((t) => t.count);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
    expect(page.departments[0]!.count).toBe(Math.max(...page.departments.map((t) => t.count)));
  });

  it('credit every emergency sign on a symptom page to a disease that has the symptom', () => {
    const page = symptomLanding(symptom('chest-pain'), content, 'zh');
    for (const sign of page.emergency) {
      for (const d of sign.diseases) {
        expect(d.redFlags).toContain(sign.text);
        expect(d.symptoms.some((s) => s.symptom === 'chest-pain')).toBe(true);
      }
    }
  });

  it('never list the page symptom among the symptoms seen with it', () => {
    expect(symptomLanding(symptom('headache'), content, 'zh').nearby.some((t) => t.item.id === 'headache')).toBe(false);
  });

  it('cover every disease a department or exam is listed for', () => {
    expect(departmentLanding('urology', content, 'zh').diseases.map((x) => x.disease.id).sort()).toEqual(
      content.diseases.filter((d) => d.departments.includes('urology')).map((d) => d.id).sort(),
    );
    const ecg = examLanding(exam('ecg'), content, 'zh');
    expect(ecg.diseases.length).toBe(content.diseases.filter((d) => d.exams.includes('ecg')).length);
    expect(ecg.alongside.some((t) => t.item.id === 'ecg')).toBe(false);
  });

  it('mark the diseases that do an exam first', () => {
    const page = examLanding(exam('office-bp'), content, 'zh');
    expect(page.diseases.find((x) => x.disease.id === 'hypertension')!.first).toBe(true);
  });
});

describe('doctorAdvice', () => {
  it('gives an exam page the warning signs of the diseases it checks for, each credited', () => {
    const advice = examLanding(exam('gastroscopy'), content, 'zh').doctor;
    if (advice.kind !== 'diseases') throw new Error('gastroscopy checks for diseases on this site');
    expect(advice.emergency.length).toBeGreaterThan(0);
    for (const sign of [...advice.emergency, ...advice.soon]) {
      expect(sign.diseases.length).toBeGreaterThan(0);
      for (const d of sign.diseases) {
        expect(d.exams).toContain('gastroscopy');
        expect([...d.redFlags, ...d.seeDoctorSoon]).toContain(sign.text);
      }
    }
  });

  it('falls back to the general signs on a pain term no disease on the site has', () => {
    const lonely = content.painTypes.filter((p) => (content.index.byPainType.get(p.id) ?? []).length === 0).map((p) => p.id);
    expect(lonely).toContain('phantom-limb-pain');
    for (const id of lonely) expect(doctorAdvice(content.index.byPainType.get(id) ?? [])).toEqual({ kind: 'general' });
  });

  it('keeps an empty emergency list for diseases that give no emergency sign, so the page says so instead of falling back', () => {
    expect(doctorAdvice([disease('ibs')])).toEqual({ kind: 'diseases', emergency: [], soon: mergeSigns([disease('ibs')], (d) => d.seeDoctorSoon) });
  });
});

describe('byFeeling', () => {
  const feelings = (id: string) => symptomLanding(symptom(id), content, 'zh').feelings;
  const groupOf = (id: string, painType: string) => feelings(id).find((g) => g.painType.id === painType)?.diseases.map((d) => d.id);

  it('groups chest pain causes by how the pain feels in the chest', () => {
    expect(groupOf('chest-pain', 'crushing-pain')).toEqual(expect.arrayContaining(['angina', 'myocardial-infarction']));
    expect(groupOf('chest-pain', 'burning-pain')).toEqual(expect.arrayContaining(['gerd', 'myocardial-infarction']));
    expect(groupOf('chest-pain', 'sharp-pain')).toContain('costochondritis');
  });

  it('orders groups by their most urgent disease, as the disease list above them is ordered', () => {
    const page = symptomLanding(symptom('chest-pain'), content, 'zh');
    const firsts = page.feelings.map((g) => page.diseases.indexOf(g.diseases[0]!));
    expect(firsts).toEqual([...firsts].sort((a, b) => a - b));
    expect(page.feelings[0]!.diseases[0]!.urgency).toBe('emergency');
  });

  it('files referred pain where it is felt, not at the organ it comes from', () => {
    expect(groupOf('shoulder-pain', 'referred-pain')).toContain('gallstones-cholecystitis');
    expect(groupOf('chest-pain', 'referred-pain')).toBeUndefined();
    expect(groupOf('epigastric-pain', 'referred-pain')).toBeUndefined();
  });

  it('shows nothing when the pain does not separate causes', () => {
    // One disease with three kinds of pain, and two diseases that hurt the same way.
    expect(feelings('tailbone-pain')).toEqual([]);
    const sameFeel = [disease('knee-osteoarthritis'), disease('gout')];
    expect(byFeeling(symptom('joint-swelling'), sameFeel, content.painTypes)).toEqual([]);
    expect(byFeeling({ ...symptom('joint-pain'), regions: ['knee'] }, sameFeel, content.painTypes)).toEqual([]);
  });

  it('only groups symptoms that are a pain', () => {
    expect(feelings('nausea-vomiting')).toEqual([]);
  });

  it('shows at least two groups whenever it shows any', () => {
    for (const s of content.symptoms) {
      const groups = feelings(s.id);
      if (groups.length > 0) expect(groups.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('symptom safety notes', () => {
  it('put the pregnancy and twisted-ovary signs first in the emergency list of one-sided lower belly pain, in every language', () => {
    for (const locale of ENABLED_LOCALES) {
      const localized = loadContent(locale);
      for (const id of ['llq-pain', 'rlq-pain']) {
        const s = localized.symptoms.find((x) => x.id === id)!;
        const own = s.safety?.redFlags ?? [];
        expect(own.length, `${locale} ${id}`).toBe(2);
        const emergency = symptomLanding(s, localized, locale).emergency;
        expect(emergency.slice(0, own.length)).toEqual(own.map((text) => ({ text, diseases: [] })));
      }
    }
    expect(symptom('llq-pain').safety!.redFlags.join()).toMatch(/宫外孕.*卵巢/);
    const en = loadContent('en').symptoms.find((x) => x.id === 'rlq-pain')!;
    expect(en.safety!.redFlags.join()).toMatch(/pregnant.*emergency department now.*twisted ovary/s);
  });
});
