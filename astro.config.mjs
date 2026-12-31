// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jumpfde.dev',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', 'zh': 'zh-Hans' },
      },
      // Same date as JSON-LD dateModified (SITE_UPDATED in src/lib/jsonld.ts).
      serialize(item) {
        item.lastmod = /\/(fashion-match-3|sudoku-no-ads|cozy-bedtime-game|retro-pixel-snake|games)\/$/.test(item.url) ? '2026-12-31' : '2026-12-28';
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
