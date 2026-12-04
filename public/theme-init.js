/*
 * Aplica tema e idioma antes da primeira pintura, para a página não piscar.
 * Fica fora do HTML para permitir a Content-Security-Policy "script-src 'self'".
 * As chaves 'theme' e 'lang' são as mesmas de src/lib/theme.ts e src/i18n/index.ts.
 */
(function () {
  try {
    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    const dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) root.classList.add('dark');
    root.style.colorScheme = dark ? 'dark' : 'light';
    const lang = (localStorage.getItem('lang') || navigator.language || 'pt-BR').toLowerCase();
    root.lang = lang.indexOf('es') === 0 ? 'es' : lang.indexOf('en') === 0 ? 'en' : 'pt-BR';
  } catch {
    /* armazenamento bloqueado: o app aplica o tema do sistema ao iniciar */
  }
})();
