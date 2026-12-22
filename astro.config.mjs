// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://banyumaseo.id', // domain usulan, belum dibeli (2026-12-22)
  trailingSlash: 'always',
  // CSS situs kecil (±10 KB): di-inline supaya tidak memblokir render (LCP).
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/design-system/') }),
  ],
});
