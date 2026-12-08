import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { site } from '@/config/site';
import type { Locale } from './locales';
import { baseOptions } from './resources';

export const LANGUAGE_STORAGE_KEY = 'lang';

/** Converte qualquer código de idioma (pt, pt-PT, en-US...) para um dos idiomas do site. */
export function toLocale(language?: string | null): Locale {
  const value = (language ?? '').toLowerCase();
  if (value.startsWith('pt')) return 'pt-BR';
  if (value.startsWith('es')) return 'es';
  if (value.startsWith('en')) return 'en';
  return site.defaultLocale;
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    ...baseOptions,
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
      convertDetectedLanguage: toLocale,
    },
    react: { useSuspense: false },
  });

function syncDocumentLanguage(language: string) {
  if (typeof document === 'undefined') return; // geração das páginas estáticas
  document.documentElement.lang = toLocale(language);
}

syncDocumentLanguage(i18n.resolvedLanguage ?? site.defaultLocale);
i18n.on('languageChanged', syncDocumentLanguage);

export default i18n;
