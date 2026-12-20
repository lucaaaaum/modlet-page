import type { Locale } from './languages';
import type { Dictionary } from './locales/en';
import en from './locales/en';
import zh from './locales/zh';
import hi from './locales/hi';
import es from './locales/es';
import ar from './locales/ar';
import fr from './locales/fr';
import bn from './locales/bn';
import pt from './locales/pt';
import ru from './locales/ru';
import ur from './locales/ur';

export * from './languages';
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, zh, hi, es, ar, fr, bn, pt, ru, ur };

export function useTranslations(locale: Locale): Dictionary {
  return dictionaries[locale];
}

import type { ExampleTexts } from '../data/examples';
import exEn from './examples/en';
import exZh from './examples/zh';
import exHi from './examples/hi';
import exEs from './examples/es';
import exAr from './examples/ar';
import exFr from './examples/fr';
import exBn from './examples/bn';
import exPt from './examples/pt';
import exRu from './examples/ru';
import exUr from './examples/ur';

const exampleTexts: Record<Locale, ExampleTexts> = {
  en: exEn, zh: exZh, hi: exHi, es: exEs, ar: exAr, fr: exFr, bn: exBn, pt: exPt, ru: exRu, ur: exUr,
};

export function useExampleTexts(locale: Locale): ExampleTexts {
  return exampleTexts[locale];
}

import type { StreamReport } from '../data/reports';
import rpEn from './reports/en';
import rpZh from './reports/zh';
import rpHi from './reports/hi';
import rpEs from './reports/es';
import rpAr from './reports/ar';
import rpFr from './reports/fr';
import rpBn from './reports/bn';
import rpPt from './reports/pt';
import rpRu from './reports/ru';
import rpUr from './reports/ur';

const streamReports: Record<Locale, StreamReport[]> = {
  en: rpEn, zh: rpZh, hi: rpHi, es: rpEs, ar: rpAr, fr: rpFr, bn: rpBn, pt: rpPt, ru: rpRu, ur: rpUr,
};

/** The joke reports drifting behind the hero, in a language. */
export function useStreamReports(locale: Locale): StreamReport[] {
  return streamReports[locale];
}
