// @ts-check
// The documentation site, built on its own because Starlight takes a page's
// language from the first segment of its path: with base /docs it serves
// English at /docs/ and the other languages at /docs/<code>/. It is built
// into dist/docs, after the landing page (npm run build).
import { defineConfig } from 'astro/config';

import starlight from '@astrojs/starlight';
import { mdLinks } from './docs-site/md-links.mjs';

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
      sidebar: [
        group(
          { en: 'Start here', pt: 'Comece aqui', es: 'Empieza aquí', fr: 'Commencer', zh: '从这里开始', hi: 'यहाँ से शुरू करें', ar: 'ابدأ من هنا', bn: 'এখান থেকে শুরু', ru: 'С чего начать', ur: 'یہاں سے شروع کریں' },
          ['index', 'getting-started', 'configuration', 'authentication'],
        ),
        group(
          { en: 'Setup', pt: 'Preparação', es: 'Preparación', fr: 'Mise en place', zh: '设置', hi: 'सेटअप', ar: 'الإعداد', bn: 'সেটআপ', ru: 'Настройка', ur: 'سیٹ اپ' },
          ['providers', 'profiles', 'mcp-servers'],
        ),
        group(
          { en: 'Moderating', pt: 'Moderação', es: 'Moderación', fr: 'Modération', zh: '审核', hi: 'मॉडरेशन', ar: 'الإشراف', bn: 'মডারেশন', ru: 'Модерация', ur: 'ماڈریشن' },
          ['reports', 'reviews', 'webhooks'],
        ),
        group(
          { en: 'Help', pt: 'Ajuda', es: 'Ayuda', fr: 'Aide', zh: '帮助', hi: 'सहायता', ar: 'المساعدة', bn: 'সাহায্য', ru: 'Помощь', ur: 'مدد' },
          ['support'],
        ),
      ],
    }),

  ],
});
