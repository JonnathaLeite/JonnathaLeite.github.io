import { useTranslation } from 'react-i18next';
import { toLocale } from '@/i18n';
import type { Locale } from '@/i18n/locales';

export function useLocale(): Locale {
  const { i18n } = useTranslation();
  return toLocale(i18n.resolvedLanguage ?? i18n.language);
}
