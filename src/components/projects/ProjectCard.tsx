import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { StatusBadge } from '@/components/ui/StatusBadge';
import type { Project } from '@/data/projects/types';
import { useLocale } from '@/hooks/useLocale';
import { categoryIcon } from './categoryIcon';
import { ProjectCover } from './ProjectCover';

/** Frente do card: faixa com o tipo de projeto em linguagem simples. */
function Banner({ project }: { project: Project }) {
  const locale = useLocale();
  const content = project.content[locale];
  const Icon = categoryIcon[project.category];

  return (
    <div
      className="relative flex size-full flex-col justify-between overflow-hidden p-6 text-white"
      style={{
        background: `radial-gradient(90% 110% at 0% 0%, ${project.accent}cc, transparent 62%), radial-gradient(80% 90% at 100% 100%, ${project.accent}66, transparent 60%), #0b0b10`,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.09)_1px,transparent_1px)] [mask-image:linear-gradient(135deg,#000,transparent_75%)] [background-size:28px_28px] opacity-[0.35]"
      />
      <Icon
        aria-hidden
        strokeWidth={1.2}
        className="absolute -right-6 -bottom-8 size-44 text-white/[0.07]"
      />
      <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide backdrop-blur">
        <Icon size={13} aria-hidden />
        {content.title}
      </span>
      <p className="relative max-w-[16ch] text-[1.65rem] leading-[1.1] font-semibold tracking-tight text-balance sm:text-3xl">
        {content.banner}
      </p>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation('projects');
  const locale = useLocale();
  const content = project.content[locale];
  const [flipped, setFlipped] = useState(false);

  return (
    <article
      className="group border-line bg-surface hover:border-fg/20 relative flex h-full flex-col overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40"
      data-testid="project-card"
      data-slug={project.slug}
    >
      <div
        className="flip-scene border-line relative aspect-[16/11] border-b"
        data-flipped={flipped}
      >
        <div className="flip-inner relative size-full">
          <div className="flip-face absolute inset-0">
            <Banner project={project} />
          </div>
          <div className="flip-face flip-back bg-surface-2 absolute inset-0 overflow-hidden">
            <ProjectCover project={project} />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
              {t('card.inside')}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-pressed={flipped}
        className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur transition-colors hover:bg-black/75"
      >
        <RefreshCw size={12} aria-hidden />
        {t('card.flip')}
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StatusBadge status={project.status} />
          <span className="text-subtle text-xs">{t(`categories.${project.category}`)}</span>
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight">
          <Link to={`/projetos/${project.slug}`} className="after:absolute after:inset-0">
            {content.title}
          </Link>
        </h3>
        <p className="text-muted mt-2 text-sm leading-relaxed">{content.summary}</p>

        <span className="text-fg mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">
          {t('card.viewCase')}
          <span
            aria-hidden
            className="border-line text-muted group-hover:border-fg group-hover:bg-fg group-hover:text-bg grid size-8 place-items-center rounded-full border transition-all duration-300"
          >
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </span>
        </span>
      </div>
    </article>
  );
}
