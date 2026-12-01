import { describe, expect, it } from 'vitest';
import { loadContent } from '../i18n/content';
import { STAMPS } from './lastmod';
import { sitemapIndex, urlset } from './sitemap';
import { SITEMAP_SECTIONS, sitePages } from './site-pages';

const pages = sitePages(loadContent('zh'));
const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);

describe('sitemaps', () => {
  it('list every public page once, with a trailing slash, and no dev or 404 page', () => {
    const all = SITEMAP_SECTIONS.flatMap((section) => locs(urlset(pages.filter((p) => p.section === section), STAMPS)));
    expect(new Set(all).size).toBe(all.length);
    expect(all.every((loc) => loc.startsWith('https://bodymap.safafish.com/') && loc.endsWith('/'))).toBe(true);
    expect(all.some((loc) => loc.includes('/dev/') || loc.includes('404'))).toBe(false);
    expect(all).toContain('https://bodymap.safafish.com/symptom/rlq-pain/');
  });

  it('give a lastmod only where the content has a date', () => {
    const xml = urlset([{ path: '/about/', section: 'pages' }, { path: '/disease/gout/', section: 'diseases', source: {} }], { '/disease/gout/': { sha: 'x', date: '2026-11-30' } });
    expect(xml).toContain('<url><loc>https://bodymap.safafish.com/about/</loc></url>');
    expect(xml).toContain('<loc>https://bodymap.safafish.com/disease/gout/</loc><lastmod>2026-11-30</lastmod>');
  });

  it('date each sitemap in the index by its newest page', () => {
    const index = sitemapIndex(
      [
        { path: '/disease/a/', section: 'diseases', source: {} },
        { path: '/disease/b/', section: 'diseases', source: {} },
      ],
      { '/disease/a/': { sha: 'x', date: '2026-10-01' }, '/disease/b/': { sha: 'y', date: '2026-11-02' } },
    );
    expect(index).toContain('<loc>https://bodymap.safafish.com/sitemap-diseases.xml</loc><lastmod>2026-11-02</lastmod>');
    expect(index).toContain('<loc>https://bodymap.safafish.com/sitemap-pages.xml</loc></sitemap>');
  });
});
