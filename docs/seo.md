# Search engines

This page lists what the site does for Baidu, Google, Bing, Sogou, and 360, and what the site owner must do after the first deploy.

## Languages

English is the default language and lives at the root (`/`, `/disease/gerd/`). Simplified Chinese lives under `/zh/` (`/zh/`, `/zh/disease/gerd/`). The language registry in `src/i18n/locales.ts` lists both and reserves `fr`, `es`, `de`, `ja` and `ko`; `docs/i18n.md` explains how a language is added.

- Every page sets `<html lang>` (`en` or `zh-CN`), a canonical URL in its own language, and `<link rel="alternate" hreflang>` to every language version plus `x-default`, which points to English. Each version names the others, so the links are symmetric. `og:locale` and `og:locale:alternate` follow the same languages.
- Nothing redirects by browser language. A reader whose stored choice or browser language differs from the page's language sees a bar at the top, written in their language, that links to the same page in that language. Following the link or closing the bar stores the choice in `localStorage` (`safafish_lang`), the same key and behavior as safafish.com. Search engine crawlers get the page as built.
- The header has a language menu that links to the same page in each language.
- Baidu serves Chinese readers, so the Baidu push sends only `/zh/` URLs. Google, Bing, Sogou and 360 get the sitemap index, which lists both languages.
- Share images are rendered once, with Chinese text, and both languages use them for now. Rendering them per language is part of Stage 9.

## What is in place

### Pages people search for

Most searches are questions: 右下腹痛是什么原因, 头晕挂什么科, CT平扫查什么. Each kind of question has its own page type, built as static HTML so that a crawler that runs no JavaScript still reads the whole page.

| Path | Pages | Answers | Built from |
|---|---|---|---|
| `/symptom/<id>/` | 70 | 右下腹痛是怎么回事, 挂什么科, 做什么检查 | `src/pages/symptom/[id].astro` |
| `/department/<id>/` | 23 | 消化内科看什么病 | `src/pages/department/[id].astro` |
| `/exam/<id>/` | 56 | 胃镜是查什么的 | `src/pages/exam/[id].astro` |
| `/disease/<id>/` | 47 | 肾结石：侧腰痛一阵一阵，挂什么科、做什么检查 | `src/pages/disease/[id].astro` |
| `/pain/<id>/` | 26 | 绞痛是什么感觉 | `src/pages/pain/[id].astro` |
| `/vital/<id>/` | 10 | 血压多少算正常 | `src/pages/vital/[id].astro` |

The symptom, department, and exam pages are built from the disease records. `src/lib/landing.ts` derives what each page shows: the related diseases (emergencies first), the departments ranked by how many of those diseases list them, the exams, and the merged emergency signs with the disease each sign comes from. When only one disease leads to a page, the page says so and says that other causes are not covered. Nothing is written for these pages by hand, so they cannot drift from the disease pages. The one exception is a symptom's `safety` field: emergency signs for causes the site has no disease for, such as ectopic pregnancy behind one-sided lower belly pain. They lead the symptom page's emergency list without a disease name, and the page cites their sources.

A pain symptom page also groups its diseases by how the pain feels where the symptom is (`byFeeling`), using the pain type each disease record gives there, so 像火烧的胸痛 and 压着闷的胸痛 each name their causes. The group shows only when it separates causes: at least two feelings and at least two diseases. Exam and pain pages show when to see a doctor (`doctorAdvice`): the merged warning signs of their diseases, or, for a pain term no disease on the site has, the general signs in `src/i18n/ui/<language>/doctor.ts`. A pain page's comparison heading names the term and its nearest confusable term (放射痛和牵涉痛的区别).

`/symptoms/`, `/departments/`, and `/exams/` list every page of their type. The footer links all three, so every public page is at most three clicks from the home page. `npm run check:pages` enforces that limit.

### Titles and descriptions

`src/i18n/seo/<language>.ts` builds every title and description from the content, in that language. The limits are per language in `src/i18n/locales.ts`. A Chinese title is at most 30 characters before the ` · 身体信号图鉴` suffix, because Baidu cuts longer titles, and a Chinese description is 70 to 120 characters. An English title is at most 60 characters before ` · BodyMap`, and an English description is 110 to 160 characters. `src/lib/seo.test.ts` checks the lengths in every language and that no two pages of one language share a title or a description.

### Structured data

`src/lib/structured-data.ts` builds one JSON-LD `@graph` per page. `src/layouts/Layout.astro` assembles it from the page's `crumbs` and `schema` props and passes it to `src/components/Seo.astro`.

| Page | Nodes |
|---|---|
| Home | `WebPage`, `WebSite` with a `SearchAction` on `/find/?q={search_term_string}`, `Organization` (身体信号图鉴, parent Safafish) |
| Disease | `MedicalWebPage` about a `MedicalCondition`: `alternateName`, `code` (ICD-11 `MedicalCode`), `signOrSymptom`, `typicalTest`, `relevantSpecialty`, and `citation` from the sources |
| Symptom | `MedicalWebPage` about a `MedicalSymptom`: `alternateName` from the aliases, `associatedAnatomy`, `relevantSpecialty` |
| Exam | `MedicalWebPage` about a `MedicalTest`: `usedToDiagnose`, `relevantSpecialty` |
| Department | `MedicalWebPage` with `specialty` and the diseases it covers |
| Pain and vital | `MedicalWebPage` with `citation` |
| Directories | `CollectionPage`; `/about/` is an `AboutPage` |

Every page except the home page also has a `BreadcrumbList` that matches its visible trail. Content pages carry `dateModified`. `lastReviewed` and `reviewedBy` appear only on pages a clinician has reviewed, so no page claims a review that did not happen.

Departments map to schema.org `MedicalSpecialty` values in `SPECIALTY`. 疼痛科 and 眼科 have no matching value and are left out. `src/lib/structured-data.test.ts` validates every shape against a schema written from the schema.org definitions.

`/find/?q=` runs the site search from `src/domain/search.ts`. A symptom opens the finder on that symptom, a disease or pain term opens its page, and a query that matches nothing opens step 1 with a note.

### Sitemaps, robots, and dates

`/sitemap.xml` is an index of one sitemap per language and page type: `sitemap-en-pages.xml`, `sitemap-en-diseases.xml` and so on, then `sitemap-zh-pages.xml` and the other Chinese ones. Page types are pages, diseases, symptoms, departments, exams, pain, and vitals. They list 484 URLs (242 per language), each once and with a trailing slash, and each `<url>` carries `xhtml:link` alternates for every language version and `x-default`. `/dev/` pages and the 404 page are not listed. `public/robots.txt` disallows `/dev/` and names the sitemap index.

A `<lastmod>` changes only when the content a page shows changes. `src/content/lastmod.json` stores, per content page, a fingerprint of that content and the date it last changed. A rebuild or a layout change moves no date. Directory pages and the home page have no `<lastmod>`.

After you change anything in `src/content/`, run:

```sh
npm run seo:lastmod
```

The script gives today's date to every page whose content changed. `src/lib/lastmod.test.ts` fails until you run it. The same date appears on each page as 最后更新 and in its JSON-LD as `dateModified`.

### Trust signals

Each content page shows its sources, its last update date, and the line 本页内容尚待医生审核. `/about/` says who makes the site, how the content is written and checked, the disclaimer, and the contact address.

When a clinician reviews a page, add an entry to `src/content/reviews.json`:

```json
[{ "path": "/disease/gout/", "name": "王某某", "credential": "主治医师，某某医院风湿免疫科", "date": "2026-12-20" }]
```

The page then shows the reviewer instead of the "not yet reviewed" line, and its JSON-LD gains `reviewedBy` and `lastReviewed`. Run `npm run seo:lastmod` afterwards, because a review changes the page.

### Share images and icons

Each language has 1200×630 disease and symptom share cards rendered by the site's 3D viewer. The cards show a body framed around the relevant regions, with the title in large type. English cards live in `public/og/en/`. Chinese cards keep their existing paths in `public/og/`. Other pages use their language's `site.webp`. Until the English cards have been generated, English pages fall back to existing Chinese cards. Every WebP must fit the 120 KB budget in `src/lib/og.ts`.

`public/favicon.ico` (16, 32, and 48 px), `public/favicon.svg`, `public/apple-touch-icon.png` (180 px), and `public/icon-300.png` (300 px, for WeChat and the `Organization` logo) come from the same run.

To rebuild them after a content change or a change to `src/pages/dev/og.astro`, run:

```sh
npm run og:build
```

The script builds the site, serves it on a free port, draws each card on `/dev/og/` in headless Chrome at 2×, scales it down, and replaces `public/og/` only when every card fits the budget. Run the site build again after generating cards so the new files and share URLs are included in `dist/`. `scripts/og/og.test.ts` requires the site card and every disease and symptom card in both languages. Rerun the renderer whenever names, symptoms, or departments change to keep the text current.

WeChat ignores `og:image` for links pasted into a chat. It uses the image in some other places, such as link cards from the official account editor.

### Page checks

`npm run check:pages` reads every page in `dist/` and fails on:

- a title or description outside its language's limits (Chinese: title 30, description 70 to 120; English: title 60, description 110 to 160)
- two pages of one language with the same title or the same description
- an `<html lang>` that is not the page's language
- hreflang links that are not exactly every language version plus `x-default`, one that points to a page that was not built, or a version that does not link back
- a link from one language's page to another language's page, except the language menu (links with `hreflang`)
- a missing canonical link, or one that is not the page's own URL
- missing JSON-LD, JSON-LD that does not parse, a page node whose `url` is not the canonical URL, a page without a `BreadcrumbList`, or a home page without `WebSite` and `Organization`
- zero or several `h1` elements, or headings that skip a level
- a public page missing from the sitemaps, a `/dev/` page in them, or a URL listed twice
- a public page that no other public page of its language links to, or one more than three clicks from its language's home page
- an internal link to a page or file that was not built
- an image without an `alt` attribute
- a share image that was not built, or a missing share tag
- a `/dev/` page without `noindex`

`scripts/seo/site-rules.test.ts` builds a small site that passes, then breaks it once for each rule and checks that the rule fails.

### Ownership tags

`src/lib/verification.ts` reads one environment variable per search engine at build time and adds its tag to the home page. An empty variable adds nothing, so a fresh checkout has no tags.

| Engine | Variable | Tag |
|---|---|---|
| 百度搜索资源平台 | `PUBLIC_BAIDU_SITE_VERIFICATION` | `baidu-site-verification` |
| Google Search Console | `PUBLIC_GOOGLE_SITE_VERIFICATION` | `google-site-verification` |
| Bing Webmaster Tools | `PUBLIC_BING_SITE_VERIFICATION` | `msvalidate.01` |
| 搜狗站长平台 | `PUBLIC_SOGOU_SITE_VERIFICATION` | `sogou_site_verification` |
| 360 站长平台 | `PUBLIC_360_SITE_VERIFICATION` | `360-site-verification` |

### IndexNow

Bing, Yandex, and other IndexNow engines learn about changed pages from Cloudflare Crawler Hints, which is on for the safafish.com zone. The repository has no IndexNow key file and the deploy sends nothing. Google and Baidu do not use IndexNow.

## How to verify ownership

Each platform offers several methods. These steps use the HTML tag, because it works the same way everywhere.

1. Deploy the site once, following `DEPLOYMENT.md`.
2. Sign in to the platform and add the site as `https://bodymap.safafish.com`.
3. Choose the HTML tag method and copy the value of the tag's `content` attribute.
4. Add the value to a `.env` file in the repository root. `.gitignore` already lists `.env`.

	```sh
	PUBLIC_BAIDU_SITE_VERIFICATION=codeva-xxxxxxxxxx
	```

5. Run `npm run build` and deploy again.
6. Check that the tag is on the home page:

	```sh
	curl -s https://bodymap.safafish.com/ | grep -o '<meta name="baidu-site-verification"[^>]*>'
	```

7. Click the platform's verify button.

Keep the `.env` file. A build without it drops the tags, and some platforms check again later.

Platform addresses:

- Baidu: https://ziyuan.baidu.com
- Google: https://search.google.com/search-console. A domain property verified by a DNS TXT record in Cloudflare covers every subdomain and needs no tag.
- Bing: https://www.bing.com/webmasters. Bing can import a site that Google Search Console already verified.
- Sogou: https://zhanzhang.sogou.com
- 360: https://zhanzhang.so.com

## How to submit the sitemaps

On each platform, find the sitemap page and submit `https://bodymap.safafish.com/sitemap.xml`. Google, Bing, Sogou, and 360 read the index and the sitemaps it lists. Baidu's sitemap tool is not open to every new site. If it is not offered, use the API push below.

## How to push URLs to Baidu

Baidu's 普通收录 API takes up to 2000 URLs a request. The daily quota differs per site, often 10 a day for a new site, and the 资源提交 page shows it. Baidu counts resubmitted links against the quota and can lower it for sites that resubmit.

`scripts/seo/baidu-push.mjs` reads the built sitemaps, keeps only the Chinese `/zh/` URLs, skips URLs it has already sent unless their content changed since, and sends one request a second. It stops on `over quota`, a bad token, or an unverified site, and retries only a server error, twice. The token is read from a file or an environment variable and is never printed or written down. Sent URLs go to `.seo/baidu-sent.tsv`, which git ignores. Keep that file between runs.

1. In 搜索资源平台, open 普通收录 and copy the token from the API example.
2. Save the token in a file outside the repository, for example `~/.config/bodymap/baidu-token`.
3. Build the site:

	```sh
	npm run build
	```

4. Check what would be sent. Without `--send` nothing leaves your machine.

	```sh
	npm run seo:baidu-push
	```

5. Send it. Set `--limit` to at most 70% of the quota shown on the platform, so the rest of the day's quota is left for pages you publish later.

	```sh
	npm run seo:baidu-push -- --send --token-file ~/.config/bodymap/baidu-token --limit 7
	```

6. Run it again on later days until every URL is sent. After a content change, run it with `--since <date>` to send only the pages changed since then.

The default `--limit` is 7. URLs go in sitemap order: the home page and directories first, then diseases, symptoms, departments, exams, pain terms, and vitals.

## What the owner must do

- Approve the custom domain and deploy, as `DEPLOYMENT.md` describes.
- Register on the five platforms, verify ownership, and submit the sitemap index.
- Run the Baidu push daily until every page is submitted, then after each content change.
- Find a clinician to review the content with `docs/medical-review.md`, then record each reviewed page in `src/content/reviews.json`.
- Decide on ICP filing and mainland hosting. The site is served by Cloudflare from outside mainland China and has no ICP filing. Baidu indexes sites hosted abroad, but it crawls them less often, and slow pages rank lower. From the mainland, the HTML loads quickly enough, but the 3D model is about 4 MB and can take several seconds. A mainland CDN needs an ICP filing for safafish.com. Some Chinese platforms also ask for the filing number during registration.
- Medical sites on Baidu can be held to stricter rules for health content. If Baidu asks for medical qualifications, the honest answer is that the site is a popular-science site with no clinical service.

## After launch

- [ ] `https://bodymap.safafish.com/robots.txt` and `/sitemap.xml` load, and `/dev/og/` answers with a `noindex` page.
- [ ] Each platform shows the site as verified.
- [ ] Each platform has fetched the sitemap index without errors.
- [ ] The Baidu push log shows every URL sent.
- [ ] Google's Rich Results Test passes for one disease page and the home page.
- [ ] Baidu's 抓取诊断 (fetch as Baiduspider) on one symptom page shows the page text.
- [ ] A shared link in Slack or Telegram shows the card image.
- [ ] Two weeks later, the platforms' index reports show pages being indexed. If most pages are still not indexed, check the crawl errors before you push more.
