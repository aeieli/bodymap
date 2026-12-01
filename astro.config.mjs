import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bodymap.safafish.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
