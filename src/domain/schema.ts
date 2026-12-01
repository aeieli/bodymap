import { z } from 'zod';
import diseasesJson from '../content/diseases.json';
import painTypesJson from '../content/pain-types.json';
import vitalsJson from '../content/vitals.json';
import { CHAPTER_IDS } from './chapters';
import { LANCINATE_FLASH_SEC } from './evaluate';
import { REGION_IDS, type Disease, type PainType, type Pattern, type Vital } from './types';

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'ids are lowercase kebab-case');
const seconds = z.number().positive();

export const RegionIdSchema = z.enum(REGION_IDS, {
  error: (issue) => `Unknown RegionId ${JSON.stringify(issue.input)}`,
});

export const ChapterIdSchema = z.enum(CHAPTER_IDS, {
  error: (issue) => `Unknown chapter id ${JSON.stringify(issue.input)}`,
});

const SourceSchema = z.object({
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

export const PainTypeSchema: z.ZodType<PainType> = z
  .object({
    id,
    zh: text,
    en: text,
    definition: text,
    mechanism: text,
    examples: z.array(text),
    pattern: PatternSchema,
    variants: z.array(z.object({ label: text, pattern: PatternSchema })).min(2).optional(),
    sources: z.array(SourceSchema).min(1),
    review: z.array(text),
  })
  .superRefine((painType, ctx) => {
    const shown = JSON.stringify(painType.pattern);
    if (painType.variants && !painType.variants.some((v) => JSON.stringify(v.pattern) === shown)) {
      ctx.addIssue({ code: 'custom', path: ['pattern'], message: 'pattern must be one of the variants so it has a label' });
    }
  });

function msdUrl(edition: 'home' | 'professional') {
  const prefix = `https://www.msdmanuals.cn/${edition}/`;
  return z.url({ protocol: /^https$/ }).startsWith(prefix, { error: `MSD link must start with ${prefix}` }).nullable();
}

export const DiseaseSchema: z.ZodType<Disease> = z.object({
  id,
  zh: text,
  en: text,
  icd11: text.optional(),
  chapter: ChapterIdSchema,
  regions: z.array(RegionIdSchema).min(1),
  painTypes: z.array(id),
  vitals: z.array(id),
  signs: z.array(text).min(1),
  redFlags: z.array(text),
  seeDoctorSoon: z.array(text),
  sources: z.array(SourceSchema).min(1),
  msd: z.object({ consumer: msdUrl('home'), professional: msdUrl('professional') }),
  review: z.array(text),
});

export const VitalSchema: z.ZodType<Vital> = z.object({
  id,
  zh: text,
  en: text,
  unit: text,
  standard: text,
  bands: z
    .array(
      z.object({
        label: text,
        range: text,
        severity: z.enum(['low', 'normal', 'elevated', 'high', 'critical']),
        feelings: z.array(text),
        regions: z.array(RegionIdSchema),
      }),
    )
    .min(1),
  notes: z.array(text),
  devices: z.array(
    z.object({ name: text, feature: text, measuresDirectly: z.boolean(), notes: text }),
  ),
  sources: z.array(SourceSchema).min(1),
  review: z.array(text),
});

export interface Content {
  painTypes: readonly PainType[];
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

export const ContentSchema: z.ZodType<Content> = z
  .object({
    painTypes: z.array(PainTypeSchema),
    diseases: z.array(DiseaseSchema),
    vitals: z.array(VitalSchema),
  })
  .superRefine((content, ctx) => {
    reportDuplicateIds(content.painTypes, 'painTypes', ctx);
    reportDuplicateIds(content.diseases, 'diseases', ctx);
    reportDuplicateIds(content.vitals, 'vitals', ctx);
    const painTypeIds = new Set(content.painTypes.map((p) => p.id));
    const vitalIds = new Set(content.vitals.map((v) => v.id));
    content.diseases.forEach((disease, index) => {
      disease.painTypes.forEach((ref, i) => {
        if (!painTypeIds.has(ref)) {
          ctx.addIssue({ code: 'custom', path: ['diseases', index, 'painTypes', i], message: `Unknown pain type id "${ref}"` });
        }
      });
      disease.vitals.forEach((ref, i) => {
        if (!vitalIds.has(ref)) {
          ctx.addIssue({ code: 'custom', path: ['diseases', index, 'vitals', i], message: `Unknown vital id "${ref}"` });
        }
      });
    });
  });

export function parseContent(raw: unknown): Content {
  const result = ContentSchema.safeParse(raw);
  if (!result.success) throw new Error(`Invalid bodymap content:\n${z.prettifyError(result.error)}`);
  return result.data;
}

export function loadContent(): Content {
  return parseContent({ painTypes: painTypesJson, diseases: diseasesJson, vitals: vitalsJson });
}
