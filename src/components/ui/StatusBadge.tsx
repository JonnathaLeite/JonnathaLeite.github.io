import { useTranslation } from 'react-i18next';
import type { Status } from '@/data/projects';
import { cn } from '@/lib/cn';

const styles: Record<Status, string> = {
  production: 'text-ok bg-ok/10 ring-ok/25',
  mvp: 'text-accent bg-accent/10 ring-accent/25',
  development: 'text-amber-600 bg-amber-500/10 ring-amber-500/25 dark:text-amber-400',
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const { t } = useTranslation('projects');
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide uppercase ring-1 ring-inset',
        styles[status],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-1.5 rounded-full bg-current',
          status === 'production' && 'animate-pulse',
        )}
      />
      {t(`status.${status}`)}
    </span>
  );
}
