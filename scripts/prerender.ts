/**
 * Pós-build: gera um HTML por rota com título, descrição, Open Graph e Twitter Cards próprios
 * (redes sociais não executam JavaScript), além de 404.html, sitemap.xml e robots.txt.
 * O GitHub Pages serve /projetos/slug a partir de projetos/slug.html, então recarregar não dá 404.
 *
 * O conteúdo de cada página também sai renderizado no HTML (dist-ssr/entry-server.js, gerado por
 * `vite build --ssr`), junto com dados Schema.org e um llms.txt: buscadores e assistentes de IA
 * costumam ler só o HTML, sem executar JavaScript.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import i18next from 'i18next';
import { LEGAL_PAGES } from '../src/config/legal';
import { site } from '../src/config/site';
import { projects } from '../src/data/projects';
import { baseOptions } from '../src/i18n/resources';
import { absoluteUrl, metaTags, pageTitle, type PageMeta } from '../src/lib/seo';
import {
  jsonLdTag,
  organizationSchema,
  projectSchema,
  websiteSchema,
} from '../src/lib/structuredData';

const dist = resolve(import.meta.dirname, '..', 'dist');
const ssrDir = resolve(import.meta.dirname, '..', 'dist-ssr');
const { render: renderApp } = (await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
)) as { render: (path: string) => Promise<string> };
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

// "quality" é uma garantia da entrega, não um serviço oferecido.
const serviceNames = Object.entries(
  t.t('home:services.items', { returnObjects: true }) as Record<string, { title: string }>,
)
  .filter(([key]) => key !== 'quality')
  .map(([, item]) => item.title);
const organization = organizationSchema(t.t('meta.homeDescription'), serviceNames);

/** Estilos inline das animações ficam de fora: a CSP os bloquearia e o React os recria ao montar. */
const withoutInlineStyles = (html: string) => html.replace(/\sstyle="[^"]*"/g, '');

async function render(meta: PageMeta, schema: Record<string, unknown>[]): Promise<string> {
  const tags = [
    `<link rel="canonical" href="${absoluteUrl(meta.path)}" />`,
    ...metaTags(meta, locale).map(
      ({ attribute, key, content }) =>
        `<meta ${attribute}="${key}" content="${escape(content)}" />`,
    ),
    jsonLdTag(schema),
  ].join('\n    ');
  const app = withoutInlineStyles(await renderApp(meta.path));

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace(/\s*<meta\s+name="(description|robots)"[^>]*\/>/g, '')
    .replace('<!--app-meta-->', tags)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered>${app}</div>`);
}

const pages: Array<PageMeta & { file: string; schema: Record<string, unknown>[] }> = [
  {
    file: 'index.html',
    path: '/',
    title: t.t('meta.homeTitle'),
    description: t.t('meta.homeDescription'),
    schema: [organization, websiteSchema()],
  },
  ...LEGAL_PAGES.map(({ document, path }) => ({
    file: `${path.slice(1)}.html`,
    path,
    title: pageTitle(t.t(`legal:documents.${document}.title`)),
    description: t.t(`legal:documents.${document}.description`),
    schema: [organization],
  })),
  ...projects.map((project) => ({
    file: `projetos/${project.slug}.html`,
    path: `/projetos/${project.slug}`,
    title: pageTitle(project.content[locale].title),
    description: project.content[locale].summary,
    image: project.media.cover?.src,
    type: 'article' as const,
    schema: [organization, projectSchema(project, locale)],
  })),
];

for (const { file, schema, ...meta } of pages) {
  const target = resolve(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, await render(meta, schema));
}

writeFileSync(
  resolve(dist, '404.html'),
  await render(
    {
      path: '/404',
      title: pageTitle(t.t('notFound.title')),
      description: t.t('notFound.text'),
      noindex: true,
    },
    [organization],
  ),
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

// Resumo do site para assistentes de IA (https://llmstxt.org).
const projectLines = projects.map(
  (project) =>
    `- [${project.content[locale].title}](${absoluteUrl(`/projetos/${project.slug}`)}): ${project.content[locale].summary}`,
);
const legalLines = LEGAL_PAGES.map(
  ({ document, path }) => `- [${t.t(`legal:documents.${document}.title`)}](${absoluteUrl(path)})`,
);
writeFileSync(
  resolve(dist, 'llms.txt'),
  [
    `# ${site.name}`,
    '',
    `> ${t.t('meta.homeDescription')}`,
    '',
    `Empresa de ${site.owner}. Atende todo o Brasil, em português, inglês e espanhol.`,
    site.email ? `Contato: ${site.email}` : '',
    '',
    '## Serviços',
    '',
    ...serviceNames.map((name) => `- ${name}`),
    '',
    '## Projetos',
    '',
    ...projectLines,
    '',
    '## Documentos',
    '',
    ...legalLines,
    '',
  ]
    .filter((line, index, all) => line !== '' || all[index - 1] !== '')
    .join('\n'),
);

rmSync(ssrDir, { recursive: true, force: true });

process.stdout.write(
  `prerender: ${pages.length} páginas com conteúdo, 404.html, sitemap.xml, robots.txt e llms.txt\n`,
);
