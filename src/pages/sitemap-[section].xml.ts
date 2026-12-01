import type { APIRoute, GetStaticPaths } from 'astro';
import { loadContent } from '../i18n/content';
import { ENABLED_LOCALES, type Locale } from '../i18n/locales';
import { STAMPS } from '../lib/lastmod';
import { sitemapName, urlset } from '../lib/sitemap';
import { SITEMAP_SECTIONS, sitePages, type SitemapSection } from '../lib/site-pages';

export const getStaticPaths: GetStaticPaths = () =>
  ENABLED_LOCALES.flatMap((locale) => SITEMAP_SECTIONS.map((section) => ({ params: { section: sitemapName(locale, section) }, props: { locale, section } })));

export const GET: APIRoute = ({ props }) => {
  const { locale, section } = props as { locale: Locale; section: SitemapSection };
  const pages = sitePages(loadContent(locale), locale).filter((page) => page.section === section);
  return new Response(urlset(pages, STAMPS), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
