import { createBrowserRouter } from 'react-router';
import { Layout } from '@/components/layout/Layout';
import { RouteError } from '@/components/layout/RouteError';
import { LEGAL_PAGES } from '@/config/legal';
import Home from '@/pages/Home';
import { LegalPage } from '@/pages/Legal';

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      errorElement: <RouteError />,
      children: [
        { index: true, element: <Home /> },
        {
          path: 'projetos/:slug',
          lazy: async () => ({ Component: (await import('@/pages/CaseStudy')).default }),
        },
        ...LEGAL_PAGES.map(({ document, path }) => ({
          path: path.slice(1),
          element: <LegalPage document={document} />,
        })),
        {
          path: '*',
          lazy: async () => ({ Component: (await import('@/pages/NotFound')).default }),
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
