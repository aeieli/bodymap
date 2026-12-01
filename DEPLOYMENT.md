# Deployment

bodymap deploys as an assets-only Cloudflare Worker named `safafish-bodymap`. The Worker has no script. Cloudflare serves the static files in `dist/` directly.

Nothing in this repository has been deployed. The steps below are for the site owner.

## Prerequisites

- Node.js 24 (see `.nvmrc`). Astro 7 requires Node 22.23.4 or later.
- A Cloudflare login with access to account `d72627463139b95c9e7a9627e224a7d0`.

## Build

```sh
npm ci
npm test
npm run check
npm run build
```

`npm run build` writes the site to `dist/`. The build fails if any file in `src/content/` does not match the schema in `src/domain/schema.ts`, so invalid content cannot be deployed.

To review the built site locally, run `npm run preview` and open the URL it prints. Stop it with `npx astro preview stop`.

## Deploy

```sh
npx wrangler login
npx wrangler deploy
```

`wrangler deploy` reads `wrangler.jsonc` and uploads `dist/`. After the first deploy the site is available at the `workers.dev` preview address that Wrangler prints.

## Custom domain

`wrangler.jsonc` routes `bodymap.safafish.com` with `custom_domain: true`. On deploy, Cloudflare creates the DNS record for that hostname in the `safafish.com` zone and issues a certificate. This is a DNS change to the production zone, so the domain owner must approve it before the first deploy. To deploy to `workers.dev` only, remove the `routes` block from `wrangler.jsonc` first.

## Files that control serving

- `wrangler.jsonc` sets the Worker name, the assets directory, and the custom domain. `not_found_handling: "404-page"` serves `dist/404.html` with status 404 for unknown paths.
- `public/_headers` marks the hashed files under `/_astro/` as immutable for one year. HTML pages keep Cloudflare's default revalidation, so a new deploy is visible at once.
- `public/robots.txt` allows all crawlers except on `/dev/` and names the sitemap index. `docs/seo.md` describes the sitemaps and the search engine setup.

Astro copies everything in `public/` into `dist/` unchanged.
