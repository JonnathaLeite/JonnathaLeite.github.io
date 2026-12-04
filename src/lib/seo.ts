import { site } from '@/config/site';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

export const DEFAULT_OG_IMAGE = 'og-default.png';

export function absoluteUrl(path: string): string {
  const base = `${site.url.replace(/\/$/, '')}${site.basePath.replace(/\/$/, '')}`;
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** Caminho público de um arquivo de public/, respeitando o base configurado. */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
