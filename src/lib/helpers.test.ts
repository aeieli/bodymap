import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { aliasName, shortName, withoutAside } from './names';
import { normalBand } from './severity';
import { publishers } from './sources';

describe('names', () => {
  it('splits a disease name from its bracketed alias', () => {
    expect(shortName('肾结石（肾绞痛）')).toBe('肾结石');
    expect(aliasName('肾结石（肾绞痛）')).toBe('肾绞痛');
    expect(shortName('高血压')).toBe('高血压');
    expect(aliasName('高血压')).toBeNull();
  });

  it('drops only a trailing aside from a sentence', () => {
    expect(withoutAside('胸口发紧（立即拨打 120）')).toBe('胸口发紧');
    expect(withoutAside('左（侧）胸痛')).toBe('左（侧）胸痛');
  });
});

describe('normalBand', () => {
  it('picks the adult resting heart rate, not the athlete band listed first', () => {
    const heartRate = loadContent('zh').vitals.find((v) => v.id === 'heart-rate')!;
    expect(normalBand(heartRate.bands)?.range).toBe('静息 60–100');
  });
});

describe('publishers', () => {
  it('names each publisher once and folds the MSD editions together', () => {
    expect(
      publishers([
        { title: 'NHS: Kidney stones', url: 'https://www.nhs.uk/a' },
        { title: '默沙东诊疗手册大众版：肾结石', url: 'https://www.msdmanuals.cn/a' },
        { title: '默沙东诊疗手册专业版：尿路结石', url: 'https://www.msdmanuals.cn/b' },
        { title: 'NHS: Sepsis', url: 'https://www.nhs.uk/b' },
      ]),
    ).toEqual(['NHS', '默沙东诊疗手册']);
  });
});
