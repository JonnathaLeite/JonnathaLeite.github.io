import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { site } from '@/config/site';

export function Logo() {
  const { t } = useTranslation();
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label={`${site.name} · ${t('nav.home')}`}
    >
      <span
        aria-hidden
        className="bg-fg text-bg grid size-8 place-items-center rounded-lg font-mono text-xs font-bold tracking-tight"
      >
        {site.shortName}
      </span>
      <span className="text-[15px] font-semibold tracking-tight">{site.name}</span>
    </Link>
  );
}
