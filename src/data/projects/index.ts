import fernandesSa from './fernandes-sa';
import rebanho from './rebanho';
import recopa from './recopa';
import { CATEGORIES, type Category, type Locale, type Project, type ProjectContent } from './types';

/** Ordem de exibição na vitrine. Para publicar um projeto novo, importe o arquivo e inclua-o aqui. */
export const projects: Project[] = [rebanho, recopa, fernandesSa];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Categorias com pelo menos um projeto, na ordem definida em CATEGORIES. */
export function usedCategories(list: Project[] = projects): Category[] {
  return CATEGORIES.filter((category) => list.some((project) => project.category === category));
}

export function contentFor(project: Project, locale: Locale): ProjectContent {
  return project.content[locale];
}

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

export function filterProjects(
  list: Project[],
  locale: Locale,
  category: Category | 'all',
  query: string,
): Project[] {
  const term = normalize(query);
  return list.filter((project) => {
    if (category !== 'all' && project.category !== category) return false;
    if (!term) return true;
    const content = project.content[locale];
    const haystack = normalize(
      [content.title, content.banner, content.summary, content.impact, ...project.stack].join(' '),
    );
    return term.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export function adjacentProjects(slug: string): { previous?: Project; next?: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return {};
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

export * from './types';
