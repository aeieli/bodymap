import { describe, expect, it } from 'vitest';
import { suggestion } from './suggest';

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
