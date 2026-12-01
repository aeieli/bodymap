// Ownership tags for search engine webmaster tools. Each value comes from a PUBLIC_* environment variable at build time
// (a .env file or the CI environment), so the codes stay out of the repository; an empty variable adds no tag.
// docs/seo.md says where each engine shows its code.
export const VERIFICATION = [
  { engine: '百度搜索资源平台', meta: 'baidu-site-verification', env: 'PUBLIC_BAIDU_SITE_VERIFICATION' },
  { engine: 'Google Search Console', meta: 'google-site-verification', env: 'PUBLIC_GOOGLE_SITE_VERIFICATION' },
  { engine: 'Bing Webmaster Tools', meta: 'msvalidate.01', env: 'PUBLIC_BING_SITE_VERIFICATION' },
  { engine: '搜狗站长平台', meta: 'sogou_site_verification', env: 'PUBLIC_SOGOU_SITE_VERIFICATION' },
  { engine: '360 站长平台', meta: '360-site-verification', env: 'PUBLIC_360_SITE_VERIFICATION' },
] as const;

export function verificationTags(env: Readonly<Record<string, string | boolean | undefined>>): { name: string; content: string }[] {
  return VERIFICATION.flatMap(({ meta, env: key }) => {
    const value = env[key];
    return typeof value === 'string' && value.trim() ? [{ name: meta, content: value.trim() }] : [];
  });
}
