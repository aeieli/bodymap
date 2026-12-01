import { z } from 'zod';

const clip = z.object({
  webm: z.string().startsWith('/clips/'),
  mp4: z.string().startsWith('/clips/'),
  poster: z.string().startsWith('/clips/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  durationSec: z.number().positive(),
});

const still = z.object({
  webp: z.string().startsWith('/clips/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const clipManifestSchema = z.object({
  pain: z.record(z.string(), clip),
  body: z.object({ front: still, back: still, side: still }),
});

export type Clip = z.infer<typeof clip>;
export type Still = z.infer<typeof still>;
export type ClipManifest = z.infer<typeof clipManifestSchema>;

