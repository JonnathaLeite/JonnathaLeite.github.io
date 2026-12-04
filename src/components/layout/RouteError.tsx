import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouteError } from 'react-router';

const RELOAD_KEY = 'route-error-reload';

/** Arquivo de uma versão anterior que já não está no servidor (aba aberta durante uma publicação). */
function isStaleChunk(error: unknown) {
  return (
    error instanceof Error &&
    /dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
      error.message,
    )
  );
}

/**
 * Quando uma página não carrega porque o site foi atualizado, recarrega o endereço uma vez para
 * buscar a versão nova. Qualquer outro erro, ou uma segunda falha seguida, cai na recarga manual.
 */
export function RouteError() {
  const { t } = useTranslation();
  const error = useRouteError();
  const stale = isStaleChunk(error);
  const retry = stale && sessionStorage.getItem(RELOAD_KEY) !== window.location.pathname;

  useEffect(() => {
    if (!retry) return;
    sessionStorage.setItem(RELOAD_KEY, window.location.pathname);
    window.location.reload();
  }, [retry]);

  if (retry) return null;

  return (
    <main className="grid min-h-svh place-items-center p-6 text-center">
      <div>
        <p className="text-lg font-semibold">{t('routeError.title')}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="border-line mt-4 rounded-full border px-5 py-2 text-sm"
        >
          {t('routeError.reload')}
        </button>
      </div>
    </main>
  );
}
