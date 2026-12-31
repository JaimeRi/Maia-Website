import altTexts from '../i18n/alt-texts.json';
import en from '../i18n/en.json';
import de from '../i18n/de.json';
import es from '../i18n/es.json';

export const languages = {
  en: { label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_GB', dict: en },
  de: { label: 'DE', name: 'Deutsch', htmlLang: 'de', ogLocale: 'de_DE', dict: de },
  es: { label: 'ES', name: 'Español', htmlLang: 'es', ogLocale: 'es_ES', dict: es },
} as const;

export type Lang = keyof typeof languages;
export type Dict = typeof en;
export const langCodes = Object.keys(languages) as Lang[];

export function t(lang: Lang): Dict {
  return languages[lang].dict as Dict;
}

/** Base path of a language: '/' for English, '/de/' and '/es/' for the others. */
export function homePath(lang: Lang): string {
  return lang === 'en' ? '/' : `/${lang}/`;
}

/** Path of a page (e.g. 'impressum') in a language. */
export function pagePath(lang: Lang, page: '' | 'impressum' | 'privacy'): string {
  return page ? `${homePath(lang)}${page}/` : homePath(lang);
}

/** Section ids, in menu order (the page itself shows Skills before About). */
export const menuOrder = ['skills', 'about', 'stats', 'national', 'highlights', 'media', 'contact'] as const;

/** Image description in the page's language; the English one (from media.json) is the lookup key. */
export function altText(lang: Lang, text: string): string {
  return (altTexts as Record<string, Partial<Record<Lang, string>>>)[text]?.[lang] ?? text;
}
