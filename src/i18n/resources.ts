import type { InitOptions } from 'i18next';
import { site } from '@/config/site';
import { LOCALES } from './locales';
import enCommon from './locales/en/common.json';
import enHome from './locales/en/home.json';
import enLegal from './locales/en/legal.json';
import enProjects from './locales/en/projects.json';
import esCommon from './locales/es/common.json';
import esHome from './locales/es/home.json';
import esLegal from './locales/es/legal.json';
import esProjects from './locales/es/projects.json';
import ptCommon from './locales/pt-BR/common.json';
import ptHome from './locales/pt-BR/home.json';
import ptLegal from './locales/pt-BR/legal.json';
import ptProjects from './locales/pt-BR/projects.json';

export const resources = {
  'pt-BR': { common: ptCommon, home: ptHome, projects: ptProjects, legal: ptLegal },
  en: { common: enCommon, home: enHome, projects: enProjects, legal: enLegal },
  es: { common: esCommon, home: esHome, projects: esProjects, legal: esLegal },
} as const;

/** Opções comuns ao app e ao pós-build, para que os textos sejam resolvidos da mesma forma. */
export const baseOptions = {
  resources,
  supportedLngs: [...LOCALES],
  fallbackLng: site.defaultLocale,
  ns: Object.keys(resources['pt-BR']),
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
    defaultVariables: { brand: site.name, owner: site.owner, email: site.email },
  },
} satisfies InitOptions;
