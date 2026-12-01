import { describe, expect, it } from 'vitest';
import { rankDiseases } from './finder';
import { loadContent } from '../i18n/content';
import { forSex, parseSex, sexParam } from './sex';

const { diseases } = loadContent('zh');

describe('sex choice', () => {
  it('reads m and f from the URL and nothing else', () => {
    expect(parseSex('f')).toBe('female');
    expect(parseSex('m')).toBe('male');
    expect(parseSex('x')).toBeNull();
    expect(parseSex(null)).toBeNull();
    expect(sexParam('female')).toBe('f');
  });

  it('hides period pain when 男 is chosen and keeps every disease when nothing is chosen', () => {
    const ids = (sex: 'male' | 'female' | null) => forSex(diseases, sex).map((d) => d.id);
    expect(ids('male')).not.toContain('dysmenorrhea');
    expect(ids('female')).toContain('dysmenorrhea');
    expect(ids(null)).toHaveLength(diseases.length);
    expect(ids('male')).toHaveLength(diseases.length - diseases.filter((d) => d.sex === 'female').length);
  });

  it('keeps the finder from offering period pain to a man with lower-belly pain', () => {
    const query = { region: 'suprapubic' as const, painTypes: [], symptoms: [] };
    expect(rankDiseases(forSex(diseases, 'male'), query).map((r) => r.disease.id)).not.toContain('dysmenorrhea');
    expect(rankDiseases(forSex(diseases, 'female'), query).map((r) => r.disease.id)).toContain('dysmenorrhea');
  });
});
