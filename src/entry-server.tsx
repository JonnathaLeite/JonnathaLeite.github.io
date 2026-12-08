/**
 * Renderiza cada rota em HTML durante a publicação (scripts/prerender.ts), para que buscadores
 * e assistentes de IA, que em geral não executam JavaScript, leiam o conteúdo completo da página.
 * No navegador o React monta a página do zero, como antes.
 */
import './i18n';
import i18n from 'i18next';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { site } from '@/config/site';
import { routes } from './routes';

const handler = createStaticHandler(routes, { basename: import.meta.env.BASE_URL });

export async function render(path: string): Promise<string> {
  await i18n.changeLanguage(site.defaultLocale);
  const context = await handler.query(new Request(new URL(path, site.url)));
  if (context instanceof Response) throw new Error(`rota ${path} redirecionou`);
  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );
}
