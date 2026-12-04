import { describe, expect, it } from 'vitest';
import { site } from '@/config/site';
import { absoluteUrl, metaTags, pageTitle } from '@/lib/seo';

describe('SEO', () => {
  it('monta URLs absolutas a partir do domínio configurado', () => {
    expect(absoluteUrl('/')).toBe(`${site.url}/`);
    expect(absoluteUrl('/projetos/recopa')).toBe(`${site.url}/projetos/recopa`);
  });

  it('gera título, Open Graph e Twitter com a imagem padrão quando não há capa', () => {
    const tags = metaTags(
      { title: pageTitle('Teste'), description: 'Descrição', path: '/teste', noindex: true },
      'pt-BR',
    );
    const get = (key: string) => tags.find((tag) => tag.key === key)?.content;
    expect(get('og:title')).toBe(`Teste · ${site.name}`);
    expect(get('og:locale')).toBe('pt_BR');
    expect(get('og:image')).toBe(`${site.url}/og-default.png`);
    expect(get('robots')).toBe('noindex');
    expect(get('twitter:description')).toBe('Descrição');
  });
});
