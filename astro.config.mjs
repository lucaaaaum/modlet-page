// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';
import starlight from '@astrojs/starlight';
import { mdLinks } from './docs-integration/md-links.mjs';
import { docsPath } from './docs-integration/source.mjs';

/** A sidebar group, labelled in every language. */
const group = (/** @type {Record<string, string>} */ labels, /** @type {string[]} */ pages) => ({
  label: labels.en,
  translations: labels,
  // English page slugs; Starlight adds the language's prefix.
  items: pages.map((page) => docsPath('en', page).slice(1, -1)),
});

export default defineConfig({
  site: 'https://modlet.lucasrenato.com',
  markdown: { remarkPlugins: [mdLinks] },
  integrations: [
    svelte(),
    // The documentation, at /docs/ and /<code>/docs/. Its pages come from
    // modlet's repository: see src/content.config.ts.
    starlight({
      title: 'modlet',
      logo: { src: './public/brand/modlet-icone.svg' },
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/inter', '@fontsource-variable/jetbrains-mono', './src/styles/docs.css'],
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
