import { createBrowserRouter } from 'react-router';
import { Layout } from '@/components/layout/Layout';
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
        {
          path: 'privacidade',
          lazy: async () => ({ Component: (await import('@/pages/Privacy')).default }),
        },
        {
          path: '*',
          lazy: async () => ({ Component: (await import('@/pages/NotFound')).default }),
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
