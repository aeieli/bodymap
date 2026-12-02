import { z } from 'zod';
import { indexContent, type ContentIndex } from '../domain/content-index';
import { loadBaseContent, type Content } from '../domain/schema';
import type { Disease, Exam, PainType, Source, Symptom, Vital } from '../domain/types';
import { CONTENT_SOURCE_LOCALE, LOCALES, type Locale } from './locales';

// Content in other languages. Chinese in src/content/*.json is the source of every record; each other language has
// src/content/i18n/<code>/<collection>.json, keyed by record id, holding only the text fields. Structure (regions,
// animation patterns, references, urgency) always comes from the source, so a translation can never change what a page
// links to or shows on the body. localize() fails on any missing or extra id, missing field, or list whose length
// differs from the source, so an enabled language cannot ship with a gap.
export const COLLECTIONS = ['diseases', 'symptoms', 'pain-types', 'vitals', 'exams'] as const;
export type Collection = (typeof COLLECTIONS)[number];

const text = z.string().trim().min(1);
const texts = z.array(text);
const https = z.url({ protocol: /^https$/ });
const sources = z.array(z.strictObject({ title: text, url: https })).min(1);

const DiseaseOverlay = z.strictObject({
  name: text,
  symptomNotes: z.record(z.string(), text),
  signs: texts,
  redFlags: texts,
  seeDoctorSoon: texts,
  sources,
  msd: z.strictObject({ consumer: https.nullable(), professional: https.nullable() }),
});
const SymptomOverlay = z.strictObject({
  name: text,
  aliases: texts.min(1),
  msd: https.nullable().optional(),
  safety: z.strictObject({ redFlags: texts, sources }).optional(),
});
const ExamOverlay = z.strictObject({ name: text, plain: text });
const PainTypeOverlay = z.strictObject({
  name: text,
  plain: z.strictObject({ short: text, card: z.tuple([text, text]) }),
  definition: text,
  mechanism: text,
  examples: texts,
  variants: texts.optional(),
  sources,
});
const VitalOverlay = z.strictObject({
  name: text,
  unit: text,
  standard: text,
  bands: z.array(z.strictObject({ label: text, range: text, feelings: texts })),
  notes: texts,
  devices: z.array(z.strictObject({ name: text, feature: text, notes: text })),
  sources,
});

const OVERLAY_SCHEMAS = {
  diseases: DiseaseOverlay,
  symptoms: SymptomOverlay,
  'pain-types': PainTypeOverlay,
  vitals: VitalOverlay,
  exams: ExamOverlay,
} as const;
type Overlay<C extends Collection> = z.infer<(typeof OVERLAY_SCHEMAS)[C]>;
export type Overlays = { [C in Collection]: Readonly<Record<string, unknown>> };

const FILES = import.meta.glob<Record<string, unknown>>('../content/i18n/*/*.json', { eager: true, import: 'default' });

/** The overlay files for a language, by collection; a missing file reads as an empty overlay and fails coverage. */
export function overlayFiles(locale: Locale): Overlays {
  const read = (collection: Collection) => FILES[`../content/i18n/${locale}/${collection}.json`] ?? {};
  return Object.fromEntries(COLLECTIONS.map((c) => [c, read(c)])) as Overlays;
}

class Problems {
  readonly list: string[] = [];
  add(where: string, message: string) {
    this.list.push(`${where}: ${message}`);
  }
  sameLength(where: string, field: string, got: readonly unknown[], want: readonly unknown[]) {
    if (got.length !== want.length) this.add(where, `${field} has ${got.length} items, the source has ${want.length}`);
  }
}

function records<C extends Collection, T extends { id: string }>(
  locale: Locale,
  collection: C,
  base: readonly T[],
  raw: Readonly<Record<string, unknown>>,
  problems: Problems,
): Map<string, Overlay<C>> {
  const ids = new Set(base.map((item) => item.id));
  const parsed = new Map<string, Overlay<C>>();
  for (const id of Object.keys(raw)) if (!ids.has(id)) problems.add(`${locale}/${collection}/${id}`, 'no source record has this id');
  for (const { id } of base) {
    const where = `${locale}/${collection}/${id}`;
    if (!(id in raw)) {
      problems.add(where, 'missing translation');
      continue;
    }
    const result = OVERLAY_SCHEMAS[collection].safeParse(raw[id]);
    if (!result.success) problems.add(where, z.prettifyError(result.error).replace(/\n/g, ' '));
    else parsed.set(id, result.data as Overlay<C>);
  }
  return parsed;
}

const msdHost = (locale: Locale) => (locale === 'zh' ? 'msdmanuals.cn' : 'msdmanuals.com');

function checkLinks(where: string, locale: Locale, urls: readonly (string | null | undefined)[], problems: Problems) {
  for (const url of urls) {
    if (url && /msdmanuals\./.test(url) && !url.includes(`//www.${msdHost(locale)}/`)) problems.add(where, `MSD link ${url} is not on ${msdHost(locale)}`);
  }
}

const linkUrls = (list: readonly Source[]) => list.map((s) => s.url);

function localizeDisease(d: Disease, o: Overlay<'diseases'>, where: string, locale: Locale, problems: Problems): Disease {
  const noted = d.symptoms.filter((s) => s.note).map((s) => s.symptom).sort();
  const got = Object.keys(o.symptomNotes).sort();
  if (noted.join() !== got.join()) problems.add(where, `symptomNotes covers [${got}], the source notes [${noted}]`);
  problems.sameLength(where, 'signs', o.signs, d.signs);
  problems.sameLength(where, 'redFlags', o.redFlags, d.redFlags);
  problems.sameLength(where, 'seeDoctorSoon', o.seeDoctorSoon, d.seeDoctorSoon);
  checkLinks(where, locale, [...linkUrls(o.sources), o.msd.consumer, o.msd.professional], problems);
  return {
    ...d,
    name: o.name,
    symptoms: d.symptoms.map((s) => (s.note ? { ...s, note: o.symptomNotes[s.symptom] ?? s.note } : s)),
    signs: o.signs,
    redFlags: o.redFlags,
    seeDoctorSoon: o.seeDoctorSoon,
    sources: o.sources,
    msd: o.msd,
  };
}

function localizeSymptom(s: Symptom, o: Overlay<'symptoms'>, where: string, locale: Locale, problems: Problems): Symptom {
  if ((s.msd !== undefined) !== (o.msd !== undefined)) problems.add(where, s.msd ? 'msd is missing (null leaves the link out)' : 'msd has no source link to translate');
  checkLinks(where, locale, [o.msd], problems);
  if ((s.safety !== undefined) !== (o.safety !== undefined)) problems.add(where, 'safety must be given exactly when the source has it');
  if (s.safety && o.safety) {
    problems.sameLength(where, 'safety.redFlags', o.safety.redFlags, s.safety.redFlags);
    checkLinks(where, locale, linkUrls(o.safety.sources), problems);
  }
  const { msd: _source, safety, ...rest } = s;
  return {
    ...rest,
    name: o.name,
    aliases: o.aliases,
    ...(o.msd ? { msd: o.msd } : {}),
    ...(safety && o.safety ? { safety: { ...safety, redFlags: o.safety.redFlags, sources: o.safety.sources } } : {}),
  };
}

function localizePainType(p: PainType, o: Overlay<'pain-types'>, where: string, locale: Locale, problems: Problems): PainType {
  const max = LOCALES[locale].plainMax;
  if ([...o.plain.short].length > max.short) problems.add(where, `plain.short is over ${max.short} characters`);
  o.plain.card.forEach((line, i) => {
    if ([...line].length > max.line) problems.add(where, `plain.card[${i}] is over ${max.line} characters`);
  });
  for (const words of [o.plain.short, ...o.plain.card]) {
    if (words.toLowerCase().includes(o.name.toLowerCase())) problems.add(where, `plain words must not use the term "${o.name}" they explain`);
  }
  problems.sameLength(where, 'examples', o.examples, p.examples);
  if ((p.variants === undefined) !== (o.variants === undefined)) problems.add(where, 'variants must be given exactly when the source has them');
  if (p.variants && o.variants) problems.sameLength(where, 'variants', o.variants, p.variants);
  checkLinks(where, locale, linkUrls(o.sources), problems);
  return {
    ...p,
    name: o.name,
    plain: o.plain,
    definition: o.definition,
    mechanism: o.mechanism,
    examples: o.examples,
    ...(p.variants ? { variants: p.variants.map((v, i) => ({ ...v, label: o.variants?.[i] ?? v.label })) } : {}),
    sources: o.sources,
  };
}

function localizeVital(v: Vital, o: Overlay<'vitals'>, where: string, locale: Locale, problems: Problems): Vital {
  problems.sameLength(where, 'bands', o.bands, v.bands);
  v.bands.forEach((band, i) => {
    if (o.bands[i]) problems.sameLength(where, `bands[${i}].feelings`, o.bands[i].feelings, band.feelings);
  });
  problems.sameLength(where, 'notes', o.notes, v.notes);
  problems.sameLength(where, 'devices', o.devices, v.devices);
  checkLinks(where, locale, linkUrls(o.sources), problems);
  return {
    ...v,
    name: o.name,
    unit: o.unit,
    standard: o.standard,
    bands: v.bands.map((band, i) => ({ ...band, ...(o.bands[i] ?? {}) })),
    notes: o.notes,
    devices: v.devices.map((device, i) => ({ ...device, ...(o.devices[i] ?? {}) })),
    sources: o.sources,
  };
}

const localizeExam = (e: Exam, o: Overlay<'exams'>): Exam => ({ ...e, name: o.name, plain: o.plain });

/** The source content with a language's overlays applied. Throws one error naming every gap. */
export function localize(base: Content, locale: Locale, overlays: Overlays): Content {
  if (locale === CONTENT_SOURCE_LOCALE) return base;
  const problems = new Problems();
  const apply = <C extends Collection, T extends { id: string }>(
    collection: C,
    list: readonly T[],
    merge: (item: T, overlay: Overlay<C>, where: string) => T,
  ): T[] => {
    const parsed = records(locale, collection, list, overlays[collection], problems);
    return list.map((item) => {
      const overlay = parsed.get(item.id);
      return overlay ? merge(item, overlay, `${locale}/${collection}/${item.id}`) : item;
    });
  };
  const content: Content = {
    diseases: apply('diseases', base.diseases, (d, o, w) => localizeDisease(d, o, w, locale, problems)),
    symptoms: apply('symptoms', base.symptoms, (s, o, w) => localizeSymptom(s, o, w, locale, problems)),
    painTypes: apply('pain-types', base.painTypes, (p, o, w) => localizePainType(p, o, w, locale, problems)),
    vitals: apply('vitals', base.vitals, (v, o, w) => localizeVital(v, o, w, locale, problems)),
    exams: apply('exams', base.exams, (e, o) => localizeExam(e, o)),
  };
  if (problems.list.length) throw new Error(`Content for ${locale} is incomplete:\n${problems.list.join('\n')}`);
  return content;
}

const cache = new Map<Locale, Content & { index: ContentIndex }>();

/** The site's content in one language, with its reverse index. */
export function loadContent(locale: Locale): Content & { index: ContentIndex } {
  const hit = cache.get(locale);
  if (hit) return hit;
  const content = localize(loadBaseContent(), locale, overlayFiles(locale));
  const loaded = { ...content, index: indexContent(content) };
  cache.set(locale, loaded);
  return loaded;
}
