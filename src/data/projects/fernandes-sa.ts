import { defineProject } from './types';

const base = 'images/projects/fernandes-sa';

export default defineProject({
  slug: 'fernandes-sa',
  category: 'web',
  status: 'mvp',
  year: 2026,
  featured: true,
  accent: '#6e2a35',
  stack: [
    'Python',
    'HTML',
    'CSS',
    'JavaScript',
    'WordPress',
    'PHP',
    'Pillow',
    'FFmpeg',
    'pytest',
    'Playwright',
    'Ruff',
    'Prettier',
    'GitHub Actions',
  ],
  links: {
    demo: 'https://jonnathaleite.github.io/fernandes-sa-esboco/',
    repo: 'https://github.com/JonnathaLeite/fernandes-sa-esboco',
  },
  media: {
    cover: {
      src: `${base}/index-desktop.webp`,
      variant: 'desktop',
      alt: {
        'pt-BR': 'Página inicial do site da Fernandes & Sá Advocacia',
        en: 'Fernandes & Sá Advocacia home page',
        es: 'Página de inicio del sitio de Fernandes & Sá Advocacia',
      },
    },
    gallery: [
      {
        src: `${base}/servicos-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Página de serviços de Direito Previdenciário',
          en: 'Social security law services page',
          es: 'Página de servicios de derecho previsional',
        },
      },
      {
        src: `${base}/duvidas-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Página de dúvidas respondidas em vídeo',
          en: 'Frequently asked questions answered in video',
          es: 'Página de preguntas frecuentes respondidas en video',
        },
      },
      {
        src: `${base}/index-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Página inicial no celular',
          en: 'Home page on a phone',
          es: 'Página de inicio en el celular',
        },
      },
      {
        src: `${base}/servicos-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Serviços no celular',
          en: 'Services on a phone',
          es: 'Servicios en el celular',
        },
      },
    ],
  },
  content: {
    'pt-BR': {
      title: 'Fernandes & Sá Advocacia',
      banner: 'Site para Escritório de Advocacia',
      summary: 'Site e blog de um escritório especializado em aposentadorias e benefícios do INSS.',
      impact:
        'Um site profissional com artigos e vídeos que explicam, em linguagem simples, as dúvidas mais comuns dos clientes do escritório.',
      overview:
        'Site do escritório Fernandes & Sá, em Ji-Paraná (RO), com serviços, profissionais, dúvidas respondidas em vídeo, blog, contato e políticas. O mesmo conteúdo pode ser publicado como site simples ou em WordPress, onde o próprio escritório escreve e publica os artigos.',
      problem:
        'O escritório precisava de uma presença profissional na internet, publicar conteúdo informativo com frequência e seguir as regras de publicidade da OAB.',
      audience:
        'Pessoas que buscam orientação sobre aposentadoria, BPC/LOAS, auxílio-doença, pensão e recursos ao INSS.',
      highlights: [
        'Páginas de serviços que explicam cada benefício do INSS de forma clara.',
        'Dúvidas frequentes respondidas em vídeos curtos.',
        'Blog para o escritório publicar artigos.',
        'Pode ser publicado como site simples ou em WordPress, conforme a necessidade do cliente.',
        'Sem rastreadores de terceiros, respeitando a privacidade de quem visita.',
        'Fácil de usar no celular e acessível para quem navega pelo teclado.',
      ],
      architecture: [
        {
          name: 'Fonte',
          description:
            'Páginas, artigos e partes do layout em HTML com metadados e marcadores, mais o conteúdo dos serviços em Python.',
        },
        {
          name: 'Gerador',
          description:
            'Construtor do site estático, componentes e destinos que traduzem os links para cada formato de publicação.',
        },
        {
          name: 'Mídia',
          description:
            'Funções de desenho comuns para capas e vídeos, renderizados com Pillow e codificados com FFmpeg.',
        },
        {
          name: 'Qualidade',
          description:
            'pytest cobrindo páginas geradas, tema WordPress e navegador com Playwright; Ruff, Prettier e CI a cada push.',
        },
      ],
      decisions: [
        {
          title: 'Gerador próprio só com a biblioteca padrão',
          rationale:
            'Sem dependências em produção e com controle total sobre a saída, que precisa servir ao HTML estático e ao PHP do WordPress.',
        },
        {
          title: 'Páginas geradas versionadas',
          rationale:
            'O GitHub Pages publica a raiz da branch; um teste acusa quando as páginas ficaram desatualizadas em relação à fonte.',
        },
        {
          title: 'Mídia produzida por código',
          rationale:
            'Capas e vídeos seguem a identidade visual automaticamente e podem ser refeitos quando o texto muda.',
        },
      ],
    },
    en: {
      title: 'Fernandes & Sá Advocacia',
      banner: 'Law Firm Website',
      summary:
        'Website and blog for a law firm specialized in retirement and social security benefits.',
      impact:
        'A professional website with articles and videos that explain, in plain language, the questions clients ask most.',
      overview:
        'Website for the Fernandes & Sá law firm, in Ji-Paraná (Rondônia, Brazil), with services, team, questions answered in video, blog, contact and policies. The same content can be published as a simple website or on WordPress, where the firm writes and publishes its own articles.',
      problem:
        'The firm needed a professional online presence, to publish informative content often and to follow the Brazilian Bar Association advertising rules.',
      audience:
        'People seeking guidance on retirement, disability and survivor benefits, and appeals to the Brazilian social security agency (INSS).',
      highlights: [
        'Service pages that clearly explain each social security benefit.',
        'Frequently asked questions answered in short videos.',
        'Blog for the firm to publish articles.',
        "Can be published as a simple website or on WordPress, depending on the client's needs.",
        "No third-party trackers, respecting visitors' privacy.",
        'Easy to use on phones and accessible for keyboard users.',
      ],
      architecture: [
        {
          name: 'Source',
          description:
            'Pages, articles and layout parts in HTML with metadata and placeholders, plus service content in Python.',
        },
        {
          name: 'Generator',
          description:
            'Static site builder, components and targets that translate links for each publishing format.',
        },
        {
          name: 'Media',
          description:
            'Shared drawing functions for covers and videos, rendered with Pillow and encoded with FFmpeg.',
        },
        {
          name: 'Quality',
          description:
            'pytest covering generated pages, the WordPress theme and the browser with Playwright; Ruff, Prettier and CI on every push.',
        },
      ],
      decisions: [
        {
          title: 'Custom generator on the standard library',
          rationale:
            'No production dependencies and full control over the output, which must serve both static HTML and WordPress PHP.',
        },
        {
          title: 'Generated pages under version control',
          rationale:
            'GitHub Pages publishes the branch root; a test flags when pages are out of date with the source.',
        },
        {
          title: 'Media produced in code',
          rationale:
            'Covers and videos follow the visual identity automatically and can be rebuilt whenever the text changes.',
        },
      ],
    },
    es: {
      title: 'Fernandes & Sá Advocacia',
      banner: 'Sitio para Despacho de Abogados',
      summary:
        'Sitio y blog de un despacho especializado en jubilaciones y beneficios de la seguridad social.',
      impact:
        'Un sitio profesional con artículos y videos que explican, en lenguaje simple, las dudas más comunes de los clientes del despacho.',
      overview:
        'Sitio del despacho Fernandes & Sá, en Ji-Paraná (Rondônia, Brasil), con servicios, profesionales, dudas respondidas en video, blog, contacto y políticas. El mismo contenido puede publicarse como sitio simple o en WordPress, donde el propio despacho escribe y publica los artículos.',
      problem:
        'El despacho necesitaba una presencia profesional en internet, publicar contenido informativo con frecuencia y seguir las reglas de publicidad del Colegio de Abogados de Brasil.',
      audience:
        'Personas que buscan orientación sobre jubilación, beneficios por incapacidad, pensiones y recursos ante la seguridad social brasileña (INSS).',
      highlights: [
        'Páginas de servicios que explican cada beneficio de forma clara.',
        'Preguntas frecuentes respondidas en videos cortos.',
        'Blog para que el despacho publique artículos.',
        'Puede publicarse como sitio simple o en WordPress, según la necesidad del cliente.',
        'Sin rastreadores de terceros, respetando la privacidad de quien visita.',
        'Fácil de usar en el celular y accesible para quien navega con el teclado.',
      ],
      architecture: [
        {
          name: 'Fuente',
          description:
            'Páginas, artículos y partes del diseño en HTML con metadatos y marcadores, más el contenido de los servicios en Python.',
        },
        {
          name: 'Generador',
          description:
            'Constructor del sitio estático, componentes y destinos que traducen los enlaces para cada formato de publicación.',
        },
        {
          name: 'Medios',
          description:
            'Funciones de dibujo comunes para portadas y videos, renderizados con Pillow y codificados con FFmpeg.',
        },
        {
          name: 'Calidad',
          description:
            'pytest cubriendo páginas generadas, tema de WordPress y navegador con Playwright; Ruff, Prettier y CI en cada push.',
        },
      ],
      decisions: [
        {
          title: 'Generador propio con la biblioteca estándar',
          rationale:
            'Sin dependencias en producción y con control total sobre la salida, que debe servir al HTML estático y al PHP de WordPress.',
        },
        {
          title: 'Páginas generadas versionadas',
          rationale:
            'GitHub Pages publica la raíz de la rama; una prueba avisa cuando las páginas quedaron desactualizadas respecto de la fuente.',
        },
        {
          title: 'Medios generados por código',
          rationale:
            'Portadas y videos siguen la identidad visual automáticamente y se pueden rehacer cuando cambia el texto.',
        },
      ],
    },
  },
});
