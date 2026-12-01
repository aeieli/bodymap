// Checks the built site in dist/ against the SEO rules in site-rules.mjs and exits 1 on any problem.
import { checkSite } from './site-rules.mjs';

const DIST = new URL('../../dist/', import.meta.url).pathname;
const { problems, pages } = checkSite(DIST, { site: 'https://bodymap.safafish.com' });
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`check:pages found ${problems.length} problems in ${pages} pages`);
  process.exit(1);
}
console.log(`check:pages ok: ${pages} pages`);
