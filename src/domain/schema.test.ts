import { describe, expect, it } from 'vitest';
import { loadContent, parseContent } from './schema';

const painType = {
  id: 'radiating-pain',
  zh: '放射痛',
  en: 'Radiating pain',
  definition: '疼痛沿神经传到远处。',
  mechanism: '神经根受压。',
  examples: ['坐骨神经痛'],
  pattern: { kind: 'radiate', path: ['lower-back', 'buttock', 'calf'], travelSec: 2 },
  sources: [{ title: 'NHS: Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' }],
};

const disease = {
  id: 'lumbar-disc-herniation',
  zh: '腰椎间盘突出症',
  en: 'Lumbar disc herniation',
  system: '骨骼肌肉与神经',
  regions: ['lower-back', 'thigh-back'],
  painTypes: ['radiating-pain'],
  vitals: ['heart-rate'],
  signs: ['腿痛重于腰痛'],
  redFlags: ['会阴部发麻'],
  sources: [{ title: 'NHS: Sciatica', url: 'https://www.nhs.uk/conditions/sciatica/' }],
};

const vital = {
  id: 'heart-rate',
  zh: '心率',
  en: 'Heart rate',
  unit: '次/分',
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
  it('parses the shipped seed content with resolvable cross references', () => {
    const content = loadContent();
    expect(content.painTypes.length).toBeGreaterThanOrEqual(2);
    expect(content.diseases.length).toBeGreaterThanOrEqual(2);
    expect(content.vitals.length).toBeGreaterThanOrEqual(2);
  });
});
