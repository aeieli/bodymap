import { z } from 'zod';
import diseasesJson from '../content/diseases.json';
import examsJson from '../content/exams.json';
import painTypesJson from '../content/pain-types.json';
import symptomsJson from '../content/symptoms.json';
import vitalsJson from '../content/vitals.json';
import { CHAPTER_IDS } from './chapters';
import zhCare from '../content/i18n/zh/care.json';
import { CareProfileSchema, DiseaseCareSchema, orderedCareRoutes, resolveDiseaseCare, type CareProfile } from './care';
import { doctor } from '../i18n/ui/zh/doctor';
import { LANCINATE_FLASH_SEC } from './evaluate';
import { confusableWith, PAIN_GROUPS } from './pain-groups';
import { patternRegions } from './pattern-regions';
import { SEXES } from './sex';
import {
  DURATIONS,
  ONSETS,
  PAIN_LEVEL_MAX,
  REGION_IDS,
  SYMPTOM_GROUPS,
  type Disease,
  type DiseasePain,
  type Exam,
  type PainType,
  type Pattern,
  type Symptom,
  type Vital,
} from './types';

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'ids are lowercase kebab-case');
const seconds = z.number().positive();

export const RegionIdSchema = z.enum(REGION_IDS, {
  error: (issue) => `Unknown RegionId ${JSON.stringify(issue.input)}`,
});

export const ChapterIdSchema = z.enum(CHAPTER_IDS, {
  error: (issue) => `Unknown chapter id ${JSON.stringify(issue.input)}`,
});

const SourceSchema = z.strictObject({
  title: text,
  url: z.url({ protocol: /^https$/ }),
});

export const PatternSchema: z.ZodType<Pattern> = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('steady'), region: RegionIdSchema, level: z.number().min(0).max(1), breatheSec: seconds }),
  z.object({ kind: z.literal('pulse'), region: RegionIdSchema, bpm: z.number().min(20).max(240) }),
  z.object({ kind: z.literal('colic'), region: RegionIdSchema, periodSec: seconds, restRatio: z.number().min(0).lt(1) }),
  z.object({ kind: z.literal('radiate'), path: z.tuple([RegionIdSchema, RegionIdSchema], RegionIdSchema), travelSec: seconds }),
  z.object({
    kind: z.literal('referred'),
    source: RegionIdSchema,
    sourceMesh: text,
    targets: z.array(RegionIdSchema).min(1),
    periodSec: seconds,
  }),
  z.object({ kind: z.literal('migrate'), from: RegionIdSchema, to: RegionIdSchema, durationSec: seconds }),
  z.object({ kind: z.literal('tender'), region: RegionIdSchema }),
  z.object({ kind: z.literal('rebound'), region: RegionIdSchema }),
  z.object({
    kind: z.literal('lancinate'),
    path: z.tuple([RegionIdSchema], RegionIdSchema),
    meanGapSec: z.number().gt(2 * LANCINATE_FLASH_SEC),
  }),
  z.object({ kind: z.literal('squeeze'), region: RegionIdSchema, periodSec: seconds }),
  z.object({ kind: z.literal('burn'), region: RegionIdSchema, flicker: z.number().min(0).max(1) }),
  z.object({ kind: z.literal('spread'), region: RegionIdSchema, periodSec: seconds, maxRadius: z.number().positive() }),
]);

// Lengths keep a finder card to two short lines and a tag to one word group.
export const PLAIN_SHORT_MAX = 6;
export const PLAIN_LINE_MAX = 8;
const plainText = (max: number) => text.max(max, { error: `plain words must be at most ${max} characters` });

export const PainTypeSchema: z.ZodType<PainType> = z
  .object({
    id,
    name: text,
    en: text,
    plain: z.object({ short: plainText(PLAIN_SHORT_MAX), card: z.tuple([plainText(PLAIN_LINE_MAX), plainText(PLAIN_LINE_MAX)]) }),
    pickable: z.number().int().positive().optional(),
    definition: text,
    mechanism: text,
    examples: z.array(text),
    pattern: PatternSchema,
    variants: z.array(z.object({ label: text, pattern: PatternSchema })).min(2).optional(),
    sources: z.array(SourceSchema).min(1),
    review: z.array(text),
  })
  .superRefine((painType, ctx) => {
    const { short, card } = painType.plain;
    [short, ...card].forEach((words, i) => {
      if (words.includes(painType.name)) {
        ctx.addIssue({
          code: 'custom',
          path: ['plain', ...(i === 0 ? ['short'] : ['card', i - 1])],
          message: `plain words must not use the term "${painType.name}" they explain`,
        });
      }
    });
    const shown = JSON.stringify(painType.pattern);
    if (painType.variants && !painType.variants.some((v) => JSON.stringify(v.pattern) === shown)) {
      ctx.addIssue({ code: 'custom', path: ['pattern'], message: 'pattern must be one of the variants so it has a label' });
    }
  });

function msdUrl(edition: 'home' | 'professional') {
  const prefix = `https://www.msdmanuals.cn/${edition}/`;
  return z.url({ protocol: /^https$/ }).startsWith(prefix, { error: `MSD link must start with ${prefix}` }).nullable();
}

export const SymptomSchema: z.ZodType<Symptom> = z.object({
  id,
  name: text,
  aliases: z.array(text),
  group: z.enum(SYMPTOM_GROUPS),
  regions: z.array(RegionIdSchema).min(1),
  painTypes: z.array(id).min(1).optional(),
  msd: msdUrl('home').unwrap().optional(),
  safety: z.object({ redFlags: z.array(text).min(1), sources: z.array(SourceSchema).min(1), review: z.array(text) }).optional(),
});

export const ExamSchema: z.ZodType<Exam> = z.object({
  id,
  name: text,
  plain: text,
  invasive: z.boolean(),
  radiation: z.boolean(),
});

const painLevel = z.number().int().min(0).max(PAIN_LEVEL_MAX);

const PainCourseShape = {
  severity: z
    .object({ min: painLevel, max: painLevel })
    .superRefine(({ min, max }, ctx) => {
      if (min > max) ctx.addIssue({ code: 'custom', message: `severity min ${min} is above max ${max}` });
    }),
  onset: z.enum(ONSETS, { error: (issue) => `Unknown onset ${JSON.stringify(issue.input)}` }),
  duration: z
    .array(z.enum(DURATIONS, { error: (issue) => `Unknown duration ${JSON.stringify(issue.input)}` }))
    .min(1)
    .superRefine((buckets, ctx) => {
      const repeated = buckets.find((bucket, i) => buckets.indexOf(bucket) !== i);
      if (repeated) ctx.addIssue({ code: 'custom', message: `duration "${repeated}" is listed twice` });
    }),
};

export const DiseasePainSchema: z.ZodType<DiseasePain> = z.object({ painType: id, pattern: PatternSchema, ...PainCourseShape });

const diseaseSchema = (profile: CareProfile) => z
  .strictObject({
    id,
    name: text,
    en: text,
    icd11: text.optional(),
    chapter: ChapterIdSchema,
    sex: z.enum(SEXES).optional(),
    regions: z.array(RegionIdSchema).min(1),
    symptoms: z.array(z.strictObject({ symptom: id })).min(1),
    symptomNotes: z.record(id, text),
    signs: z.array(text),
    pain: z.array(DiseasePainSchema),
    course: z.object(PainCourseShape).optional(),
    vitals: z.array(id),
    careRoute: DiseaseCareSchema,
    exams: z.array(id),
    redFlags: z.array(text),
    seeDoctorSoon: z.array(text),
    sources: z.array(SourceSchema).min(1),
    msd: z.object({ consumer: msdUrl('home'), professional: msdUrl('professional') }),
    review: z.array(text),
  })
  .superRefine((disease, ctx) => {
    for (const key of Object.keys(disease.symptomNotes)) {
      if (!disease.symptoms.some((s) => s.symptom === key)) ctx.addIssue({ code: 'custom', path: ['symptomNotes', key], message: 'Unknown linked symptom' });
    }
    if (orderedCareRoutes(disease.careRoute).some((route) => route.urgency === 'emergency') && disease.redFlags.length === 0) {
      ctx.addIssue({ code: 'custom', path: ['redFlags'], message: 'an emergency disease needs red flags' });
    }
    if (disease.pain.length === 0 && !disease.course) {
      ctx.addIssue({ code: 'custom', path: ['course'], message: 'a disease without pain entries needs a course (severity, onset, duration)' });
    }
    if (disease.pain.length > 0 && disease.course) {
      ctx.addIssue({ code: 'custom', path: ['course'], message: 'the course belongs on the pain entries when the disease has them' });
    }
    const own = new Set(disease.regions);
    disease.pain.forEach(({ pattern }, i) => {
      for (const region of patternRegions(pattern)) {
        if (!own.has(region)) {
          ctx.addIssue({ code: 'custom', path: ['pain', i, 'pattern'], message: `pain region "${region}" is not one of the disease's regions` });
        }
      }
    });
  })
  .transform(({ symptomNotes, ...disease }, ctx): Disease => {
    try {
      return { ...disease, symptoms: disease.symptoms.map(({ symptom }) => ({ symptom, note: symptomNotes[symptom] })), ...resolveDiseaseCare(disease.careRoute, profile, doctor.hospitalTeam) };
    } catch (error) {
      ctx.addIssue({ code: 'custom', path: ['careRoute'], message: String(error) });
      return z.NEVER;
    }
  });

const pressureLimits = z.strictObject({ min: z.number().optional(), below: z.number().optional() })
  .refine(({ min, below }) => min !== undefined || below !== undefined, 'Provide a lower or upper limit')
  .refine(({ min, below }) => min === undefined || below === undefined || min < below, 'Empty pressure interval');

const bpThreshold = z.strictObject({
  band: id,
  match: z.enum(['any', 'all']),
  systolic: pressureLimits.optional(),
  diastolic: pressureLimits.optional(),
  showSplit: z.boolean().optional(),
}).refine((t) => t.systolic !== undefined || t.diastolic !== undefined, 'A BP threshold needs at least one limit');

const deviceFields = { name: text, feature: text };
const device = z.union([
  z.strictObject({ ...deviceFields, measurement: z.enum(['direct', 'estimate', 'alert']), notes: text }),
  z.strictObject({ ...deviceFields, measuresDirectly: z.boolean(), notes: text }).transform(({ name, feature, measuresDirectly, notes }) => ({
    name, feature, measurement: measuresDirectly ? 'direct' as const : 'alert' as const, notes,
  })),
]);

export const VitalSchema = z.strictObject({
  id,
  name: text,
  en: text,
  unit: text,
  secondaryUnit: text.optional(),
  seo: z.strictObject({ title: text.optional(), lead: text.optional(), description: text.optional() }).optional(),
  bpRule: z.strictObject({ defaultBand: id, thresholds: z.array(bpThreshold) }).optional(),
  standard: text,
  bands: z
    .array(
      z.strictObject({
        id,
        label: text,
        range: text,
        action: text.optional(),
        severity: z.enum(['low', 'normal', 'elevated', 'high', 'critical']),
        usual: z.boolean().optional(),
        feelings: z.array(text),
        regions: z.array(RegionIdSchema),
      }),
    )
    .min(1),
  notes: z.array(text),
  devices: z.array(device),
  sources: z.array(SourceSchema).min(1),
  review: z.array(text),
}).superRefine((v, ctx) => {
  reportDuplicateIds(v.bands, 'bands', ctx);
  if ((v.id === 'blood-pressure') !== Boolean(v.bpRule)) {
    ctx.addIssue({ code: 'custom', path: ['bpRule'], message: 'Only blood-pressure must have a BP rule' });
  }
  if (v.bpRule) {
    const ids = new Set(v.bands.map((b) => b.id));
    for (const ref of [v.bpRule.defaultBand, ...v.bpRule.thresholds.map((t) => t.band)]) {
      if (ref && !ids.has(ref)) ctx.addIssue({ code: 'custom', path: ['bpRule'], message: `Unknown band id "${ref}"` });
    }
  }
});

export interface Content {
  care: CareProfile;
  painTypes: readonly PainType[];
  symptoms: readonly Symptom[];
  exams: readonly Exam[];
  diseases: readonly Disease[];
  vitals: readonly Vital[];
}

function reportDuplicateIds(items: readonly { id: string }[], collection: string, ctx: z.RefinementCtx): void {
  const seen = new Set<string>();
  items.forEach((item, index) => {
    if (seen.has(item.id)) {
      ctx.addIssue({ code: 'custom', path: [collection, index, 'id'], message: `Duplicate ${collection} id "${item.id}"` });
    }
    seen.add(item.id);
  });
}

const contentSchema = (profile: CareProfile) => z
  .object({
    painTypes: z.array(PainTypeSchema),
    symptoms: z.array(SymptomSchema),
    exams: z.array(ExamSchema),
    diseases: z.array(diseaseSchema(profile)),
    vitals: z.array(VitalSchema),
  })
  .superRefine((content, ctx) => {
    reportDuplicateIds(content.painTypes, 'painTypes', ctx);
    reportDuplicateIds(content.symptoms, 'symptoms', ctx);
    reportDuplicateIds(content.exams, 'exams', ctx);
    reportDuplicateIds(content.diseases, 'diseases', ctx);
    reportDuplicateIds(content.vitals, 'vitals', ctx);
    const pickSlots = new Map<number, string>();
    content.painTypes.forEach((painType, index) => {
      if (painType.pickable === undefined) return;
      const taken = pickSlots.get(painType.pickable);
      if (taken) {
        ctx.addIssue({ code: 'custom', path: ['painTypes', index, 'pickable'], message: `pickable ${painType.pickable} is already "${taken}"` });
      }
      pickSlots.set(painType.pickable, painType.id);
    });
    const grouped: readonly string[] = PAIN_GROUPS.flatMap((g) => g.painTypes);
    content.painTypes.forEach((painType, index) => {
      const groups = grouped.filter((ref) => ref === painType.id).length;
      if (groups !== 1) {
        ctx.addIssue({ code: 'custom', path: ['painTypes', index, 'id'], message: `"${painType.id}" is in ${groups} pain groups, not exactly one` });
      }
      if (confusableWith(painType.id).length === 0) {
        ctx.addIssue({ code: 'custom', path: ['painTypes', index, 'id'], message: `"${painType.id}" has nothing to compare with in CONFUSABLE_SETS` });
      }
    });
    const painKinds = new Map(
      content.painTypes.map((p) => [p.id, new Set([p.pattern.kind, ...(p.variants ?? []).map((v) => v.pattern.kind)])]),
    );
    const symptomIds = new Set(content.symptoms.map((s) => s.id));
    const examIds = new Set(content.exams.map((e) => e.id));
    const vitalIds = new Set(content.vitals.map((v) => v.id));
    const unknown = (path: (string | number)[], what: string, ref: string) =>
      ctx.addIssue({ code: 'custom', path, message: `Unknown ${what} id "${ref}"` });
    content.symptoms.forEach((symptom, index) => {
      symptom.painTypes?.forEach((ref, i) => {
        if (!painKinds.has(ref)) unknown(['symptoms', index, 'painTypes', i], 'pain type', ref);
      });
    });
    content.diseases.forEach((disease, index) => {
      disease.symptoms.forEach(({ symptom }, i) => {
        if (!symptomIds.has(symptom)) unknown(['diseases', index, 'symptoms', i, 'symptom'], 'symptom', symptom);
      });
      disease.exams.forEach((ref, i) => {
        if (!examIds.has(ref)) unknown(['diseases', index, 'exams', i], 'exam', ref);
      });
      disease.pain.forEach(({ painType, pattern }, i) => {
        const kinds = painKinds.get(painType);
        if (!kinds) unknown(['diseases', index, 'pain', i, 'painType'], 'pain type', painType);
        else if (!kinds.has(pattern.kind)) {
          ctx.addIssue({
            code: 'custom',
            path: ['diseases', index, 'pain', i, 'pattern', 'kind'],
            message: `"${painType}" is drawn as ${[...kinds].join(' or ')}, not ${pattern.kind}`,
          });
        }
      });
      disease.vitals.forEach((ref, i) => {
        if (!vitalIds.has(ref)) unknown(['diseases', index, 'vitals', i], 'vital', ref);
      });
    });
    // A pain that sits in one place opens the finder narrowed to that place, which drops every disease without it.
    const onlyRegion = new Map(content.symptoms.filter((s) => s.group === 'pain' && s.regions.length === 1).map((s) => [s.id, s.regions[0]!]));
    content.diseases.forEach((disease, index) => {
      disease.symptoms.forEach(({ symptom }, i) => {
        const region = onlyRegion.get(symptom);
        if (region && !disease.regions.includes(region)) {
          ctx.addIssue({
            code: 'custom',
            path: ['diseases', index, 'symptoms', i, 'symptom'],
            message: `"${symptom}" is only at "${region}", which is not one of the disease's regions`,
          });
        }
      });
    });
    const used = new Set(content.diseases.flatMap((d) => d.symptoms.map((s) => s.symptom)));
    content.symptoms.forEach((symptom, index) => {
      if (!used.has(symptom.id)) {
        ctx.addIssue({ code: 'custom', path: ['symptoms', index, 'id'], message: `Symptom "${symptom.id}" is not used by any disease` });
      }
    });
  });

export function parseContent(raw: unknown, care = CareProfileSchema.parse(zhCare)): Content {
  const result = contentSchema(care).safeParse(raw);
  if (!result.success) throw new Error(`Invalid bodymap content:\n${z.prettifyError(result.error)}`);
  return { ...result.data, care };
}

let base: Content | undefined;

/** The source content (Chinese), parsed once. Other languages: loadContent in src/i18n/content.ts. */
export function loadBaseContent(): Content {
  base ??= parseContent({
    painTypes: painTypesJson,
    symptoms: symptomsJson,
    exams: examsJson,
    diseases: diseasesJson,
    vitals: vitalsJson,
  });
  return base;
}
