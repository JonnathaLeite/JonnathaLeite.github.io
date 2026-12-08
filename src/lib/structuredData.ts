import { site } from '@/config/site';
import type { Project } from '@/data/projects/types';
import type { Locale } from '@/i18n/locales';
import { absoluteUrl } from './seo';

type JsonLd = Record<string, unknown>;

const organizationId = `${site.url}/#empresa`;

/** Dados da empresa no formato Schema.org, lidos por buscadores e assistentes de IA. */
export function organizationSchema(description: string, services: string[]): JsonLd {
  return {
    '@type': 'ProfessionalService',
    '@id': organizationId,
    name: site.name,
    url: absoluteUrl('/'),
    logo: absoluteUrl('apple-touch-icon.png'),
    image: absoluteUrl('og-default.png'),
    description,
    email: site.email || undefined,
    founder: { '@type': 'Person', name: site.owner },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsLanguage: ['pt-BR', 'en', 'es'],
    sameAs: [site.github, site.linkedin].filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços',
      itemListElement: services.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
}

export function websiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#site`,
    name: site.name,
    url: absoluteUrl('/'),
    inLanguage: site.defaultLocale,
    publisher: { '@id': organizationId },
  };
}

export function projectSchema(project: Project, locale: Locale): JsonLd {
  const content = project.content[locale];
  return {
    '@type': 'CreativeWork',
    name: content.title,
    headline: content.banner,
    description: content.summary,
    abstract: content.impact,
    url: absoluteUrl(`/projetos/${project.slug}`),
    dateCreated: String(project.year),
    image: project.media.cover ? absoluteUrl(project.media.cover.src) : undefined,
    keywords: project.stack.join(', '),
    creator: { '@id': organizationId },
  };
}

/** Bloco <script type="application/ld+json"> pronto para o <head>. Não é executado, então a CSP não o bloqueia. */
export function jsonLdTag(items: JsonLd[]): string {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replaceAll(
    '<',
    '\\u003c',
  );
  return `<script type="application/ld+json">${json}</script>`;
}
