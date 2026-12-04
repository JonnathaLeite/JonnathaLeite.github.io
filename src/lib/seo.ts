import { site } from '@/config/site';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Caminho relativo a public/. Sem ele, usa a imagem padrão de compartilhamento. */
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

export interface MetaTag {
  attribute: 'name' | 'property';
  key: string;
  content: string;
}

const DEFAULT_OG_IMAGE = 'og-default.png';

/** Título de página interna: "Página · Marca". */
export function pageTitle(title: string): string {
  return `${title} · ${site.name}`;
}

export function absoluteUrl(path: string): string {
  const base = `${site.url.replace(/\/$/, '')}${site.basePath.replace(/\/$/, '')}`;
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** Caminho público de um arquivo de public/, respeitando o base configurado. */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

/**
 * Meta tags de uma página. Usadas no navegador (useDocumentMeta) e no pós-build (prerender),
 * para que redes sociais, que não executam JavaScript, recebam o mesmo conteúdo.
 */
export function metaTags(meta: PageMeta, locale: string): MetaTag[] {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(meta.image ?? DEFAULT_OG_IMAGE);
  const tag = (attribute: MetaTag['attribute'], key: string, content: string): MetaTag => ({
    attribute,
    key,
    content,
  });

  return [
    tag('name', 'description', meta.description),
    tag('name', 'robots', meta.noindex ? 'noindex' : 'index, follow'),
    tag('property', 'og:site_name', site.name),
    tag('property', 'og:type', meta.type ?? 'website'),
    tag('property', 'og:locale', locale.replace('-', '_')),
    tag('property', 'og:url', url),
    tag('property', 'og:title', meta.title),
    tag('property', 'og:description', meta.description),
    tag('property', 'og:image', image),
    tag('name', 'twitter:card', 'summary_large_image'),
    tag('name', 'twitter:title', meta.title),
    tag('name', 'twitter:description', meta.description),
    tag('name', 'twitter:image', image),
  ];
}
