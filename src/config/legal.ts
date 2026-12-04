/** Documentos legais publicados no site. Rotas, rodapé, pré-renderização e sitemap leem daqui. */
export const LEGAL_PAGES = [
  { document: 'privacy', path: '/privacidade' },
  { document: 'terms', path: '/termos' },
  { document: 'cookies', path: '/cookies' },
] as const;

export type LegalDocument = (typeof LEGAL_PAGES)[number]['document'];
