import { describe, expect, it } from 'vitest';
import { ENABLED_LOCALES } from './locales';
import { suggestion, SUGGESTION_JS, type SuggestInput } from './suggest';

const alternates = { en: 'https://bodymap.safafish.com/pain/colic/', 'zh-CN': 'https://bodymap.safafish.com/zh/pain/colic/', 'x-default': 'https://bodymap.safafish.com/pain/colic/' };

describe('suggestion', () => {
  it('offers the Chinese page to a Chinese browser reading English', () => {
    expect(suggestion({ current: 'en', stored: null, browser: ['zh-CN', 'en'], alternates })).toEqual({ locale: 'zh', href: alternates['zh-CN'] });
  });

  it('offers nothing when the browser language is the page language', () => {
    expect(suggestion({ current: 'zh', stored: null, browser: ['zh-CN'], alternates })).toBeNull();
  });

  it('lets a stored choice win over the browser language', () => {
    expect(suggestion({ current: 'en', stored: 'en', browser: ['zh-CN'], alternates })).toBeNull();
    expect(suggestion({ current: 'zh', stored: 'en', browser: ['zh-CN'], alternates })).toEqual({ locale: 'en', href: alternates.en });
  });

  it('skips unsupported browser languages and uses the next supported one', () => {
    expect(suggestion({ current: 'en', stored: null, browser: ['pt-BR', 'zh-Hans-CN'], alternates })).toEqual({ locale: 'zh', href: alternates['zh-CN'] });
  });

  it('does not treat Traditional Chinese as Simplified', () => {
    expect(suggestion({ current: 'en', stored: null, browser: ['zh-TW'], alternates })).toBeNull();
  });

  it('offers nothing when the page has no version in the wanted language', () => {
    expect(suggestion({ current: 'en', stored: null, browser: ['zh-CN'], alternates: { en: alternates.en } })).toBeNull();
  });

  it('ignores a stored value that is not a site language', () => {
    expect(suggestion({ current: 'en', stored: 'xx', browser: ['zh'], alternates })).toEqual({ locale: 'zh', href: alternates['zh-CN'] });
  });
});

describe('the inline copy of the rule', () => {
  const inline = new Function(`return ${SUGGESTION_JS}`)() as (...args: unknown[]) => unknown;
  const cases: SuggestInput[] = [];
  const storedValues = [null, 'en', 'zh', 'xx'];
  const browsers = [['zh-CN', 'en'], ['zh-CN'], ['en-US'], ['pt-BR', 'zh-Hans-CN'], ['zh-TW'], ['fr-FR'], []];
  const alternateSets: Record<string, string>[] = [alternates, { en: alternates.en }, {}];
  for (const current of ['en', 'zh'] as const) {
    for (const stored of storedValues) {
      for (const browser of browsers) {
        for (const alt of alternateSets) cases.push({ current, stored, browser, alternates: alt });
      }
    }
  }

  it('gives the same answer as suggestion() for every case', () => {
    for (const input of cases) {
      expect(inline(input.current, input.stored, input.browser, input.alternates, ENABLED_LOCALES), JSON.stringify(input)).toEqual(suggestion(input));
    }
  });
});
