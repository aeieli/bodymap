import type { Stamps } from './lastmod';
import { SITEMAP_SECTIONS, type SitemapSection, type SitePage } from './site-pages';
import { SITE } from './structured-data';

// sitemap.xml is an index of one sitemap per page type. A <lastmod> appears only where src/content/lastmod.json has a
// date, so it changes when content changes and never on a rebuild.
const xml = (body: string) => `<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`;

export const sitemapPath = (section: SitemapSection) => `/sitemap-${section}.xml`;

export function urlset(pages: readonly SitePage[], stamps: Stamps): string {
  const urls = pages.map((page) => {
    const date = stamps[page.path]?.date;
    return `  <url><loc>${SITE}${page.path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
  });
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`);
}

export function sitemapIndex(pages: readonly SitePage[], stamps: Stamps): string {
  const entries = SITEMAP_SECTIONS.map((section) => {
    const dates = pages.filter((p) => p.section === section).flatMap((p) => (stamps[p.path] ? [stamps[p.path]!.date] : []));
    const latest = dates.sort().at(-1);
    return `  <sitemap><loc>${SITE}${sitemapPath(section)}</loc>${latest ? `<lastmod>${latest}</lastmod>` : ''}</sitemap>`;
  });
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</sitemapindex>`);
}
