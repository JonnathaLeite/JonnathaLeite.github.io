/**
 * Pós-build: gera um HTML por rota com título, descrição, Open Graph e Twitter Cards próprios
 * (redes sociais não executam JavaScript), além de 404.html, sitemap.xml e robots.txt.
 * O GitHub Pages serve /projetos/slug a partir de projetos/slug.html, então recarregar não dá 404.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import i18next from 'i18next';
import { LEGAL_PAGES } from '../src/config/legal';
import { site } from '../src/config/site';
import { projects } from '../src/data/projects';
import { baseOptions } from '../src/i18n/resources';
import { absoluteUrl, metaTags, pageTitle, type PageMeta } from '../src/lib/seo';

const dist = resolve(import.meta.dirname, '..', 'dist');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const locale = site.defaultLocale;
const t = i18next.createInstance();
await t.init({ ...baseOptions, lng: locale });

const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function render(meta: PageMeta): string {
  const tags = [
    `<link rel="canonical" href="${absoluteUrl(meta.path)}" />`,
    ...metaTags(meta, locale).map(
      ({ attribute, key, content }) =>
        `<meta ${attribute}="${key}" content="${escape(content)}" />`,
    ),
  ].join('\n    ');

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/\s*<meta\s+name="(description|robots)"[^>]*\/>/g, '')
    .replace('<!--app-meta-->', tags)
    .replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript><h1>${escape(meta.title)}</h1><p>${escape(meta.description)}</p></noscript>`,
    );
}

const pages: Array<PageMeta & { file: string }> = [
  {
    file: 'index.html',
    path: '/',
    title: t.t('meta.homeTitle'),
    description: t.t('meta.homeDescription'),
  },
  ...LEGAL_PAGES.map(({ document, path }) => ({
    file: `${path.slice(1)}.html`,
    path,
    title: pageTitle(t.t(`legal:documents.${document}.title`)),
    description: t.t(`legal:documents.${document}.description`),
  })),
  ...projects.map((project) => ({
    file: `projetos/${project.slug}.html`,
    path: `/projetos/${project.slug}`,
    title: pageTitle(project.content[locale].title),
    description: project.content[locale].summary,
    image: project.media.cover?.src,
    type: 'article' as const,
  })),
];

for (const { file, ...meta } of pages) {
  const target = resolve(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, render(meta));
}

writeFileSync(
  resolve(dist, '404.html'),
  render({
    path: '/404',
    title: pageTitle(t.t('notFound.title')),
    description: t.t('notFound.text'),
    noindex: true,
  }),
);

const today = new Date().toISOString().slice(0, 10);
const urls = pages.map(
  (page) => `  <url><loc>${absoluteUrl(page.path)}</loc><lastmod>${today}</lastmod></url>`,
);
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
writeFileSync(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('sitemap.xml')}\n`,
);

process.stdout.write(`prerender: ${pages.length} páginas, 404.html, sitemap.xml e robots.txt\n`);
