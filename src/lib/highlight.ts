import { codeToHtml, type BundledLanguage } from 'shiki';

export function highlight(code: string, lang: BundledLanguage): Promise<string> {
  return codeToHtml(code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark-dimmed' },
    defaultColor: false,
  });
}

export function highlightJson(value: unknown): Promise<string> {
  return highlight(JSON.stringify(value, null, 2), 'json');
}
