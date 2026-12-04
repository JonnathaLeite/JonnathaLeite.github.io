import { useEffect } from 'react';
import { absoluteUrl, metaTags, type MetaTag, type PageMeta } from '@/lib/seo';
import { useLocale } from './useLocale';

function upsertMeta({ attribute, key, content }: MetaTag) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export function useDocumentMeta({ title, description, path, image, type, noindex }: PageMeta) {
  const locale = useLocale();

  useEffect(() => {
    document.title = title;
    metaTags({ title, description, path, image, type, noindex }, locale).forEach(upsertMeta);
    upsertCanonical(absoluteUrl(path));
  }, [title, description, path, image, type, noindex, locale]);
}
