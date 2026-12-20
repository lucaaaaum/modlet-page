// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import { languages } from './src/i18n/languages.ts';

export default defineConfig({
  site: 'https://modlet.lucasrenato.com',
  integrations: [
    svelte(),
    // The landing page's sitemap. The documentation's is Starlight's, in
    // /docs/sitemap-index.xml; public/robots.txt points to both.
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: Object.fromEntries(Object.entries(languages).map(([code, l]) => [code, l.htmlLang])),
      },
    }),
  ],
});
