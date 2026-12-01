import { describe, expect, it } from 'vitest';
import { CHAPTER_IDS } from './chapters';
import { loadContent, parseContent } from './schema';

const painType = {
  id: 'radiating-pain',
  zh: '放射痛',
  en: 'Radiating pain',
  definition: '疼痛沿神经传到远处。',
  mechanism: '神经根受压。',
  examples: ['坐骨神经痛'],
  pattern: { kind: 'radiate', path: ['lower-back', 'buttock', 'calf'], travelSec: 2 },
  variants: [
    { label: '腰椎', pattern: { kind: 'radiate', path: ['lower-back', 'buttock', 'calf'], travelSec: 2 } },
    { label: '颈椎', pattern: { kind: 'radiate', path: ['neck', 'shoulder-l', 'arm-l-inner'], travelSec: 2 } },
  ],
  sources: [{ title: 'NHS: Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' }],
  review: [],
};

const disease = {
  id: 'lumbar-disc-herniation',
  zh: '腰椎间盘突出症',
  en: 'Lumbar disc herniation',
  chapter: 'bones-joints-muscles',
  regions: ['lower-back', 'thigh-back'],
  painTypes: ['radiating-pain'],
  vitals: ['heart-rate'],
  signs: ['腿痛重于腰痛'],
  redFlags: ['会阴部发麻'],
  seeDoctorSoon: ['疼痛六周不缓解'],
  sources: [{ title: 'NHS: Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' }],
  msd: {
    consumer: 'https://www.msdmanuals.cn/home/bone-joint-and-muscle-disorders/low-back-and-neck-pain/herniated-disk',
    professional: null as string | null,
  },
  review: ['确认红旗征'],
};

const vital = {
  id: 'heart-rate',
  zh: '心率',
  en: 'Heart rate',
  unit: '次/分',
  standard: '《诊断学》成人静息心率',
  notes: [],
  review: [],
  bands: [{ label: '正常', range: '60–100', severity: 'normal', feelings: [], regions: ['wrist-hand-l'] }],
  devices: [{ name: 'Apple Watch', feature: '心率', measuresDirectly: true, notes: '光学传感器' }],
  sources: [{ title: 'MedlinePlus: Pulse', url: 'https://medlineplus.gov/ency/article/003399.htm' }],
};

const fixture = () => structuredClone({ painTypes: [painType], diseases: [disease], vitals: [vital] });

describe('parseContent', () => {
  it('accepts a valid fixture and returns typed data', () => {
    const content = parseContent(fixture());
    expect(content.painTypes[0]?.pattern).toEqual(painType.pattern);
    expect(content.diseases[0]?.painTypes).toEqual(['radiating-pain']);
    expect(content.vitals[0]?.bands[0]?.severity).toBe('normal');
  });

  it('rejects an unknown RegionId in a disease and names it', () => {
    const raw = fixture();
    raw.diseases[0]!.regions.push('left-pinky');
    expect(() => parseContent(raw)).toThrow(/Unknown RegionId "left-pinky"[\s\S]*diseases\[0\]\.regions\[2\]/);
  });

  it('rejects an unknown RegionId inside a pain pattern path', () => {
    const raw = fixture();
    raw.painTypes[0]!.pattern.path[1] = 'tail';
    expect(() => parseContent(raw)).toThrow(/Unknown RegionId "tail"/);
  });

  it('rejects a disease that references a missing pain type or vital', () => {
    const raw = fixture();
    raw.diseases[0]!.painTypes.push('stabbing-pain');
    raw.diseases[0]!.vitals.push('blood-glucose');
    let message = '';
    try {
      parseContent(raw);
    } catch (error) {
      message = String(error);
    }
    expect(message).toContain('Unknown pain type id "stabbing-pain"');
    expect(message).toContain('Unknown vital id "blood-glucose"');
  });

  it('rejects a radiate path with a single anchor', () => {
    const raw = fixture();
    raw.painTypes[0]!.pattern.path = ['lower-back'];
    expect(() => parseContent(raw)).toThrow(/painTypes\[0\]\.pattern\.path/);
  });

  it('rejects a disease in a chapter that is not in the registry', () => {
    const raw = fixture();
    raw.diseases[0]!.chapter = 'dermatology';
    expect(() => parseContent(raw)).toThrow(/Unknown chapter id "dermatology"[\s\S]*diseases\[0\]\.chapter/);
  });

  it('rejects an MSD link outside its msdmanuals.cn edition', () => {
    const professionalAsConsumer = fixture();
    professionalAsConsumer.diseases[0]!.msd.consumer = 'https://www.msdmanuals.cn/professional/neurologic-disorders/x/y';
    expect(() => parseContent(professionalAsConsumer)).toThrow(/diseases\[0\]\.msd\.consumer/);
    const otherSite = fixture();
    otherSite.diseases[0]!.msd.professional = 'https://www.msdmanuals.com/professional/neurologic-disorders/x/y';
    expect(() => parseContent(otherSite)).toThrow(/diseases\[0\]\.msd\.professional/);
  });

  it('rejects a pain pattern that is not one of its labelled variants', () => {
    const raw = fixture();
    raw.painTypes[0]!.pattern = { kind: 'radiate', path: ['lower-back', 'calf'], travelSec: 2 };
    expect(() => parseContent(raw)).toThrow(/one of the variants[\s\S]*painTypes\[0\]\.pattern/);
  });

  it('rejects duplicate ids and non-https sources', () => {
    const duplicated = fixture();
    duplicated.vitals.push(structuredClone(vital));
    expect(() => parseContent(duplicated)).toThrow(/Duplicate vitals id "heart-rate"/);
    const insecure = fixture();
    insecure.painTypes[0]!.sources[0]!.url = 'http://example.com/';
    expect(() => parseContent(insecure)).toThrow(/painTypes\[0\]\.sources\[0\]\.url/);
  });
});

describe('loadContent', () => {
  const content = loadContent();

  it('parses the shipped content with resolvable cross references', () => {
    expect(content.painTypes.length).toBeGreaterThan(0);
    expect(content.diseases.length).toBeGreaterThan(0);
    expect(content.vitals.length).toBeGreaterThan(0);
  });

  it('files at least one disease under every chapter', () => {
    const empty = CHAPTER_IDS.filter((chapter) => !content.diseases.some((d) => d.chapter === chapter));
    expect(empty).toEqual([]);
  });

  it('shows referred pain from the heart, gallbladder, kidney, appendix, stomach and pancreas', () => {
    const referred = content.painTypes.find((p) => p.id === 'referred-pain');
    const organs = (referred?.variants ?? []).flatMap((v) => (v.pattern.kind === 'referred' ? [v.pattern.sourceMesh] : []));
    expect(organs).toEqual(
      expect.arrayContaining(['left_ventricle', 'gallbladder', 'ureter_L', 'vermiform_appendix', 'stomach', 'pancreas']),
    );
  });
});
