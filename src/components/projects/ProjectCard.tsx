import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tag } from '@/components/ui/Tag';
import type { Project } from '@/data/projects/types';
import { useLocale } from '@/hooks/useLocale';
import { ProjectCover } from './ProjectCover';

const MAX_TAGS = 4;

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation('projects');
  const locale = useLocale();
  const content = project.content[locale];
  const extra = project.stack.length - MAX_TAGS;

  return (
    <article
      className="group border-line bg-surface hover:border-fg/20 relative flex h-full flex-col overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40"
      data-testid="project-card"
      data-slug={project.slug}
    >
      <div className="border-line aspect-[16/10] overflow-hidden border-b">
        <ProjectCover
          project={project}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StatusBadge status={project.status} />
          <span className="text-subtle font-mono text-[11px] tracking-wide uppercase">
            {t(`categories.${project.category}`)} · {project.year}
          </span>
        </div>

        <h3 className="mt-5 text-xl font-semibold tracking-tight">
          <Link to={`/projetos/${project.slug}`} className="after:absolute after:inset-0">
            {content.title}
          </Link>
        </h3>
        <p className="text-muted mt-2 text-sm leading-relaxed">{content.summary}</p>
        <p className="border-accent/60 text-fg/80 mt-4 border-l-2 pl-3 text-sm leading-relaxed">
          {content.impact}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul className="flex flex-wrap gap-1.5" aria-label={t('case.stack')}>
            {project.stack.slice(0, MAX_TAGS).map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
            {extra > 0 && (
              <li>
                <Tag>+{extra}</Tag>
              </li>
            )}
          </ul>
          <span
            aria-hidden
            className="border-line text-muted group-hover:border-fg group-hover:bg-fg group-hover:text-bg grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300"
          >
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </span>
        </div>
        <span className="sr-only">{t('card.viewCase')}</span>
      </div>
    </article>
  );
}
