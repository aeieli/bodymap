import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES, LOCALES, localePath } from '../i18n/locales';
import { STAMPS } from './lastmod';
import { sitemapIndex, urlset } from './sitemap';
import { SITEMAP_SECTIONS, sitePages } from './site-pages';

const byLocale = new Map(ENABLED_LOCALES.map((locale) => [locale, sitePages(loadContent(locale), locale)]));
const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);

describe('sitemaps', () => {
  it('list every public page of every language once, with a trailing slash, and no dev or 404 page', () => {
    const all = [...byLocale.values()].flatMap((pages) => SITEMAP_SECTIONS.flatMap((section) => locs(urlset(pages.filter((p) => p.section === section), STAMPS))));
    expect(new Set(all).size).toBe(all.length);
    expect(all.every((loc) => loc.startsWith('https://bodymap.safafish.com/') && loc.endsWith('/'))).toBe(true);
    expect(all.some((loc) => loc.includes('/dev/') || loc.includes('404'))).toBe(false);
    expect(all).toContain('https://bodymap.safafish.com/symptom/rlq-pain/');
    expect(all).toContain('https://bodymap.safafish.com/zh/symptom/rlq-pain/');
  });

  it('link every URL to all its language versions and to x-default, the same set from each side', () => {
    const page = { path: '/zh/pain/colic/', neutral: '/pain/colic/', section: 'pain' as const };
    const xml = urlset([page, { ...page, path: '/pain/colic/' }], {});
    const links = [...xml.matchAll(/<url>(.*?)<\/url>/g)].map((m) => [...m[1]!.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((l) => `${l[1]} ${l[2]}`));
    expect(links[0]).toEqual([
      ...ENABLED_LOCALES.map((code) => `${LOCALES[code].tag} https://bodymap.safafish.com${localePath(code, page.neutral)}`),
      'x-default https://bodymap.safafish.com/pain/colic/',
    ]);
    expect(links[1]).toEqual(links[0]);
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
  });

  it('give a lastmod only where the content has a date', () => {
    const xml = urlset(
      [
        { path: '/about/', neutral: '/about/', section: 'pages' },
        { path: '/disease/gout/', neutral: '/disease/gout/', section: 'diseases', source: {} },
      ],
      { '/disease/gout/': { sha: 'x', date: '2026-11-30' } },
    );
    expect(xml).toMatch(/<url><loc>https:\/\/bodymap\.safafish\.com\/about\/<\/loc><xhtml:link/);
    expect(xml).toContain('<loc>https://bodymap.safafish.com/disease/gout/</loc><lastmod>2026-11-30</lastmod>');
  });

  it('index one sitemap per language and section, dated by its newest page', () => {
    const index = sitemapIndex(
      new Map([
        [
          'zh',
          [
            { path: '/zh/disease/a/', neutral: '/disease/a/', section: 'diseases', source: {} },
            { path: '/zh/disease/b/', neutral: '/disease/b/', section: 'diseases', source: {} },
          ],
        ],
      ]),
      { '/zh/disease/a/': { sha: 'x', date: '2026-10-01' }, '/zh/disease/b/': { sha: 'y', date: '2026-11-02' } },
    );
    expect(index).toContain('<loc>https://bodymap.safafish.com/sitemap-zh-diseases.xml</loc><lastmod>2026-11-02</lastmod>');
    expect(index).toContain('<loc>https://bodymap.safafish.com/sitemap-en-pages.xml</loc></sitemap>');
  });
});
