import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles/globals.css';
import './i18n';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { initTheme } from '@/lib/theme';
import { router } from './router';

initTheme();

const container = document.getElementById('root')!;
// A cópia estática gerada na publicação (scripts/prerender.ts) dá lugar à página interativa.
container.replaceChildren();
container.removeAttribute('data-prerendered');

createRoot(container).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
