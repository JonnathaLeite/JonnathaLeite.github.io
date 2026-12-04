import { AnimatePresence, m } from 'motion/react';
import { useDeferredValue, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/layout/Container';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectFilters, type CategoryFilter } from '@/components/projects/ProjectFilters';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buttonClasses } from '@/components/ui/button';
import { filterProjects, projects, usedCategories } from '@/data/projects';
import { useLocale } from '@/hooks/useLocale';
import { EASE_SMOOTH } from '@/lib/easing';

export function Projects() {
  const { t } = useTranslation('projects');
  const locale = useLocale();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const categories = useMemo(() => usedCategories(), []);
  const visible = useMemo(
    () => filterProjects(projects, locale, category, deferredQuery),
    [locale, category, deferredQuery],
  );

  const reset = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section aria-labelledby="projetos-title" id="projetos" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="projetos-title"
          index="01"
          eyebrow={t('section.eyebrow')}
          title={t('section.title')}
          subtitle={t('section.subtitle')}
        />

        <div className="mt-12">
          <ProjectFilters
            categories={categories}
            category={category}
            query={query}
            onCategoryChange={setCategory}
            onQueryChange={setQuery}
          />
          <p
            aria-live="polite"
            className="text-subtle mt-5 font-mono text-xs"
            data-testid="results-count"
          >
            {t('filters.results', { count: visible.length })}
          </p>
        </div>

        {visible.length > 0 ? (
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <m.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="border-line mt-6 flex flex-col items-center gap-5 rounded-2xl border border-dashed px-6 py-16 text-center">
            <p className="text-muted">{t('filters.empty')}</p>
            <button type="button" onClick={reset} className={buttonClasses('secondary', 'sm')}>
              {t('filters.reset')}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
