import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  OUTPUT,
  readContent,
  readEnglish,
  readOverlay,
  renderMedicalReview,
  renderTranslationReview,
  translationOutput,
  TRANSLATIONS,
} from './medical-review.mjs';

describe('docs/medical-review.md', () => {
  it('matches what the generator produces from the current content', () => {
    expect(readFileSync(OUTPUT, 'utf8')).toBe(renderMedicalReview(readContent(), readEnglish()));
  });

  it.each(TRANSLATIONS)('has an up-to-date $name checklist', (language) => {
    const expected = renderTranslationReview(readContent(), readOverlay(language.code), language);
    expect(readFileSync(translationOutput(language.code), 'utf8')).toBe(expected);
  });
});
