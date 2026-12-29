import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tarasiuk.site/',
  output: 'static',
  compressHTML: true,
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } } }),
  ],
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
