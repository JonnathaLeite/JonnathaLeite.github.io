import { useTranslation } from 'react-i18next';
import { LOCALES, type Locale } from '@/data/projects/types';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/cn';

const short: Record<Locale, string> = { 'pt-BR': 'PT', en: 'EN', es: 'ES' };

export function LanguageSwitcher({ className }: { className?: string }) {
  const { t, i18n } = useTranslation();
  const current = useLocale();

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className={cn(
        'border-line bg-surface flex items-center rounded-full border p-0.5',
        className,
      )}
    >
      {LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-pressed={active}
            title={t(`language.names.${locale}`)}
            onClick={() => void i18n.changeLanguage(locale)}
            className={cn(
              'h-7 min-w-9 rounded-full px-2 font-mono text-[11px] font-medium transition-colors',
              active ? 'bg-fg text-bg' : 'text-muted hover:text-fg',
            )}
          >
            <span aria-hidden>{short[locale]}</span>
            <span className="sr-only">{t(`language.names.${locale}`)}</span>
          </button>
        );
      })}
    </div>
  );
}
