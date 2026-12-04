import type { Project } from '@/data/projects/types';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/cn';
import { asset } from '@/lib/seo';
import { categoryIcon } from './categoryIcon';

interface ProjectCoverProps {
  project: Project;
  className?: string;
  eager?: boolean;
}

/** Capa do projeto: a imagem cadastrada ou, na falta dela, uma capa gerada com a cor do projeto. */
export function ProjectCover({ project, className, eager = false }: ProjectCoverProps) {
  const locale = useLocale();
  const content = project.content[locale];
  const Icon = categoryIcon[project.category];

  if (project.media.cover) {
    return (
      <img
        src={asset(project.media.cover.src)}
        alt={project.media.cover.alt[locale]}
        width={1440}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('size-full object-cover object-top', className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={content.title}
      className={cn('relative grid size-full place-items-center overflow-hidden', className)}
      style={{
        background: `radial-gradient(120% 120% at 0% 0%, ${project.accent}55, transparent 60%), radial-gradient(100% 100% at 100% 100%, ${project.accent}33, transparent 55%), var(--surface-2)`,
      }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:none] opacity-70" />
      <div className="relative flex flex-col items-center gap-4 text-center">
        <span
          className="border-line bg-surface/80 grid size-14 place-items-center rounded-2xl border shadow-sm backdrop-blur"
          style={{ color: project.accent }}
        >
          <Icon size={26} aria-hidden />
        </span>
        <span className="text-2xl font-semibold tracking-tight sm:text-3xl">{content.title}</span>
      </div>
    </div>
  );
}
