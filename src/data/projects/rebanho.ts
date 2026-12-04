import { defineProject } from './types';

const base = 'images/projects/rebanho';

export default defineProject({
  slug: 'rebanho',
  category: 'desktop',
  status: 'development',
  year: 2026,
  featured: true,
  accent: '#3f8f5b',
  stack: [
    'Python',
    'FastAPI',
    'SQLAlchemy',
    'Alembic',
    'SQLite',
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'TanStack Query',
    'pywebview',
    'PyInstaller',
    'Velopack',
    'pytest',
    'Playwright',
    'GitHub Actions',
  ],
  links: {},
  media: {
    cover: {
      src: `${base}/animais-desktop.webp`,
      variant: 'desktop',
      alt: {
        'pt-BR': 'Lista de animais do rebanho de corte com brinco, categoria, idade, peso e raça',
        en: 'Beef herd animal list with tag, category, age, weight and breed',
        es: 'Lista de animales del rebaño de carne con caravana, categoría, edad, peso y raza',
      },
    },
    gallery: [
      {
        src: `${base}/inicio-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Menu principal com as áreas do sistema em botões grandes',
          en: 'Main menu with the system areas as large buttons',
          es: 'Menú principal con las áreas del sistema en botones grandes',
        },
      },
      {
        src: `${base}/ficha-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Ficha do animal com último peso, lote, idade, raça e ganho de peso',
          en: 'Animal record with last weight, lot, age, breed and weight gain',
          es: 'Ficha del animal con último peso, lote, edad, raza y ganancia de peso',
        },
      },
      {
        src: `${base}/pesagens-desktop.webp`,
        variant: 'desktop',
        alt: {
          'pt-BR': 'Tela de pesagem no curral: brinco, peso e gravar',
          en: 'Corral weighing screen: tag, weight and save',
          es: 'Pantalla de pesaje en el corral: caravana, peso y guardar',
        },
      },
      {
        src: `${base}/animais-mobile.webp`,
        variant: 'mobile',
        alt: {
          'pt-BR': 'Lista de animais em uma tela estreita',
          en: 'Animal list on a narrow screen',
          es: 'Lista de animales en una pantalla angosta',
        },
      },
    ],
  },
  content: {
    'pt-BR': {
      title: 'Rebanho',
      banner: 'Software de Gestão de Rebanho de Gado',
      summary:
        'Programa para controlar o gado de corte e de leite da fazenda, que funciona mesmo sem internet.',
      impact:
        'Pesagens, vacinas, partos, ordenha e contas, que antes ficavam em cadernos e planilhas, agora estão em um só programa no computador da fazenda.',
      overview:
        'O Rebanho é um programa instalado no computador da fazenda para acompanhar o gado no dia a dia. O produtor cadastra os animais, registra pesagens, vacinas, partos e a produção de leite, e o sistema faz as contas sozinho.',
      problem:
        'Na fazenda, a internet costuma falhar justamente no curral, e as anotações ficam espalhadas em cadernos e planilhas. Assim fica difícil saber quanto cada animal engordou, quando um animal vacinado pode ser vendido ou quanto cada lote está custando.',
      audience:
        'Produtores de gado de corte, de leite ou dos dois, e as pessoas da equipe que fazem os lançamentos no curral.',
      highlights: [
        'Funciona sem internet, direto no computador da fazenda.',
        'Telas com botões grandes para lançar pesagens e ordenhas em sequência, no curral.',
        'Calcula sozinho o ganho de peso, as arrobas e a previsão de abate.',
        'Avisa sobre vacinas, partos, desmama, estoque baixo e contas a vencer.',
        'Faz cópia de segurança dos dados todos os dias, com opção de salvar em pendrive.',
        'Instala com um clique e se atualiza sozinho quando há internet.',
      ],
      architecture: [
        {
          name: 'Interface',
          description:
            'React 19, TypeScript, Vite e Tailwind CSS, com TanStack Query para dados e telas organizadas por área.',
        },
        {
          name: 'API local',
          description:
            'FastAPI em 127.0.0.1, com módulos separados em esquemas, regras puras, serviços e rotas finas.',
        },
        {
          name: 'Dados',
          description:
            'SQLAlchemy 2 sobre SQLite, com migrações Alembic aplicadas na abertura do programa.',
        },
        {
          name: 'Distribuição',
          description:
            'Janela pywebview, empacotamento com PyInstaller e instalação e atualização com Velopack, geradas pelo GitHub Actions.',
        },
      ],
      decisions: [
        {
          title: 'Offline-first no computador da fazenda',
          rationale:
            'O sistema precisa funcionar no curral, onde a conexão falha. A internet só é usada para buscar atualizações.',
        },
        {
          title: 'Regras de negócio isoladas e sem banco',
          rationale:
            'Cálculos como GMD, carência e arrobas ficam em funções puras, o que facilita testar e revisar cada fórmula.',
        },
        {
          title: 'Rotas por hash na interface',
          rationale:
            'A interface é servida como arquivos estáticos dentro do programa; com rotas por hash, recarregar uma tela nunca resulta em página inexistente.',
        },
        {
          title: 'Instalador gerado na nuvem',
          rationale:
            'Cada versão marcada gera o instalador Windows automaticamente, entregando ao produtor um único arquivo, sem passos no terminal.',
        },
      ],
    },
    en: {
      title: 'Rebanho',
      banner: 'Cattle Herd Management Software',
      summary:
        'Software to manage beef and dairy cattle on the farm, and it works even without internet.',
      impact:
        'Weighings, vaccines, calvings, milking and bills, once scattered across notebooks and spreadsheets, now live in a single program on the farm computer.',
      overview:
        'Rebanho is a program installed on the farm computer to follow the herd day to day. The rancher registers the animals, records weighings, vaccines, calvings and milk production, and the system does the math.',
      problem:
        'On the farm, the internet tends to fail right at the corral, and notes end up scattered across notebooks and spreadsheets. That makes it hard to know how much each animal gained, when a vaccinated animal can be sold or how much each lot is costing.',
      audience:
        'Beef, dairy and mixed cattle ranchers, and the team members who record data at the corral.',
      highlights: [
        'Works without internet, right on the farm computer.',
        'Screens with large buttons to record weighings and milkings one after another at the corral.',
        'Automatically calculates weight gain, carcass weight and slaughter forecast.',
        'Reminders for vaccines, calvings, weaning, low stock and upcoming bills.',
        'Backs up the data every day, with the option to save to a USB drive.',
        'Installs in one click and updates itself when online.',
      ],
      architecture: [
        {
          name: 'Interface',
          description:
            'React 19, TypeScript, Vite and Tailwind CSS, with TanStack Query for data and screens organized by area.',
        },
        {
          name: 'Local API',
          description:
            'FastAPI on 127.0.0.1, with modules split into schemas, pure rules, services and thin routes.',
        },
        {
          name: 'Data',
          description:
            'SQLAlchemy 2 over SQLite, with Alembic migrations applied when the program opens.',
        },
        {
          name: 'Distribution',
          description:
            'pywebview window, PyInstaller packaging and Velopack installation and updates, built by GitHub Actions.',
        },
      ],
      decisions: [
        {
          title: 'Offline-first on the farm computer',
          rationale:
            'The system must work at the corral, where connectivity fails. The internet is only used to fetch updates.',
        },
        {
          title: 'Business rules isolated from the database',
          rationale:
            'Calculations such as daily gain, withdrawal periods and arrobas are pure functions, which makes each formula easy to test and review.',
        },
        {
          title: 'Hash-based routes in the interface',
          rationale:
            'The interface is served as static files inside the program; with hash routes, reloading a screen never leads to a missing page.',
        },
        {
          title: 'Installer built in the cloud',
          rationale:
            'Every tagged version builds the Windows installer automatically, so the rancher receives a single file with no terminal steps.',
        },
      ],
    },
    es: {
      title: 'Rebanho',
      banner: 'Software de Gestión de Ganado',
      summary:
        'Programa para controlar el ganado de carne y de leche de la finca, que funciona incluso sin internet.',
      impact:
        'Pesajes, vacunas, partos, ordeño y cuentas, que antes quedaban en cuadernos y planillas, ahora están en un solo programa en la computadora de la finca.',
      overview:
        'Rebanho es un programa instalado en la computadora de la finca para seguir el ganado en el día a día. El productor registra los animales, los pesajes, las vacunas, los partos y la producción de leche, y el sistema hace las cuentas solo.',
      problem:
        'En la finca, internet suele fallar justo en el corral, y las anotaciones quedan dispersas en cuadernos y planillas. Así es difícil saber cuánto engordó cada animal, cuándo se puede vender un animal vacunado o cuánto cuesta cada lote.',
      audience:
        'Productores de ganado de carne, de leche o de ambos, y las personas del equipo que registran los datos en el corral.',
      highlights: [
        'Funciona sin internet, directo en la computadora de la finca.',
        'Pantallas con botones grandes para registrar pesajes y ordeños en secuencia, en el corral.',
        'Calcula solo la ganancia de peso, las arrobas y la previsión de faena.',
        'Avisa sobre vacunas, partos, destete, stock bajo y cuentas por vencer.',
        'Hace copia de seguridad de los datos todos los días, con opción de guardar en pendrive.',
        'Se instala con un clic y se actualiza solo cuando hay internet.',
      ],
      architecture: [
        {
          name: 'Interfaz',
          description:
            'React 19, TypeScript, Vite y Tailwind CSS, con TanStack Query para datos y pantallas organizadas por área.',
        },
        {
          name: 'API local',
          description:
            'FastAPI en 127.0.0.1, con módulos divididos en esquemas, reglas puras, servicios y rutas delgadas.',
        },
        {
          name: 'Datos',
          description:
            'SQLAlchemy 2 sobre SQLite, con migraciones Alembic aplicadas al abrir el programa.',
        },
        {
          name: 'Distribución',
          description:
            'Ventana pywebview, empaquetado con PyInstaller e instalación y actualización con Velopack, generadas por GitHub Actions.',
        },
      ],
      decisions: [
        {
          title: 'Offline-first en la computadora de la finca',
          rationale:
            'El sistema debe funcionar en el corral, donde la conexión falla. Internet solo se usa para buscar actualizaciones.',
        },
        {
          title: 'Reglas de negocio aisladas de la base de datos',
          rationale:
            'Cálculos como ganancia diaria, retiro y arrobas son funciones puras, lo que facilita probar y revisar cada fórmula.',
        },
        {
          title: 'Rutas con hash en la interfaz',
          rationale:
            'La interfaz se sirve como archivos estáticos dentro del programa; con rutas por hash, recargar una pantalla nunca lleva a una página inexistente.',
        },
        {
          title: 'Instalador generado en la nube',
          rationale:
            'Cada versión etiquetada genera el instalador de Windows automáticamente y el productor recibe un único archivo, sin pasos en la terminal.',
        },
      ],
    },
  },
});
