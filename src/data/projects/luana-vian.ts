import { defineProject } from './types';

const base = 'images/projects/luana-vian';

export default defineProject({
  slug: 'luana-vian',
  category: 'web',
  status: 'mvp',
  year: 2026,
  accent: '#bba16b',
  stack: ['HTML', 'CSS', 'JavaScript', 'SVG', 'Python', 'Playwright'],
  links: {
    demo: 'https://jonnathaleite.github.io/luana-vian-esboco/',
    repo: 'https://github.com/JonnathaLeite/luana-vian-esboco',
  },
  media: {
    cover: {
      src: `${base}/inicio-desktop.webp`,
      variant: 'desktop',
      alt: {
        'pt-BR':
          'Página inicial do site da Dra. Luana Vian, com o monograma da marca e a chamada principal',
        en: 'Dr. Luana Vian home page, with the brand monogram and the main headline',
        es: 'Página de inicio del sitio de la Dra. Luana Vian, con el monograma de la marca y el titular principal',
      },
    },
    gallery: [
      {
        src: `${base}/mulher-inteira-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR':
            'Seção do programa Mulher Inteira, com a jornada de 12 semanas e o que está incluído',
          en: 'Mulher Inteira program section, with the 12-week journey and what is included',
          es: 'Sección del programa Mulher Inteira, con el recorrido de 12 semanas y lo que incluye',
        },
      },
      {
        src: `${base}/duvidas-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Perguntas frequentes sobre o atendimento on-line',
          en: 'Frequently asked questions about online care',
          es: 'Preguntas frecuentes sobre la atención en línea',
        },
      },
      {
        src: `${base}/inicio-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Página inicial no celular',
          en: 'Home page on a phone',
          es: 'Página de inicio en el celular',
        },
      },
      {
        src: `${base}/mulher-inteira-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Jornada do programa Mulher Inteira no celular',
          en: 'Mulher Inteira program journey on a phone',
          es: 'Recorrido del programa Mulher Inteira en el celular',
        },
      },
      {
        src: `${base}/menu-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Menu aberto no celular, com a seção atual destacada',
          en: 'Menu open on a phone, with the current section highlighted',
          es: 'Menú abierto en el celular, con la sección actual destacada',
        },
      },
    ],
  },
  content: {
    'pt-BR': {
      title: 'Dra. Luana Vian',
      banner: 'Site para Médica',
      summary:
        'Landing page de uma médica com atendimento on-line voltado à saúde integral da mulher.',
      impact:
        'Uma página elegante, pensada para quem chega pelo Instagram, que apresenta o programa de acompanhamento da médica e leva ao WhatsApp em um toque.',
      overview:
        'Site da Dra. Luana Vian, médica com atendimento on-line. A página apresenta a abordagem de cuidado, o programa de acompanhamento Mulher Inteira, com a jornada de 12 semanas, a consulta Ponto de Partida, como funciona a teleconsulta, perguntas frequentes e as políticas de privacidade e de cookies.',
      problem:
        'A médica precisava de um endereço próprio para o link da bio do Instagram, que transmitisse a identidade da marca, explicasse o programa de forma clara e seguisse as regras de publicidade médica do Conselho Federal de Medicina e a Lei Geral de Proteção de Dados.',
      audience:
        'Mulheres que buscam acompanhamento médico on-line, com atenção à saúde física, mental e emocional, ao sono, à rotina e à qualidade de vida.',
      highlights: [
        'Identidade visual da marca aplicada com fidelidade: paleta, monograma e tipografia.',
        'Jornada do programa Mulher Inteira apresentada passo a passo, da primeira consulta à semana 12.',
        'Botões de WhatsApp com mensagem pronta para cada serviço.',
        'Textos que seguem as normas de publicidade e telemedicina do Conselho Federal de Medicina.',
        'Sem cookies e sem rastreadores, com políticas de privacidade e de cookies próprias.',
        'Feito primeiro para o celular, leve no navegador do Instagram e acessível pelo teclado.',
      ],
      architecture: [
        {
          name: 'Páginas',
          description:
            'HTML semântico para a página principal e as políticas, com dados estruturados de médico e metadados para compartilhamento.',
        },
        {
          name: 'Estilo',
          description:
            'Um único CSS escrito à mão, mobile first, com a paleta oficial em variáveis e fontes servidas pelo próprio site.',
        },
        {
          name: 'Interação',
          description:
            'JavaScript mínimo, sem dependências: cabeçalho que ganha fundo ao rolar, menu recolhível no celular e destaque da seção visível.',
        },
        {
          name: 'Qualidade',
          description:
            'Testes de navegador com Playwright em celular e desktop: botões, links, menu, teclado, rolagem lateral de 320 a 1440 px e ausência de cookies.',
        },
      ],
      decisions: [
        {
          title: 'HTML e CSS puros, sem etapa de build',
          rationale:
            'O site abre rápido no navegador do Instagram e pode ser publicado em qualquer hospedagem apenas enviando os arquivos.',
        },
        {
          title: 'Nada carregado de outros domínios',
          rationale:
            'Fontes e imagens ficam no próprio site e uma política de segurança de conteúdo bloqueia scripts externos, o que dispensa aviso de cookies.',
        },
        {
          title: 'Contato direto pelo WhatsApp, sem formulários',
          rationale:
            'O site não coleta dados de saúde, o que simplifica a conformidade com a LGPD e reduz o caminho até o agendamento.',
        },
      ],
    },
    en: {
      title: 'Dr. Luana Vian',
      banner: 'Website for a Physician',
      summary: "Landing page for a physician offering online care focused on women's whole health.",
      impact:
        "An elegant page designed for visitors coming from Instagram, presenting the physician's care program and leading to WhatsApp in one tap.",
      overview:
        'Website for Dr. Luana Vian, a physician offering online care. The page presents her approach to care, the Mulher Inteira follow-up program with its 12-week journey, the Ponto de Partida consultation, how teleconsultation works, frequently asked questions and the privacy and cookie policies.',
      problem:
        'The physician needed her own address for her Instagram bio link, one that conveyed the brand identity, explained the program clearly and followed the Brazilian Federal Council of Medicine advertising rules and the Brazilian data protection law (LGPD).',
      audience:
        'Women looking for online medical follow-up, with attention to physical, mental and emotional health, sleep, routine and quality of life.',
      highlights: [
        'Brand identity applied faithfully: palette, monogram and typography.',
        'The Mulher Inteira program journey shown step by step, from the first consultation to week 12.',
        'WhatsApp buttons with a ready-made message for each service.',
        'Copy that follows the Brazilian Federal Council of Medicine rules on advertising and telemedicine.',
        'No cookies and no trackers, with its own privacy and cookie policies.',
        "Mobile first, light in Instagram's in-app browser and accessible by keyboard.",
      ],
      architecture: [
        {
          name: 'Pages',
          description:
            'Semantic HTML for the main page and the policies, with physician structured data and sharing metadata.',
        },
        {
          name: 'Style',
          description:
            'A single hand-written, mobile-first stylesheet, with the official palette in variables and self-hosted fonts.',
        },
        {
          name: 'Interaction',
          description:
            'Minimal dependency-free JavaScript: a header that gains a background on scroll, a collapsible mobile menu and highlighting of the visible section.',
        },
        {
          name: 'Quality',
          description:
            'Playwright browser tests on phone and desktop: buttons, links, menu, keyboard, horizontal scrolling from 320 to 1440 px and absence of cookies.',
        },
      ],
      decisions: [
        {
          title: 'Plain HTML and CSS, no build step',
          rationale:
            "The site opens fast in Instagram's in-app browser and can be published on any host by simply uploading the files.",
        },
        {
          title: 'Nothing loaded from other domains',
          rationale:
            'Fonts and images are self-hosted and a content security policy blocks external scripts, so no cookie banner is needed.',
        },
        {
          title: 'Direct contact through WhatsApp, no forms',
          rationale:
            'The site collects no health data, which simplifies LGPD compliance and shortens the path to booking.',
        },
      ],
    },
    es: {
      title: 'Dra. Luana Vian',
      banner: 'Sitio para Médica',
      summary:
        'Landing page de una médica con atención en línea enfocada en la salud integral de la mujer.',
      impact:
        'Una página elegante, pensada para quien llega desde Instagram, que presenta el programa de acompañamiento de la médica y lleva a WhatsApp con un toque.',
      overview:
        'Sitio de la Dra. Luana Vian, médica con atención en línea. La página presenta su enfoque de cuidado, el programa de acompañamiento Mulher Inteira con su recorrido de 12 semanas, la consulta Ponto de Partida, cómo funciona la teleconsulta, preguntas frecuentes y las políticas de privacidad y de cookies.',
      problem:
        'La médica necesitaba una dirección propia para el enlace de la biografía de Instagram, que transmitiera la identidad de la marca, explicara el programa con claridad y siguiera las reglas de publicidad del Consejo Federal de Medicina de Brasil y la ley brasileña de protección de datos (LGPD).',
      audience:
        'Mujeres que buscan acompañamiento médico en línea, con atención a la salud física, mental y emocional, al sueño, a la rutina y a la calidad de vida.',
      highlights: [
        'Identidad visual de la marca aplicada con fidelidad: paleta, monograma y tipografía.',
        'El recorrido del programa Mulher Inteira presentado paso a paso, de la primera consulta a la semana 12.',
        'Botones de WhatsApp con un mensaje listo para cada servicio.',
        'Textos que siguen las normas de publicidad y telemedicina del Consejo Federal de Medicina de Brasil.',
        'Sin cookies ni rastreadores, con políticas de privacidad y de cookies propias.',
        'Pensado primero para el celular, liviano en el navegador de Instagram y accesible con el teclado.',
      ],
      architecture: [
        {
          name: 'Páginas',
          description:
            'HTML semántico para la página principal y las políticas, con datos estructurados de médico y metadatos para compartir.',
        },
        {
          name: 'Estilo',
          description:
            'Una única hoja de estilos escrita a mano, mobile first, con la paleta oficial en variables y fuentes alojadas en el propio sitio.',
        },
        {
          name: 'Interacción',
          description:
            'JavaScript mínimo y sin dependencias: encabezado que gana fondo al desplazarse, menú plegable en el celular y resaltado de la sección visible.',
        },
        {
          name: 'Calidad',
          description:
            'Pruebas de navegador con Playwright en celular y escritorio: botones, enlaces, menú, teclado, desplazamiento lateral de 320 a 1440 px y ausencia de cookies.',
        },
      ],
      decisions: [
        {
          title: 'HTML y CSS puros, sin etapa de build',
          rationale:
            'El sitio abre rápido en el navegador de Instagram y puede publicarse en cualquier alojamiento solo subiendo los archivos.',
        },
        {
          title: 'Nada cargado desde otros dominios',
          rationale:
            'Fuentes e imágenes están en el propio sitio y una política de seguridad de contenido bloquea scripts externos, por lo que no hace falta aviso de cookies.',
        },
        {
          title: 'Contacto directo por WhatsApp, sin formularios',
          rationale:
            'El sitio no recopila datos de salud, lo que simplifica el cumplimiento de la LGPD y acorta el camino hasta la cita.',
        },
      ],
    },
  },
});
