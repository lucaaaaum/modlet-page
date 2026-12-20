// @ts-check
// The documentation site, built on its own because Starlight takes a page's
// language from the first segment of its path: with base /docs it serves
// English at /docs/ and the other languages at /docs/<code>/. It is built
// into dist/docs, after the landing page (npm run build).
import { defineConfig } from 'astro/config';

import starlight from '@astrojs/starlight';
import { mdLinks } from './docs-site/md-links.mjs';
import { sidebar } from './docs-site/sidebar.mjs';

/** Each locale's language tag, where it differs from its code. */
const lang = /** @type {Record<string, string>} */ ({ pt: 'pt-BR', zh: 'zh-Hans' });

/** A sidebar group, labelled in every language. */
const group = (/** @type {Record<string, string>} */ labels, /** @type {string[]} */ pages) => ({
  label: labels.en,
  // Starlight looks these up by each locale's lang, not by its key.
  translations: Object.fromEntries(Object.entries(labels).map(([k, v]) => [lang[k] ?? k, v])),
  // English page slugs; Starlight adds the language's prefix.
  items: pages,
});

export default defineConfig({
  site: 'https://modlet.lucasrenato.com',
  base: '/docs',
  srcDir: './docs-site',
  outDir: './dist/docs',
  server: { port: 4322 },
  markdown: { remarkPlugins: [mdLinks] },
  integrations: [
    starlight({
      title: 'modlet',
      logo: { src: './public/brand/modlet-icone.svg' },
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/inter', '@fontsource-variable/jetbrains-mono', './docs-site/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/lucaaaaum/modlet' }],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        zh: { label: '简体中文', lang: 'zh-Hans' },
        hi: { label: 'हिन्दी', lang: 'hi' },
        es: { label: 'Español', lang: 'es' },
        ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
        fr: { label: 'Français', lang: 'fr' },
        bn: { label: 'বাংলা', lang: 'bn' },
        pt: { label: 'Português', lang: 'pt-BR' },
        ru: { label: 'Русский', lang: 'ru' },
        ur: { label: 'اردو', lang: 'ur', dir: 'rtl' },
      },
      sidebar: sidebar.map(({ labels, pages }) => group(labels, pages)),
      // The link preview image, public/og.png of the landing page's build.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://modlet.lucasrenato.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'modlet: POST /reports → LLM + MCP → report.reviewed' } },
      ],
    }),

  ],
});
