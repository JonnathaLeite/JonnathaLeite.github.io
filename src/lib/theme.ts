export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';
const media = '(prefers-color-scheme: dark)';
const listeners = new Set<() => void>();

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia?.(media).matches ? 'dark' : 'light';
}

export function getTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function apply(theme: Theme, animate: boolean) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 350);
  }
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  listeners.forEach((listener) => listener());
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* armazenamento indisponível: o tema vale só para esta visita */
  }
  apply(theme, true);
}

export function initTheme() {
  apply(readStored() ?? systemTheme(), false);
  window.matchMedia?.(media).addEventListener('change', (event) => {
    if (!readStored()) apply(event.matches ? 'dark' : 'light', true);
  });
}

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
