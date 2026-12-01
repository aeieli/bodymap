import type { APIRoute, GetStaticPaths } from 'astro';
import type { ChapterId } from '../../domain/chapters';
import { buildSearchIndex } from '../../domain/search';
import { loadContent } from '../../i18n/content';
import { ENABLED_LOCALES, type Locale } from '../../i18n/locales';
import { ui } from '../../i18n/ui';

export const getStaticPaths = (() =>
  ENABLED_LOCALES.map((locale) => ({ params: { locale }, props: { locale } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ locale: Locale }> = ({ props: { locale } }) => {
  const content = loadContent(locale);
  const chapters = ui(locale).terms.chapters;
  return Response.json(buildSearchIndex(content, content.index, (id) => chapters[id as ChapterId], locale));
};
