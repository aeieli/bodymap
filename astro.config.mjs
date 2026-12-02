import { defineConfig } from 'astro/config';

import vite from './vite.config.mjs';

export default defineConfig({
  vite,
  site: 'https://bodymap.safafish.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
