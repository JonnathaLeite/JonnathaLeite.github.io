import { describe, expect, it } from 'vitest';
import {
  CATEGORIES,
  STATUSES,
  adjacentProjects,
  demoUrl,
  filterProjects,
  getProject,
  repoUrl,
  projects,
  usedCategories,
} from '@/data/projects';
import { LOCALES } from '@/i18n/locales';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

describe('catálogo de projetos', () => {
  it('tem slugs únicos e em formato de URL', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it.each(projects.map((project) => [project.slug, project] as const))(
    '%s tem categoria, status e traduções completas',
    (_, project) => {
      expect(CATEGORIES).toContain(project.category);
      expect(STATUSES).toContain(project.status);
      expect(project.stack.length).toBeGreaterThan(0);
      for (const locale of LOCALES) {
        const content = project.content[locale];
        for (const key of [
          'title',
          'banner',
          'summary',
          'impact',
          'overview',
          'problem',
          'audience',
        ] as const) {
          expect(content[key].trim(), `${locale}.${key}`).not.toBe('');
        }
        expect(content.highlights.length).toBeGreaterThan(0);
        expect(content.architecture.length).toBeGreaterThan(0);
        expect(content.decisions.length).toBeGreaterThan(0);
        expect(content.architecture.length).toBe(project.content['pt-BR'].architecture.length);
        expect(content.decisions.length).toBe(project.content['pt-BR'].decisions.length);
        expect(content.highlights.length).toBe(project.content['pt-BR'].highlights.length);
      }
    },
  );

  it('referencia apenas imagens que existem em public/', () => {
    for (const project of projects) {
      const images = [project.media.cover, ...project.media.gallery].filter(Boolean);
      for (const image of images) {
        expect(existsSync(resolve('public', image!.src)), image!.src).toBe(true);
        LOCALES.forEach((locale) => expect(image!.alt[locale].trim()).not.toBe(''));
      }
    }
  });

  it('usa apenas links HTTPS', () => {
    for (const project of projects) {
      Object.values(project.links).forEach((link) => expect(link).toMatch(/^https:\/\//));
    }
  });
});

describe('consultas', () => {
  it('encontra projeto pelo slug', () => {
    expect(getProject('rebanho')?.slug).toBe('rebanho');
    expect(getProject('inexistente')).toBeUndefined();
  });

  it('lista só categorias usadas, na ordem oficial', () => {
    const used = usedCategories();
    expect(used).toEqual(CATEGORIES.filter((category) => used.includes(category)));
    used.forEach((category) =>
      expect(projects.some((project) => project.category === category)).toBe(true),
    );
  });

  it('filtra por categoria', () => {
    const web = filterProjects(projects, 'pt-BR', 'web', '');
    expect(web.length).toBeGreaterThan(0);
    web.forEach((project) => expect(project.category).toBe('web'));
    expect(filterProjects(projects, 'pt-BR', 'all', '')).toHaveLength(projects.length);
  });

  it('busca por título e tecnologia, sem diferenciar acentos e maiúsculas', () => {
    expect(filterProjects(projects, 'pt-BR', 'all', 'FASTAPI').map((p) => p.slug)).toEqual([
      'rebanho',
    ]);
    expect(filterProjects(projects, 'pt-BR', 'all', 'veterinario').map((p) => p.slug)).toEqual([
      'recopa',
    ]);
    expect(filterProjects(projects, 'pt-BR', 'all', 'xyz inexistente')).toHaveLength(0);
  });

  it('combina categoria e busca', () => {
    expect(filterProjects(projects, 'en', 'desktop', 'wordpress')).toHaveLength(0);
  });

  it('navega circularmente entre projetos', () => {
    const { previous, next } = adjacentProjects(projects[0]!.slug);
    expect(previous?.slug).toBe(projects.at(-1)!.slug);
    expect(next?.slug).toBe(projects[1]!.slug);
  });
});

describe('demonstração', () => {
  const finished = { ...getProject('fernandes-sa')!, status: 'production' as const };

  it('fica oculta enquanto o projeto não está finalizado', () => {
    expect(demoUrl({ ...finished, status: 'mvp' })).toBeUndefined();
    expect(demoUrl({ ...finished, status: 'development' })).toBeUndefined();
  });

  it('é liberada quando o projeto está finalizado', () => {
    expect(demoUrl(finished)).toBe(finished.links.demo);
  });
});

describe('código-fonte', () => {
  const finished = { ...getProject('recopa')!, status: 'production' as const };

  it('fica oculto enquanto o projeto não está finalizado', () => {
    expect(repoUrl({ ...finished, status: 'mvp' })).toBeUndefined();
    expect(repoUrl({ ...finished, status: 'development' })).toBeUndefined();
  });

  it('é liberado quando o projeto está finalizado', () => {
    expect(repoUrl(finished)).toBe(finished.links.repo);
  });
});
