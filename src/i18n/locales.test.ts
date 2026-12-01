import { describe, expect, it } from 'vitest';
import { alternates, DEFAULT_LOCALE, ENABLED_LOCALES, localePath, localizedPaths, splitLocale } from './locales';

describe('locale registry', () => {
  it('has English as the enabled default at the root, and Simplified Chinese under /zh/', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(ENABLED_LOCALES).toEqual(['en', 'zh']);
    expect(localePath('en', '/pain/colic/')).toBe('/pain/colic/');
    expect(localePath('zh', '/pain/colic/')).toBe('/zh/pain/colic/');
    expect(localePath('zh', '/')).toBe('/zh/');
  });

  it('splits a path back into its language and neutral path', () => {
    expect(splitLocale('/zh/pain/colic/')).toEqual({ locale: 'zh', path: '/pain/colic/' });
    expect(splitLocale('/zh/')).toEqual({ locale: 'zh', path: '/' });
    expect(splitLocale('/pain/colic/')).toEqual({ locale: 'en', path: '/pain/colic/' });
    expect(splitLocale('/fr/pain/')).toEqual({ locale: 'en', path: '/fr/pain/' });
  });

  it('lists every enabled language and x-default -> English as alternates', () => {
    expect(alternates('/find/')).toEqual([
      { hreflang: 'en', path: '/find/' },
      { hreflang: 'zh-CN', path: '/zh/find/' },
      { hreflang: 'x-default', path: '/find/' },
    ]);
  });

  it('round-trips every alternate path to its own language', () => {
    for (const locale of ENABLED_LOCALES) {
      const path = localePath(locale, '/disease/gerd/');
      expect(splitLocale(path)).toEqual({ locale, path: '/disease/gerd/' });
    }
  });

  it('emits one static path per enabled language and item, the default without a lang segment', () => {
    const paths = localizedPaths(() => [{ params: { id: 'a' }, props: {} }, { params: { id: 'b' }, props: {} }]);
    expect(paths.map((p) => [p.params.lang, p.params.id, p.props.locale])).toEqual([
      [undefined, 'a', 'en'],
      [undefined, 'b', 'en'],
      ['zh', 'a', 'zh'],
      ['zh', 'b', 'zh'],
    ]);
  });
});
