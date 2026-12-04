import type { Locale } from '@/i18n/locales';

/**
 * Dados da marca e canais de contato. Campos vazios ocultam o canal correspondente no site.
 * Textos que mudam com o idioma (slogan, bio) ficam em src/i18n/locales/<idioma>/common.json.
 */
export interface SiteConfig {
  /** Nome da marca exibido no cabeçalho, rodapé e títulos. */
  name: string;
  /** Nome do responsável, usado na seção Sobre e nos documentos legais. */
  owner: string;
  /** Monograma do logotipo. */
  shortName: string;
  /** Logotipo em duas linhas (destaque e complemento). Sem ele, o nome aparece em uma linha. */
  wordmark?: [string, string];
  /** Domínio público, sem barra final. */
  url: string;
  /** Subcaminho de publicação: '/' para domínio próprio ou usuario.github.io, '/repo/' para páginas de projeto. */
  basePath: string;
  email: string;
  /** Somente dígitos, com DDI e DDD (ex.: 5569999999999). */
  whatsapp: string;
  github: string;
  linkedin: string;
  available: boolean;
  defaultLocale: Locale;
  /** CPF ou CNPJ exibido nos documentos legais. Vazio oculta a linha. */
  document: string;
  /** Cidade e UF do responsável (ex.: Ji-Paraná/RO). Vazio oculta a linha. */
  city: string;
  /** Data (AAAA-MM-DD) da última revisão dos documentos legais. */
  legalUpdatedAt: string;
}

export const site: SiteConfig = {
  name: 'JL Inovações Tecnológicas',
  owner: 'Jonnatha Leite',
  shortName: 'JL',
  wordmark: ['JL Inovações', 'Tecnológicas'],
  url: 'https://jonnathaleite.github.io',
  basePath: '/',
  email: 'leite.jonnatha@gmail.com',
  whatsapp: '',
  github: 'https://github.com/JonnathaLeite',
  linkedin: '',
  available: true,
  defaultLocale: 'pt-BR',
  document: '',
  city: '',
  legalUpdatedAt: '2026-12-04',
};
