export const languages = {
  en: { name: 'English', htmlLang: 'en', dir: 'ltr' },
  zh: { name: '简体中文', htmlLang: 'zh-Hans', dir: 'ltr' },
  hi: { name: 'हिन्दी', htmlLang: 'hi', dir: 'ltr' },
  es: { name: 'Español', htmlLang: 'es', dir: 'ltr' },
  ar: { name: 'العربية', htmlLang: 'ar', dir: 'rtl' },
  fr: { name: 'Français', htmlLang: 'fr', dir: 'ltr' },
  bn: { name: 'বাংলা', htmlLang: 'bn', dir: 'ltr' },
  pt: { name: 'Português', htmlLang: 'pt-BR', dir: 'ltr' },
  ru: { name: 'Русский', htmlLang: 'ru', dir: 'ltr' },
  ur: { name: 'اردو', htmlLang: 'ur', dir: 'rtl' },
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'en';

export const locales = Object.keys(languages) as Locale[];

export function localePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

/** The documentation's home in a language: /docs/ in English, /docs/<code>/ in the others (see docs.config.mjs). */
export function docsPath(locale: Locale): string {
  return locale === defaultLocale ? '/docs/' : `/docs/${locale}/`;
}
