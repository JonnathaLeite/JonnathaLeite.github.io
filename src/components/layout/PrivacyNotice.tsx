import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { buttonClasses } from '@/components/ui/button';

/** Mesma chave descrita na Política de Cookies (src/i18n/locales/<idioma>/legal.json). */
export const PRIVACY_NOTICE_KEY = 'privacy-notice';

function alreadySeen(): boolean {
  try {
    return localStorage.getItem(PRIVACY_NOTICE_KEY) === '1';
  } catch {
    return true; // armazenamento bloqueado: não insiste em mostrar o aviso a cada página
  }
}

/**
 * Aviso informativo da primeira visita. O site não usa cookies nem rastreadores,
 * então não há consentimento a pedir (Guia Orientativo sobre Cookies da ANPD): só informa e leva à política.
 */
export function PrivacyNotice() {
  const { t } = useTranslation();
  // Fora do navegador (geração das páginas estáticas) o aviso não entra no HTML.
  const [visible, setVisible] = useState(() => typeof window !== 'undefined' && !alreadySeen());

  if (!visible) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(PRIVACY_NOTICE_KEY, '1');
    } catch {
      /* sem armazenamento: o aviso some só nesta página */
    }
    setVisible(false);
  };

  return (
    <section
      aria-label={t('privacyNotice.label')}
      className="border-line bg-surface fixed inset-x-3 bottom-3 z-40 rounded-2xl border p-4 shadow-lg sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
    >
      <p className="text-muted text-sm leading-relaxed">
        {t('privacyNotice.text')}{' '}
        <Link to="/cookies" className="text-fg underline underline-offset-2">
          {t('privacyNotice.policy')}
        </Link>
      </p>
      <button type="button" onClick={dismiss} className={buttonClasses('primary', 'sm', 'mt-3')}>
        {t('privacyNotice.ok')}
      </button>
    </section>
  );
}
