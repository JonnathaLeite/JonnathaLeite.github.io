import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { site } from '@/config/site';
import { LOCALES, type Locale } from '@/data/projects/types';
import enCommon from './locales/en/common.json';
import enHome from './locales/en/home.json';
import enPrivacy from './locales/en/privacy.json';
import enProjects from './locales/en/projects.json';
import esCommon from './locales/es/common.json';
import esHome from './locales/es/home.json';
import esPrivacy from './locales/es/privacy.json';
import esProjects from './locales/es/projects.json';
import ptCommon from './locales/pt-BR/common.json';
import ptHome from './locales/pt-BR/home.json';
import ptPrivacy from './locales/pt-BR/privacy.json';
import ptProjects from './locales/pt-BR/projects.json';

export const LANGUAGE_STORAGE_KEY = 'lang';
export const NAMESPACES = ['common', 'home', 'projects', 'privacy'] as const;

export const resources = {
  'pt-BR': { common: ptCommon, home: ptHome, projects: ptProjects, privacy: ptPrivacy },
  en: { common: enCommon, home: enHome, projects: enProjects, privacy: enPrivacy },
  es: { common: esCommon, home: esHome, projects: esProjects, privacy: esPrivacy },
} as const;

export function toLocale(language?: string | null): Locale {
  const value = (language ?? '').toLowerCase();
  if (value.startsWith('pt')) return 'pt-BR';
  if (value.startsWith('es')) return 'es';
  if (value.startsWith('en')) return 'en';
  return site.defaultLocale;
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: [...LOCALES],
    fallbackLng: site.defaultLocale,
    ns: [...NAMESPACES],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
      defaultVariables: { brand: site.name, owner: site.owner },
    },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
      convertDetectedLanguage: toLocale,
    },
    react: { useSuspense: false },
  });

function syncDocumentLanguage(language: string) {
  if (typeof document !== 'undefined') document.documentElement.lang = toLocale(language);
}

syncDocumentLanguage(i18n.resolvedLanguage ?? site.defaultLocale);
i18n.on('languageChanged', syncDocumentLanguage);

export default i18n;
