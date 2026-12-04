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
      title: 'Recopa',
      banner: 'Site para PetShop e Hospital Veterinário',
      summary:
        'Site de um petshop e hospital veterinário 24 horas, com loja de produtos, planos de banho e pedidos pelo WhatsApp.',
      impact:
        'A própria equipe atualiza preços, banners e produtos em uma planilha do Google, sem precisar chamar um programador.',
      overview:
        'Site da Recopa, em Ji-Paraná (RO), com três páginas: início, petshop e hospital. Mostra os banners de promoções, os planos de banho, a loja de produtos, a equipe veterinária e como chegar a cada unidade.',
      problem:
        'O negócio precisava apresentar duas lojas e um hospital que funciona 24 horas, mudar preços e promoções com facilidade e transformar as visitas ao site em conversas no WhatsApp.',
      audience:
        'Donos de cães e gatos da cidade que procuram atendimento veterinário, banho e tosa ou produtos para o dia a dia.',
      highlights: [
        'Preços, banners e produtos atualizados por uma planilha simples.',
        'Se a planilha tiver algum problema, o site continua no ar com as informações completas.',
        'Loja com busca e carrinho que envia o pedido direto para o WhatsApp da unidade escolhida.',
        'Botões "Como chegar" que abrem o Google Maps ou o Waze.',
        'Funciona bem no celular, no tablet e no computador.',
        'Testado automaticamente antes de cada publicação.',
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
      title: 'Recopa',
      banner: 'Pet Shop and Veterinary Hospital Website',
      summary:
        'Website for a pet shop and 24-hour veterinary hospital, with a product store, bath plans and orders through WhatsApp.',
      impact:
        'The team updates prices, banners and products in a Google spreadsheet, with no need to call a developer.',
      overview:
        'Website for Recopa, in Ji-Paraná (Rondônia, Brazil), with three pages: home, pet shop and hospital. It shows promotion banners, bath plans, the product store, the veterinary team and directions to each location.',
      problem:
        'The business needed to present two stores and a hospital open 24 hours, change prices and promotions easily and turn website visits into WhatsApp conversations.',
      audience:
        'Local dog and cat owners looking for veterinary care, grooming or everyday pet products.',
      highlights: [
        'Prices, banners and products updated through a simple spreadsheet.',
        'If the spreadsheet has a problem, the site stays online with all its information.',
        'Store with search and a cart that sends the order straight to the WhatsApp of the chosen location.',
        '"Directions" buttons that open Google Maps or Waze.',
        'Works well on phones, tablets and computers.',
        'Automatically tested before every release.',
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
      title: 'Recopa',
      banner: 'Sitio para Pet Shop y Hospital Veterinario',
      summary:
        'Sitio de un pet shop y hospital veterinario 24 horas, con tienda de productos, planes de baño y pedidos por WhatsApp.',
      impact:
        'El propio equipo actualiza precios, banners y productos en una planilla de Google, sin necesidad de llamar a un programador.',
      overview:
        'Sitio de Recopa, en Ji-Paraná (Rondônia, Brasil), con tres páginas: inicio, pet shop y hospital. Muestra los banners de promociones, los planes de baño, la tienda de productos, el equipo veterinario y cómo llegar a cada local.',
      problem:
        'El negocio necesitaba presentar dos tiendas y un hospital que funciona 24 horas, cambiar precios y promociones con facilidad y convertir las visitas al sitio en conversaciones por WhatsApp.',
      audience:
        'Dueños de perros y gatos de la ciudad que buscan atención veterinaria, baño y peluquería o productos para el día a día.',
      highlights: [
        'Precios, banners y productos actualizados en una planilla simple.',
        'Si la planilla tiene algún problema, el sitio sigue en línea con toda la información.',
        'Tienda con búsqueda y carrito que envía el pedido directo al WhatsApp del local elegido.',
        'Botones "Cómo llegar" que abren Google Maps o Waze.',
        'Funciona bien en el celular, la tablet y la computadora.',
        'Probado automáticamente antes de cada publicación.',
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
