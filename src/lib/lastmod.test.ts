import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { fingerprint, restamp, STAMPS } from './lastmod';
import { ENABLED_LOCALES } from '../i18n/locales';
import { sitePages } from './site-pages';

const pages = ENABLED_LOCALES.flatMap((locale) => sitePages(loadContent(locale), locale));

describe('src/content/lastmod.json', () => {
  it('matches the current content; run npm run seo:lastmod after a content change', () => {
    expect(restamp(pages, STAMPS, '9999-12-31')).toEqual(STAMPS);
  });
});

describe('restamp', () => {
  const page = { path: '/disease/x/', neutral: '/disease/x/', section: 'diseases' as const, source: { zh: '甲' } };

  it('keeps the date while the content is unchanged and moves it when the content changes', () => {
    const first = restamp([page], {}, '2026-01-01');
    expect(restamp([page], first, '2026-02-01')).toEqual(first);
    expect(restamp([{ ...page, source: { zh: '乙' } }], first, '2026-02-01')['/disease/x/']!.date).toBe('2026-02-01');
  });

  it('ignores reviewer notes, which no page renders', () => {
    expect(fingerprint({ zh: '甲', review: ['a'] })).toBe(fingerprint({ zh: '甲', review: ['b'] }));
  });

  it('stamps only pages with content and drops pages that are gone', () => {
    const stamped = restamp([page, { path: '/about/', neutral: '/about/', section: 'pages' }], { '/gone/': { sha: 'x', date: '2026-01-01' } }, '2026-01-01');
    expect(Object.keys(stamped)).toEqual(['/disease/x/']);
  });
});
