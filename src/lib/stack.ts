import type { Project } from '@/data/projects/types';

/** Tecnologias ordenadas pela quantidade de projetos que as usam. */
export function rankedStack(list: Project[]): string[] {
  const counts = new Map<string, number>();
  list.forEach((project) =>
    project.stack.forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1)),
  );
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tech]) => tech);
}
