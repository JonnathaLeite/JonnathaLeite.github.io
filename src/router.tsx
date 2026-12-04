import { createBrowserRouter } from 'react-router';
import { Layout } from '@/components/layout/Layout';
import { LEGAL_PAGES } from '@/config/legal';
import Home from '@/pages/Home';

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: 'projetos/:slug',
          lazy: async () => ({ Component: (await import('@/pages/CaseStudy')).default }),
        },
        ...LEGAL_PAGES.map(({ document, path }) => ({
          path: path.slice(1),
          lazy: async () => {
            const { LegalPage } = await import('@/pages/Legal');
            return { Component: () => <LegalPage document={document} /> };
          },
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
