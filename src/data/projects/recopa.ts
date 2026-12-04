import { defineProject } from './types';

const base = 'images/projects/recopa';

export default defineProject({
  slug: 'recopa',
  category: 'web',
  status: 'mvp',
  year: 2026,
  featured: true,
  accent: '#f2b705',
  stack: ['HTML', 'CSS', 'JavaScript', 'Google Sheets', 'SVG', 'Python', 'Playwright'],
  links: {
    repo: 'https://github.com/JonnathaLeite/recopa-esboco',
  },
  media: {
    cover: {
      src: `${base}/index-desktop.webp`,
      variant: 'desktop',
      alt: {
        'pt-BR':
          'Página inicial do site da Recopa com o banner da marca e o destaque do hospital 24 horas',
        en: 'Recopa home page with the brand banner and the 24-hour hospital highlight',
        es: 'Página de inicio de Recopa con el banner de la marca y el destacado del hospital 24 horas',
      },
    },
    gallery: [
      {
        src: `${base}/petshop-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Página do petshop com os planos de banho ilimitado e o carrinho',
          en: 'Pet shop page with unlimited bath plans and the cart',
          es: 'Página del pet shop con los planes de baño ilimitado y el carrito',
        },
      },
      {
        src: `${base}/hospital-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Página do hospital veterinário 24 horas',
          en: '24-hour veterinary hospital page',
          es: 'Página del hospital veterinario 24 horas',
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
        src: `${base}/petshop-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Planos de banho no celular',
          en: 'Bath plans on a phone',
          es: 'Planes de baño en el celular',
        },
      },
    ],
  },
  content: {
    'pt-BR': {
      title: 'Recopa · Petshop e Hospital Veterinário 24h',
      summary:
        'Site do petshop e hospital veterinário 24 horas, com loja, planos de banho e pedidos pelo WhatsApp.',
      impact:
        'Conteúdo editado por uma planilha do Google, sem painel nem servidor, e site que nunca fica em branco graças aos dados de reserva.',
      overview:
        'Site estático da Recopa, em Ji-Paraná (RO), com três páginas: início, petshop e hospital. Reúne banners, planos de banho ilimitado, catálogo de produtos com carrinho, equipe veterinária e rotas até as unidades. Funciona em qualquer hospedagem comum, sem etapa de build.',
      problem:
        'O negócio precisava mostrar duas lojas e um hospital 24 horas, atualizar preços, banners e produtos sem depender de um desenvolvedor e transformar visitas em contatos pelo WhatsApp.',
      audience:
        'Tutores de cães e gatos da cidade que procuram atendimento veterinário, banho e tosa ou produtos para o dia a dia.',
      highlights: [
        'Dados vindos de uma planilha do Google, com cache no navegador e linhas desativadas pela coluna "Ativo".',
        'Dados de reserva por seção: se a planilha falhar ou vier vazia, o site continua completo.',
        'Loja com filtros, busca, ordenação e carrinho que envia o pedido ao WhatsApp da unidade escolhida.',
        'Carrossel que lê a cor das bordas de cada banner para compor a faixa de fundo.',
        '"Como chegar" com mapa e atalhos para Google Maps e Waze.',
        '60 testes automatizados: links, ícones, acessibilidade básica, loja, carrinho e 8 larguras de tela de 360 a 1920 px.',
      ],
      architecture: [
        {
          name: 'Páginas',
          description:
            'HTML semântico e CSS organizado em seções numeradas, com ícones reunidos em um único sprite SVG.',
        },
        {
          name: 'Núcleo',
          description:
            'JavaScript sem framework, em módulos isolados (banners, planos, loja, equipe) com um único objeto global.',
        },
        {
          name: 'Conteúdo',
          description:
            'Planilha do Google como fonte de dados, com os mesmos campos dos dados de reserva versionados no código.',
        },
        {
          name: 'Qualidade',
          description:
            'Testes automatizados em Python com Playwright rodando o site em várias larguras.',
        },
      ],
      decisions: [
        {
          title: 'Sem framework e sem build',
          rationale:
            'O cliente pode hospedar em qualquer serviço comum enviando os arquivos, com carregamento rápido e manutenção simples.',
        },
        {
          title: 'Planilha como painel de conteúdo',
          rationale:
            'A equipe já sabe usar planilhas; preços, banners e produtos mudam sem acessar código nem painel administrativo.',
        },
        {
          title: 'Fallback por seção',
          rationale:
            'Cada parte do conteúdo tem dados de reserva, então uma falha na planilha nunca deixa uma página vazia.',
        },
      ],
    },
    en: {
      title: 'Recopa · Pet Shop and 24h Veterinary Hospital',
      summary:
        'Website for a pet shop and 24-hour veterinary hospital, with a store, bath plans and orders through WhatsApp.',
      impact:
        'Content edited in a Google spreadsheet with no admin panel or server, and a site that never goes blank thanks to fallback data.',
      overview:
        'Static website for Recopa, in Ji-Paraná (Rondônia, Brazil), with three pages: home, pet shop and hospital. It brings together banners, unlimited bath plans, a product catalog with cart, the veterinary team and directions to each location. It runs on any regular hosting with no build step.',
      problem:
        'The business needed to present two stores and a 24-hour hospital, update prices, banners and products without depending on a developer, and turn visits into WhatsApp conversations.',
      audience:
        'Local dog and cat owners looking for veterinary care, grooming or everyday pet products.',
      highlights: [
        'Data loaded from a Google spreadsheet, cached in the browser, with rows disabled through an "Active" column.',
        'Per-section fallback data: if the spreadsheet fails or is empty, the site stays complete.',
        'Store with filters, search, sorting and a cart that sends the order to the WhatsApp of the chosen location.',
        'Carousel that reads the edge color of each banner to build the background band.',
        '"Directions" section with a map and shortcuts to Google Maps and Waze.',
        '60 automated tests: links, icons, basic accessibility, store, cart and 8 screen widths from 360 to 1920 px.',
      ],
      architecture: [
        {
          name: 'Pages',
          description:
            'Semantic HTML and CSS organized in numbered sections, with icons gathered in a single SVG sprite.',
        },
        {
          name: 'Core',
          description:
            'Framework-free JavaScript in isolated modules (banners, plans, store, team) with a single global object.',
        },
        {
          name: 'Content',
          description:
            'Google spreadsheet as the data source, using the same fields as the fallback data versioned in the code.',
        },
        {
          name: 'Quality',
          description:
            'Automated Python tests with Playwright running the site across several widths.',
        },
      ],
      decisions: [
        {
          title: 'No framework, no build',
          rationale:
            'The client can host it anywhere by uploading the files, with fast loading and simple maintenance.',
        },
        {
          title: 'Spreadsheet as the content panel',
          rationale:
            'The team already knows spreadsheets; prices, banners and products change without touching code or an admin panel.',
        },
        {
          title: 'Per-section fallback',
          rationale:
            'Every piece of content has fallback data, so a spreadsheet failure never leaves a page empty.',
        },
      ],
    },
    es: {
      title: 'Recopa · Pet Shop y Hospital Veterinario 24h',
      summary:
        'Sitio de un pet shop y hospital veterinario 24 horas, con tienda, planes de baño y pedidos por WhatsApp.',
      impact:
        'Contenido editado en una planilla de Google, sin panel ni servidor, y un sitio que nunca queda en blanco gracias a los datos de respaldo.',
      overview:
        'Sitio estático de Recopa, en Ji-Paraná (Rondônia, Brasil), con tres páginas: inicio, pet shop y hospital. Reúne banners, planes de baño ilimitado, catálogo de productos con carrito, equipo veterinario y cómo llegar a cada local. Funciona en cualquier hosting común, sin etapa de build.',
      problem:
        'El negocio necesitaba presentar dos tiendas y un hospital 24 horas, actualizar precios, banners y productos sin depender de un desarrollador y convertir visitas en conversaciones por WhatsApp.',
      audience:
        'Dueños de perros y gatos de la ciudad que buscan atención veterinaria, baño y peluquería o productos para el día a día.',
      highlights: [
        'Datos cargados desde una planilla de Google, con caché en el navegador y filas desactivadas por la columna "Activo".',
        'Datos de respaldo por sección: si la planilla falla o llega vacía, el sitio sigue completo.',
        'Tienda con filtros, búsqueda, orden y carrito que envía el pedido al WhatsApp del local elegido.',
        'Carrusel que lee el color de los bordes de cada banner para componer la franja de fondo.',
        '"Cómo llegar" con mapa y accesos a Google Maps y Waze.',
        '60 pruebas automatizadas: enlaces, íconos, accesibilidad básica, tienda, carrito y 8 anchos de pantalla de 360 a 1920 px.',
      ],
      architecture: [
        {
          name: 'Páginas',
          description:
            'HTML semántico y CSS organizado en secciones numeradas, con íconos reunidos en un único sprite SVG.',
        },
        {
          name: 'Núcleo',
          description:
            'JavaScript sin framework, en módulos aislados (banners, planes, tienda, equipo) con un único objeto global.',
        },
        {
          name: 'Contenido',
          description:
            'Planilla de Google como fuente de datos, con los mismos campos que los datos de respaldo versionados en el código.',
        },
        {
          name: 'Calidad',
          description:
            'Pruebas automatizadas en Python con Playwright ejecutando el sitio en varios anchos.',
        },
      ],
      decisions: [
        {
          title: 'Sin framework y sin build',
          rationale:
            'El cliente puede alojarlo en cualquier servicio común subiendo los archivos, con carga rápida y mantenimiento simple.',
        },
        {
          title: 'Planilla como panel de contenido',
          rationale:
            'El equipo ya sabe usar planillas; precios, banners y productos cambian sin tocar código ni un panel administrativo.',
        },
        {
          title: 'Respaldo por sección',
          rationale:
            'Cada parte del contenido tiene datos de respaldo, así que una falla en la planilla nunca deja una página vacía.',
        },
      ],
    },
  },
});
