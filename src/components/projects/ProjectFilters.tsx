import { Search, X } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import type { Category } from '@/data/projects/types';
import { cn } from '@/lib/cn';
import { categoryIcon } from './categoryIcon';

export type CategoryFilter = Category | 'all';

interface ProjectFiltersProps {
  categories: Category[];
  category: CategoryFilter;
  query: string;
  onCategoryChange: (category: CategoryFilter) => void;
  onQueryChange: (query: string) => void;
}

export function ProjectFilters({
  categories,
  category,
  query,
  onCategoryChange,
  onQueryChange,
}: ProjectFiltersProps) {
  const { t } = useTranslation('projects');
  const searchId = useId();
  const options: CategoryFilter[] = ['all', ...categories];

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div role="group" aria-label={t('filters.label')} className="-mx-1 flex flex-wrap gap-2 px-1">
        {options.map((option) => {
          const active = option === category;
          const Icon = option === 'all' ? null : categoryIcon[option];
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(option)}
              className={cn(
                'inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-all duration-200',
                active
                  ? 'border-fg bg-fg text-bg'
                  : 'border-line bg-surface text-muted hover:border-fg/30 hover:text-fg',
              )}
            >
              {Icon && <Icon size={14} aria-hidden />}
              {option === 'all' ? t('filters.all') : t(`categories.${option}`)}
            </button>
          );
        })}
      </div>

      <div className="relative w-full lg:w-80">
        <label htmlFor={searchId} className="sr-only">
          {t('filters.searchLabel')}
        </label>
        <Search
          size={16}
          aria-hidden
          className="text-subtle pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
        />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t('filters.searchPlaceholder')}
          autoComplete="off"
          className="border-line bg-surface placeholder:text-subtle focus:border-accent h-10 w-full rounded-full border pr-10 pl-10 text-sm focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label={t('filters.clear')}
            className="text-subtle hover:bg-surface-2 hover:text-fg absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full"
          >
            <X size={14} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}
