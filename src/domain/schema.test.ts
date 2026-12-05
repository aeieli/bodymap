import { describe, expect, it } from 'vitest';
import { CHAPTER_IDS } from './chapters';
import { DEPARTMENT_IDS } from './departments';
import { parseContent, VitalSchema } from './schema';
import { loadContent } from '../i18n/content';

const painType = {
  id: 'radiating-pain',
  name: '放射痛',
  en: 'Radiating pain',
  plain: { short: '往远处传', card: ['从一处开始', '顺着往下传'] } as { short: string; card: string[] },
  pickable: 2 as number | undefined,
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

const course = { severity: { min: 3, max: 8 }, onset: 'gradual', duration: ['days', 'weeks'] };

const disease = {
  id: 'lumbar-disc-herniation',
  name: '腰椎间盘突出症',
  en: 'Lumbar disc herniation',
  chapter: 'bones-joints-muscles',
  regions: ['lower-back', 'thigh-back'],
  symptomNotes: { 'leg-pain': '腿痛重于腰痛' },
  symptoms: [{ symptom: 'leg-pain' }] as { symptom: string; note?: string }[],
  signs: ['久坐后加重'],
  pain: [{ painType: 'radiating-pain', pattern: { kind: 'radiate', path: ['lower-back', 'thigh-back'], travelSec: 2 }, ...course }] as {
    painType: string;
    pattern: Record<string, unknown>;
    severity?: { min: number; max: number };
    onset?: string;
    duration?: string[];
  }[],
  vitals: ['heart-rate'],
  careRoute: { urgency: 'routine', first: { department: 'orthopedics' }, specialties: [] as { department: string; access: string }[] },
  exams: ['lumbar-mri'],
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
  name: '心率',
  en: 'Heart rate',
  unit: '次/分',
  standard: '《诊断学》成人静息心率',
  notes: [],
  review: [],
  bands: [{ id: 'normal', label: '正常', range: '60–100', severity: 'normal', feelings: [], regions: ['wrist-hand-l'] }],
  devices: [{ name: 'Apple Watch', feature: '心率', measurement: 'direct', notes: '光学传感器' }],
  sources: [{ title: 'MedlinePlus: Pulse', url: 'https://medlineplus.gov/ency/article/003399.htm' }],
};

it('requires a declared device measurement kind', () => {
  const row = { name: 'Device', feature: 'Feature', notes: 'Notes' };
  expect(VitalSchema.safeParse({ ...vital, devices: [{ ...row, measuresDirectly: false }] }).success).toBe(false);
  expect(VitalSchema.parse({ ...vital, devices: [{ ...row, measurement: 'estimate' }] }).devices).toEqual([{ ...row, measurement: 'estimate' }]);
});

const symptom = {
  id: 'leg-pain',
  name: '腿痛',
  aliases: ['腿疼'],
  group: 'pain',
  regions: ['thigh-back'],
  painTypes: ['radiating-pain'],
};

const exam = { id: 'lumbar-mri', name: '腰椎 MRI', plain: '看椎间盘有没有压到神经。', invasive: false, radiation: false };

const fixture = () =>
  structuredClone({ painTypes: [painType], symptoms: [symptom], exams: [exam], diseases: [disease], vitals: [vital] });

function failure(raw: unknown): string {
  try {
    parseContent(raw);
  } catch (error) {
    return String(error);
  }
  return '';
}

describe('parseContent', () => {
  it('accepts a valid fixture and returns typed data', () => {
    const content = parseContent(fixture());
    expect(content.painTypes[0]?.pattern).toEqual(painType.pattern);
    expect(content.diseases[0]?.pain[0]).toEqual(disease.pain[0]);
    expect(content.symptoms[0]?.group).toBe('pain');
    expect(content.vitals[0]?.bands[0]?.severity).toBe('normal');
  });

  it('rejects plain words that lean on the medical term they explain', () => {
    const raw = fixture();
    raw.painTypes[0]!.plain.card[1] = '这就是放射痛';
    expect(() => parseContent(raw)).toThrow(/must not use the term "放射痛"[\s\S]*painTypes\[0\]\.plain\.card\[1\]/);
  });

  it('rejects plain words too long for a finder card or a tag', () => {
    const card = fixture();
    card.painTypes[0]!.plain.card[0] = '从腰部开始一直往下传到脚';
    expect(() => parseContent(card)).toThrow(/at most 8 characters[\s\S]*painTypes\[0\]\.plain\.card\[0\]/);
    const tag = fixture();
    tag.painTypes[0]!.plain.short = '顺着神经往下传';
    expect(() => parseContent(tag)).toThrow(/at most 6 characters[\s\S]*painTypes\[0\]\.plain\.short/);
  });

  it('rejects two pain types that claim the same finder slot', () => {
    const raw = fixture();
    raw.painTypes.push({ ...structuredClone(painType), id: 'referred-pain', name: '牵涉痛', pickable: 2 });
    expect(() => parseContent(raw)).toThrow(/pickable 2 is already "radiating-pain"/);
  });

  it('rejects a pain type the dictionary does not list in exactly one group', () => {
    const raw = fixture();
    raw.painTypes[0]!.id = 'itchy-pain';
    raw.diseases[0]!.pain[0]!.painType = 'itchy-pain';
    raw.symptoms[0]!.painTypes = ['itchy-pain'];
    expect(() => parseContent(raw)).toThrow(/"itchy-pain" is in 0 pain groups/);
  });

  it('accepts a sex-specific disease and rejects a sex it does not know', () => {
    const female = fixture();
    Object.assign(female.diseases[0]!, { sex: 'female' });
    expect(parseContent(female).diseases[0]?.sex).toBe('female');
    const unknown = fixture();
    Object.assign(unknown.diseases[0]!, { sex: 'f' });
    expect(() => parseContent(unknown)).toThrow(/diseases\[0\]\.sex/);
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

  it('rejects a disease or symptom that references a missing pain type or vital', () => {
    const raw = fixture();
    raw.diseases[0]!.pain.push({ painType: 'stabbing-pain', pattern: { kind: 'tender', region: 'thigh-back' }, ...course });
    raw.diseases[0]!.vitals.push('blood-glucose');
    raw.symptoms[0]!.painTypes.push('burning-pain');
    const message = failure(raw);
    expect(message).toContain('Unknown pain type id "stabbing-pain"');
    expect(message).toMatch(/Unknown pain type id "burning-pain"[\s\S]*symptoms\[0\]\.painTypes\[1\]/);
    expect(message).toContain('Unknown vital id "blood-glucose"');
  });

  it('rejects unknown symptom, department and exam ids and names each', () => {
    const symptomRaw = fixture();
    symptomRaw.diseases[0]!.symptoms.push({ symptom: 'hiccups' });
    expect(failure(symptomRaw)).toMatch(/Unknown symptom id "hiccups"[\s\S]*diseases\[0\]\.symptoms\[1\]\.symptom/);
    const departmentRaw = fixture();
    departmentRaw.diseases[0]!.careRoute.specialties.push({ department: 'psychiatry', access: 'direct' });
    expect(failure(departmentRaw)).toMatch(/Unknown department id "psychiatry"[\s\S]*diseases\[0\]\.careRoute\.specialties\[0\]\.department/);
    const examRaw = fixture();
    examRaw.diseases[0]!.exams.push('pet-ct');
    expect(failure(examRaw)).toMatch(/Unknown exam id "pet-ct"[\s\S]*diseases\[0\]\.exams\[1\]/);
  });

  it('requires linked symptoms and accepts a route with no initial exam', () => {
    const raw = fixture();
    raw.diseases[0]!.exams = [];
    expect(failure(raw)).toBe('');
    raw.diseases[0]!.symptoms = [];
    expect(failure(raw)).toContain('diseases[0].symptoms');
  });

  it('rejects a symptom that no disease uses', () => {
    const raw = fixture();
    raw.symptoms.push({ ...symptom, id: 'hiccups', name: '打嗝' });
    expect(failure(raw)).toMatch(/Symptom "hiccups" is not used by any disease[\s\S]*symptoms\[1\]\.id/);
  });

  it("rejects a link to a pain at one place the disease's regions leave out, but not to a symptom that is no pain", () => {
    const pain = fixture();
    pain.diseases[0]!.regions = ['lower-back'];
    pain.diseases[0]!.pain = [];
    Object.assign(pain.diseases[0]!, { course });
    expect(failure(pain)).toMatch(/"leg-pain" is only at "thigh-back", which is not one of the disease's regions[\s\S]*diseases\[0\]\.symptoms\[0\]\.symptom/);
    const general = fixture();
    general.symptoms[0] = { ...symptom, group: 'general', regions: ['calf'] };
    expect(failure(general)).toBe('');
  });

  it('accepts a symptom safety note with red flags and sources, and rejects one without red flags', () => {
    const raw = fixture();
    const safety = { redFlags: ['可能怀孕又一侧下腹痛：马上去急诊'], sources: painType.sources, review: [] };
    Object.assign(raw.symptoms[0]!, { safety });
    expect(parseContent(raw).symptoms[0]?.safety?.redFlags).toEqual(safety.redFlags);
    Object.assign(raw.symptoms[0]!, { safety: { ...safety, redFlags: [] } });
    expect(failure(raw)).toContain('safety');
  });

  it("rejects disease pain drawn outside the disease's own regions", () => {
    const radiate = fixture();
    radiate.diseases[0]!.pain[0]!.pattern.path = ['lower-back', 'buttock', 'thigh-back'];
    expect(failure(radiate)).toMatch(/pain region "buttock" is not one of the disease's regions[\s\S]*diseases\[0\]\.pain\[0\]\.pattern/);
    const tender = fixture();
    tender.diseases[0]!.pain.push({ painType: 'radiating-pain', pattern: { kind: 'tender', region: 'rlq' }, ...course });
    expect(failure(tender)).toContain('pain region "rlq"');
  });

  it('rejects disease pain drawn as a kind its pain type never uses', () => {
    const raw = fixture();
    raw.diseases[0]!.pain[0]!.pattern = { kind: 'tender', region: 'thigh-back' };
    expect(failure(raw)).toMatch(/"radiating-pain" is drawn as radiate, not tender[\s\S]*diseases\[0\]\.pain\[0\]\.pattern\.kind/);
  });

  it('rejects disease pain without a severity, an onset or a duration', () => {
    for (const field of ['severity', 'onset', 'duration'] as const) {
      const raw = fixture();
      delete raw.diseases[0]!.pain[0]![field];
      expect(failure(raw)).toContain(`diseases[0].pain[0].${field}`);
    }
  });

  it('rejects a pain severity whose low end is above its high end', () => {
    const raw = fixture();
    raw.diseases[0]!.pain[0]!.severity = { min: 7, max: 4 };
    expect(failure(raw)).toMatch(/severity min 7 is above max 4[\s\S]*diseases\[0\]\.pain\[0\]\.severity/);
    const equal = fixture();
    equal.diseases[0]!.pain[0]!.severity = { min: 5, max: 5 };
    expect(failure(equal)).toBe('');
  });

  it('rejects a pain severity off the 0-10 scale', () => {
    for (const [severity, end] of [
      [{ min: 3, max: 11 }, 'max'],
      [{ min: -1, max: 4 }, 'min'],
      [{ min: 2.5, max: 4 }, 'min'],
    ] as const) {
      const raw = fixture();
      raw.diseases[0]!.pain[0]!.severity = severity;
      expect(failure(raw)).toContain(`diseases[0].pain[0].severity.${end}`);
    }
    const ends = fixture();
    ends.diseases[0]!.pain[0]!.severity = { min: 0, max: 10 };
    expect(failure(ends)).toBe('');
  });

  it('rejects an empty or repeated duration list and a duration bucket it does not know', () => {
    const empty = fixture();
    empty.diseases[0]!.pain[0]!.duration = [];
    expect(failure(empty)).toContain('diseases[0].pain[0].duration');
    const repeated = fixture();
    repeated.diseases[0]!.pain[0]!.duration = ['days', 'weeks', 'days'];
    expect(failure(repeated)).toMatch(/duration "days" is listed twice[\s\S]*diseases\[0\]\.pain\[0\]\.duration/);
    const unknown = fixture();
    unknown.diseases[0]!.pain[0]!.duration = ['days', 'years'];
    expect(failure(unknown)).toMatch(/Unknown duration "years"[\s\S]*diseases\[0\]\.pain\[0\]\.duration\[1\]/);
  });

  it('needs a disease-level course exactly when the disease has no pain entries', () => {
    const missing = fixture();
    missing.diseases[0]!.pain = [];
    expect(failure(missing)).toMatch(/a disease without pain entries needs a course[\s\S]*diseases\[0\]\.course/);
    const fallback = fixture() as ReturnType<typeof fixture> & { diseases: { course?: unknown }[] };
    fallback.diseases[0]!.pain = [];
    fallback.diseases[0]!.course = course;
    expect(failure(fallback)).toBe('');
    const both = fixture() as ReturnType<typeof fixture> & { diseases: { course?: unknown }[] };
    both.diseases[0]!.course = course;
    expect(failure(both)).toMatch(/the course belongs on the pain entries[\s\S]*diseases\[0\]\.course/);
  });

  it('checks a disease-level course like a pain entry course', () => {
    const raw = fixture() as ReturnType<typeof fixture> & { diseases: { course?: unknown }[] };
    raw.diseases[0]!.pain = [];
    raw.diseases[0]!.course = { severity: { min: 8, max: 3 }, onset: 'slowly', duration: [] };
    const message = failure(raw);
    expect(message).toMatch(/severity min 8 is above max 3[\s\S]*diseases\[0\]\.course\.severity/);
    expect(message).toContain('diseases[0].course.onset');
    expect(message).toContain('diseases[0].course.duration');
  });

  it('rejects an onset it does not know', () => {
    const raw = fixture();
    raw.diseases[0]!.pain[0]!.onset = 'slowly';
    expect(failure(raw)).toMatch(/Unknown onset "slowly"[\s\S]*diseases\[0\]\.pain\[0\]\.onset/);
  });

  it('sends people to the emergency department first exactly when urgency is emergency', () => {
    const emergencyLast = fixture();
    emergencyLast.diseases[0]!.careRoute.urgency = 'emergency';
    emergencyLast.diseases[0]!.careRoute.specialties = [{ department: 'emergency', access: 'direct' }];
    expect(failure(emergencyLast)).toMatch(/urgency "emergency" must send people to the emergency department first/);
    const routineFirst = fixture();
    routineFirst.diseases[0]!.careRoute.first.department = 'emergency';
    expect(failure(routineFirst)).toMatch(/urgency "routine" must not send people/);
    const secondStop = fixture();
    secondStop.diseases[0]!.careRoute.specialties = [{ department: 'emergency', access: 'direct' }];
    expect(failure(secondStop)).toBe('');
  });

  it('rejects an emergency disease without red flags', () => {
    const raw = fixture();
    raw.diseases[0]!.careRoute.urgency = 'emergency';
    raw.diseases[0]!.careRoute.first.department = 'emergency';
    raw.diseases[0]!.redFlags = [];
    expect(failure(raw)).toMatch(/an emergency disease needs red flags[\s\S]*diseases\[0\]\.redFlags/);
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
    duplicated.exams.push(structuredClone(exam));
    expect(failure(duplicated)).toMatch(/Duplicate vitals id "heart-rate"/);
    expect(failure(duplicated)).toMatch(/Duplicate exams id "lumbar-mri"/);
    const insecure = fixture();
    insecure.painTypes[0]!.sources[0]!.url = 'http://example.com/';
    expect(() => parseContent(insecure)).toThrow(/painTypes\[0\]\.sources\[0\]\.url/);
  });
});

describe('loadContent', () => {
  const content = loadContent('zh');

  it('parses the shipped content with resolvable cross references', () => {
    expect(content.painTypes.length).toBeGreaterThan(0);
    expect(content.diseases.length).toBeGreaterThan(0);
    expect(content.vitals.length).toBeGreaterThan(0);
  });

  it('files at least one disease under every chapter', () => {
    const empty = CHAPTER_IDS.filter((chapter) => !content.diseases.some((d) => d.chapter === chapter));
    expect(empty).toEqual([]);
  });

  it('sends at least one disease to every locally available department', () => {
    const unused = DEPARTMENT_IDS.filter((id) => !content.care.unavailableDepartments.includes(id) && !content.diseases.some((d) => d.departments.includes(id)));
    expect(unused).toEqual([]);
  });

  it("draws each disease's pain where that disease hurts, not at the pain type's demonstration spot", () => {
    const pain = (id: string, painType: string) =>
      content.diseases.find((d) => d.id === id)?.pain.find((p) => p.painType === painType)?.pattern;
    expect(pain('gallstones-cholecystitis', 'tenderness')).toEqual({ kind: 'tender', region: 'ruq' });
    expect(pain('gallstones-cholecystitis', 'referred-pain')).toMatchObject({ source: 'ruq', targets: ['shoulder-r', 'upper-back'] });
    expect(pain('appendicitis', 'migratory-shifting-pain')).toMatchObject({ from: 'periumbilical', to: 'rlq' });
    const colic = pain('kidney-stone', 'colic');
    const referred = pain('kidney-stone', 'referred-pain');
    expect(colic?.kind === 'colic' && referred?.kind === 'referred' && referred.source === colic.region).toBe(true);
    expect(referred).toMatchObject({ targets: ['groin'] });
    expect(pain('lumbar-disc-herniation', 'radiating-pain')).toMatchObject({
      path: ['lower-back', 'buttock', 'thigh-back', 'calf', 'ankle-foot'],
    });
  });

  it('shows referred pain from the heart, gallbladder, kidney, appendix, stomach and pancreas', () => {
    const referred = content.painTypes.find((p) => p.id === 'referred-pain');
    const organs = (referred?.variants ?? []).flatMap((v) => (v.pattern.kind === 'referred' ? [v.pattern.sourceMesh] : []));
    expect(organs).toEqual(
      expect.arrayContaining(['left_ventricle', 'gallbladder', 'ureter_L', 'vermiform_appendix', 'stomach', 'pancreas']),
    );
  });
});
