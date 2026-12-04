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
      summary:
        'Site institucional e blog de um escritório de Direito Previdenciário, gerado a partir de uma única fonte.',
      impact:
        'O mesmo conteúdo publica um site estático rápido e um tema WordPress completo, além de gerar capas e vídeos das dúvidas frequentes.',
      overview:
        'Site do escritório Fernandes & Sá, em Ji-Paraná (RO), com serviços, profissionais, dúvidas em vídeo, blog, contato e políticas. Um gerador em Python, usando só a biblioteca padrão, monta as páginas a partir da pasta de fonte e entrega o resultado em dois formatos: site estático e tema WordPress.',
      problem:
        'O escritório precisava de presença profissional com conteúdo informativo frequente, liberdade para escolher entre hospedagem estática ou WordPress e publicidade dentro das regras da OAB.',
      audience:
        'Pessoas que buscam orientação sobre aposentadorias, BPC/LOAS, benefícios por incapacidade, pensões e recursos ao INSS.',
      highlights: [
        'Uma fonte, dois destinos: links resolvidos para páginas estáticas ou para rotas do WordPress.',
        'Marcador sem valor interrompe a geração, evitando publicar página quebrada.',
        'Vídeos das dúvidas frequentes e capas dos artigos gerados por código com Pillow e FFmpeg.',
        'Pacotes de publicação prontos para a Hostinger: site estático, tema e exportação dos artigos.',
        'Nenhum serviço de terceiros carregado por padrão, exceto o mapa na página de contato.',
        'Acessibilidade com navegação por teclado, foco visível e respeito a prefers-reduced-motion.',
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
      summary:
        'Corporate website and blog for a social security law firm, generated from a single source.',
      impact:
        'The same content publishes a fast static site and a complete WordPress theme, and also renders article covers and FAQ videos.',
      overview:
        'Website for the Fernandes & Sá law firm, in Ji-Paraná (Rondônia, Brazil), with services, team, video FAQs, blog, contact and policies. A Python generator using only the standard library builds the pages from a source folder and outputs two formats: a static site and a WordPress theme.',
      problem:
        'The firm needed a professional presence with frequent informative content, the freedom to choose static hosting or WordPress, and advertising within the Brazilian Bar Association rules.',
      audience:
        'People seeking guidance on retirement, BPC/LOAS assistance, disability benefits, pensions and appeals to the Brazilian social security institute (INSS).',
      highlights: [
        'One source, two targets: links resolve to static pages or to WordPress routes.',
        'A placeholder without a value stops the build, preventing a broken page from being published.',
        'FAQ videos and article covers produced in code with Pillow and FFmpeg.',
        'Deployment packages ready for Hostinger: static site, theme and article export.',
        'No third-party services loaded by default, except the map on the contact page.',
        'Accessibility with keyboard navigation, visible focus and respect for prefers-reduced-motion.',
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
      summary:
        'Sitio institucional y blog de un estudio de derecho previsional, generado a partir de una única fuente.',
      impact:
        'El mismo contenido publica un sitio estático rápido y un tema completo de WordPress, además de generar portadas y videos de las preguntas frecuentes.',
      overview:
        'Sitio del estudio Fernandes & Sá, en Ji-Paraná (Rondônia, Brasil), con servicios, profesionales, preguntas en video, blog, contacto y políticas. Un generador en Python, que usa solo la biblioteca estándar, arma las páginas a partir de una carpeta de fuentes y entrega dos formatos: sitio estático y tema de WordPress.',
      problem:
        'El estudio necesitaba presencia profesional con contenido informativo frecuente, libertad para elegir entre hosting estático o WordPress y publicidad dentro de las reglas del Colegio de Abogados de Brasil.',
      audience:
        'Personas que buscan orientación sobre jubilaciones, asistencia BPC/LOAS, beneficios por incapacidad, pensiones y recursos ante el instituto de seguridad social de Brasil (INSS).',
      highlights: [
        'Una fuente, dos destinos: los enlaces se resuelven a páginas estáticas o a rutas de WordPress.',
        'Un marcador sin valor detiene la generación y evita publicar una página rota.',
        'Videos de preguntas frecuentes y portadas de artículos generados por código con Pillow y FFmpeg.',
        'Paquetes de publicación listos para Hostinger: sitio estático, tema y exportación de artículos.',
        'Ningún servicio de terceros cargado por defecto, salvo el mapa en la página de contacto.',
        'Accesibilidad con navegación por teclado, foco visible y respeto a prefers-reduced-motion.',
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
