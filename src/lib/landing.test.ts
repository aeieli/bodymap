import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { departmentLanding, departmentRole, examLanding, mergeSigns, symptomLanding, tally } from './landing';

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
