/**
 * Pós-build: gera um HTML por rota com título, descrição, Open Graph e Twitter Cards próprios
 * (redes sociais não executam JavaScript), além de 404.html, sitemap.xml e robots.txt.
 * O GitHub Pages serve /projetos/slug a partir de projetos/slug.html, então recarregar não dá 404.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { site } from '../src/config/site';
import { projects } from '../src/data/projects';
import common from '../src/i18n/locales/pt-BR/common.json';

const dist = resolve(import.meta.dirname, '..', 'dist');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const locale = site.defaultLocale;
const ogLocale = locale.replace('-', '_');

interface Page {
  file: string;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

const fill = (text: string) =>
  text.replaceAll('{{brand}}', site.name).replaceAll('{{owner}}', site.owner);

const escape = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function absoluteUrl(path: string): string {
  const base = `${site.url.replace(/\/$/, '')}${site.basePath.replace(/\/$/, '')}`;
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

function render(page: Page): string {
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.image ?? 'og-default.png');
  const title = escape(page.title);
  const description = escape(page.description);
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:type" content="${page.type ?? 'website'}" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(
      /(<meta\s+name="robots"\s+content=")[^"]*(")/,
      `$1${page.noindex ? 'noindex' : 'index, follow'}$2`,
    )
    .replace('<!--app-meta-->', tags)
    .replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript><h1>${title}</h1><p>${description}</p></noscript>`,
    );
}

const pages: Page[] = [
  {
    file: 'index.html',
    path: '/',
    title: fill(common.meta.homeTitle),
    description: common.meta.homeDescription,
  },
  {
    file: 'privacidade.html',
    path: '/privacidade',
    title: fill(common.meta.privacyTitle),
    description: common.meta.privacyDescription,
  },
  ...projects.map<Page>((project) => ({
    file: `projetos/${project.slug}.html`,
    path: `/projetos/${project.slug}`,
    title: `${project.content[locale].title} · ${site.name}`,
    description: project.content[locale].summary,
    image: project.media.cover?.src,
    type: 'article',
  })),
];

for (const page of pages) {
  const target = resolve(dist, page.file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, render(page));
}

writeFileSync(
  resolve(dist, '404.html'),
  render({
    file: '404.html',
    path: '/404',
    title: fill(common.meta.notFoundTitle),
    description: common.notFound.text,
    noindex: true,
  }),
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url><loc>${absoluteUrl(page.path)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(resolve(dist, 'sitemap.xml'), sitemap);

writeFileSync(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('sitemap.xml')}\n`,
);

process.stdout.write(`prerender: ${pages.length} páginas, 404.html, sitemap.xml e robots.txt\n`);
