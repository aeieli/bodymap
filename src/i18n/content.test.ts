import { describe, expect, it } from 'vitest';
import { loadBaseContent } from '../domain/schema';
import { loadContent, localize, overlayFiles, type Overlays } from './content';
import { ENABLED_LOCALES } from './locales';

const base = loadBaseContent();
const english = () => structuredClone(overlayFiles('en')) as { [K in keyof Overlays]: Record<string, Record<string, unknown>> };

describe('localized content', () => {
  it('loads every enabled language with every record translated', () => {
    for (const locale of ENABLED_LOCALES) expect(() => loadContent(locale), locale).not.toThrow();
  });

  it('keeps structure from the source and text from the overlay', () => {
    const en = loadContent('en');
    for (const [i, d] of en.diseases.entries()) {
      const source = base.diseases[i]!;
      expect(d.id).toBe(source.id);
      expect(d.regions).toEqual(source.regions);
      expect(d.pain).toEqual(source.pain);
      expect(d.symptoms.map((s) => s.symptom)).toEqual(source.symptoms.map((s) => s.symptom));
    }
    const hypertension = en.diseases.find((d) => d.id === 'hypertension')!;
    expect(hypertension.name).toMatch(/blood pressure/i);
    expect(JSON.stringify(en.diseases.map(({ review: _, ...d }) => d))).not.toMatch(/[一-鿿]/);
  });

  it('links English readers to the English MSD Manuals', () => {
    const en = loadContent('en');
    const urls = [...en.diseases.flatMap((d) => [d.msd.consumer, d.msd.professional, ...d.sources.map((s) => s.url)]), ...en.symptoms.map((s) => s.msd)];
    expect(urls.filter((u) => u?.includes('msdmanuals.cn'))).toEqual([]);
    expect(urls.filter((u) => u?.includes('msdmanuals.com')).length).toBeGreaterThan(40);
  });

  it('names a missing record, a missing field and an extra id', () => {
    const overlays = english();
    delete overlays.diseases.gerd;
    delete overlays.symptoms.headache!.aliases;
    overlays.exams['no-such-exam'] = { name: 'x', plain: 'y' };
    expect(() => localize(base, 'en', overlays)).toThrow(
      /en\/diseases\/gerd: missing translation[\s\S]*en\/symptoms\/headache: [\s\S]*aliases[\s\S]*en\/exams\/no-such-exam: no source record/,
    );
  });

  it('replaces lists, safety and symptom notes independently of Chinese', () => {
    const o = english();
    const d = o.diseases.hypertension!;
    d.redFlags = ['Local warning'];
    d.signs = [];
    d.seeDoctorSoon = [];
    d.symptomNotes = { 'blurred-vision': 'Local note' };
    d.exams = ['ecg'];
    const unnoted = base.diseases.flatMap((d) => d.symptoms.filter((s) => !s.note).map((s) => ({ disease: d.id, symptom: s.symptom })))[0]!;
    const notes = o.diseases[unnoted.disease]!.symptomNotes as Record<string, string>;
    notes[unnoted.symptom] = 'New local note';
    o['pain-types'].colic!.examples = [];
    o.symptoms.headache!.safety = o.symptoms['llq-pain']!.safety;
    delete o.symptoms['llq-pain']!.safety;
    const local = localize(base, 'en', o);
    expect(local.diseases.find((x) => x.id === 'hypertension')).toMatchObject({
      redFlags: ['Local warning'], signs: [], exams: ['ecg'], seeDoctorSoon: [],
      symptoms: [{ symptom: 'headache', note: undefined }, { symptom: 'blurred-vision', note: 'Local note' }],
    });
    expect(local.diseases.find((d) => d.id === unnoted.disease)!.symptoms.find((s) => s.symptom === unnoted.symptom)?.note).toBe('New local note');
    expect(local.symptoms.find((x) => x.id === 'headache')!.safety).toBeDefined();
    expect(local.symptoms.find((x) => x.id === 'llq-pain')!.safety).toBeUndefined();
    expect(local.painTypes.find((x) => x.id === 'colic')!.examples).toEqual([]);
  });

  it('requires the local care file, disease route, and valid local references', () => {
    const o = english();
    expect(() => localize(base, 'en', o, {})).toThrow(/en\/care/);
    delete o.diseases.hypertension!.careRoute;
    expect(() => localize(base, 'en', o)).toThrow(/careRoute/);
    o.diseases.hypertension!.careRoute = { urgency: 'routine', first: { department: 'general-practice' }, specialties: [{ department: 'missing', access: 'referral' }] };
    expect(() => localize(base, 'en', o)).toThrow(/Unknown department id/);
    o.diseases.hypertension!.careRoute = { urgency: 'routine', first: { service: 'missing' }, specialties: [] };
    o.diseases.gerd!.exams = ['missing'];
    o.diseases.asthma!.symptomNotes = { missing: 'Unlinked symptom' };
    const run = () => localize(base, 'en', o);
    expect(run).toThrow(/Unknown care service/);
    expect(run).toThrow(/Unknown exam id/);
    expect(run).toThrow(/Unknown linked symptom/);
  });

  it('rejects an unavailable department and a family doctor ahead of an emergency', () => {
    const o = english();
    const care = structuredClone(loadContent('en').care);
    o.diseases.hypertension!.careRoute = { urgency: 'routine', first: { department: 'cardiology' }, specialties: [] };
    care.unavailableDepartments.push('cardiology');
    expect(() => localize(base, 'en', o, care)).toThrow(/Unavailable department "cardiology"/);
    o.diseases.stroke!.careRoute = { urgency: 'emergency', first: { service: 'family-doctor' }, specialties: [] };
    expect(() => localize(base, 'en', o)).toThrow(/must send people to the emergency department first/);
  });

  it('requires conditions and validates each route even when another route is valid', () => {
    const o = english();
    const emergency = { condition: 'During an attack', urgency: 'emergency', first: { department: 'emergency' }, specialties: [] };
    const routine = { condition: 'After the attack', urgency: 'routine', first: { service: 'family-doctor' }, specialties: [] };
    const record = o.diseases['gallstones-cholecystitis']!;
    record.careRoute = [routine, emergency];
    const disease = localize(base, 'en', o).diseases.find((d) => d.id === 'gallstones-cholecystitis')!;
    expect(disease.conditionalCare?.map((route) => route.condition)).toEqual([emergency.condition, routine.condition]);
    expect(disease.departments).toEqual(['emergency', 'general-practice']);
    record.careRoute = [emergency, { ...routine, condition: ' ' }];
    expect(() => localize(base, 'en', o)).toThrow(/careRoute\[1\]\.condition/);
    record.careRoute = [emergency, { ...routine, first: { service: 'missing' } }];
    expect(() => localize(base, 'en', o)).toThrow(/Unknown care service "missing"/);
  });

  it('rejects duplicate band ids and references outside the local BP record', () => {
    const o = english();
    const bp = o.vitals['blood-pressure']!;
    const bands = bp.bands as { id: string }[];
    bp.bands = [bands[0], bands[0]];
    bp.bpRule = { defaultBand: 'missing-band', thresholds: [] };
    expect(() => localize(base, 'en', o)).toThrow(/Duplicate bands id/);
    expect(() => localize(base, 'en', o)).toThrow(/Unknown band id "missing-band"/);
  });

  it('rejects a Chinese MSD link in another language', () => {
    const overlays = english();
    (overlays.diseases.hypertension!.msd as Record<string, string>).consumer = 'https://www.msdmanuals.cn/home/x';
    expect(() => localize(base, 'en', overlays)).toThrow(/is not on msdmanuals\.com/);
  });

  it('holds everyday pain words to the language length limit and away from the term', () => {
    const overlays = english();
    const colic = overlays['pain-types'].colic! as { name: string; plain: { short: string; card: string[] } };
    colic.plain.short = 'A very long description of the pain';
    colic.plain.card[0] = `Like ${colic.name}`;
    expect(() => localize(base, 'en', overlays)).toThrow(/plain\.short is over 24 characters[\s\S]*must not use the term/);
  });

  it('rejects an unknown field so a typo cannot hide a missing one', () => {
    const overlays = english();
    overlays.exams.ecg!.plian = 'typo';
    expect(() => localize(base, 'en', overlays)).toThrow(/en\/exams\/ecg/);
  });
});
