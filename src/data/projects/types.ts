export const LOCALES = ['pt-BR', 'en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export const CATEGORIES = ['ai-automation', 'saas', 'desktop', 'mobile', 'web'] as const;
export type Category = (typeof CATEGORIES)[number];

export const STATUSES = ['production', 'mvp', 'development'] as const;
export type Status = (typeof STATUSES)[number];

export interface ArchitectureLayer {
  name: string;
  description: string;
}

export interface Decision {
  title: string;
  rationale: string;
}

export interface ProjectContent {
  /** Nome do projeto ou do cliente. */
  title: string;
  /** Faixa da frente do card, em linguagem simples (ex.: "Site para Advocacia"). */
  banner: string;
  /** Frase curta exibida no card. */
  summary: string;
  /** Resultado concreto entregue; aparece no card e no topo do estudo de caso. */
  impact: string;
  overview: string;
  problem: string;
  audience: string;
  highlights: string[];
  /** Detalhes técnicos, exibidos recolhidos no fim do estudo de caso. */
  architecture: ArchitectureLayer[];
  decisions: Decision[];
}

export interface ProjectImage {
  /** Caminho relativo a public/, sem barra inicial. */
  src: string;
  variant?: 'desktop' | 'mobile';
  alt: Record<Locale, string>;
}

export interface Project {
  slug: string;
  category: Category;
  status: Status;
  year: number;
  featured?: boolean;
  /** Cor de destaque da capa gerada quando não há imagem. */
  accent: string;
  stack: string[];
  links: {
    demo?: string;
    repo?: string;
  };
  media: {
    cover?: ProjectImage;
    gallery: ProjectImage[];
    /** URL de incorporação (YouTube, Vimeo) ou arquivo .mp4 em public/. */
    video?: string;
  };
  content: Record<Locale, ProjectContent>;
}

export function defineProject(project: Project): Project {
  return project;
}
