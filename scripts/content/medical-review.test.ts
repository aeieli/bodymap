import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { OUTPUT, readContent, readEnglish, renderMedicalReview } from './medical-review.mjs';

describe('docs/medical-review.md', () => {
  it('matches what the generator produces from the current content', () => {
    expect(readFileSync(OUTPUT, 'utf8')).toBe(renderMedicalReview(readContent(), readEnglish()));
  });
});
