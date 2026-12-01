import { alternates, ENABLED_LOCALES, type Locale } from '../i18n/locales';
import type { Stamps } from './lastmod';
import { SITEMAP_SECTIONS, type SitemapSection, type SitePage } from './site-pages';
import { SITE } from './structured-data';

// sitemap.xml is an index of one sitemap per language and page type. Each URL lists every language version of itself
// (xhtml:link hreflang, x-default to English), as Google asks for sitemaps of multilingual sites. A <lastmod> appears
// only where src/content/lastmod.json has a date, so it changes when content changes and never on a rebuild.
const xml = (body: string) => `<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`;

export const sitemapName = (locale: Locale, section: SitemapSection) => `${locale}-${section}`;
const sitemapPath = (name: string) => `/sitemap-${name}.xml`;

export function urlset(pages: readonly SitePage[], stamps: Stamps): string {
  const urls = pages.map((page) => {
    const date = stamps[page.path]?.date;
    const links = alternates(page.neutral).map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${SITE}${a.path}"/>`);
    return `  <url><loc>${SITE}${page.path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}${links.join('')}</url>`;
  });
  return xml(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>`,
  );
}

/** One entry per language and section, dated by its newest page. */
export function sitemapIndex(pagesByLocale: ReadonlyMap<Locale, readonly SitePage[]>, stamps: Stamps): string {
  const entries = ENABLED_LOCALES.flatMap((locale) =>
    SITEMAP_SECTIONS.map((section) => {
      const pages = (pagesByLocale.get(locale) ?? []).filter((p) => p.section === section);
      const latest = pages.flatMap((p) => (stamps[p.path] ? [stamps[p.path]!.date] : [])).sort().at(-1);
      return `  <sitemap><loc>${SITE}${sitemapPath(sitemapName(locale, section))}</loc>${latest ? `<lastmod>${latest}</lastmod>` : ''}</sitemap>`;
    }),
  );
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</sitemapindex>`);
}
