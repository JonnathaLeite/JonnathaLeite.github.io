import { defineProject } from './types';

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
  media: { gallery: [] },
  content: {
    'pt-BR': {
      title: 'Rebanho',
      summary:
        'Sistema de gestão de gado de corte e de leite que roda no computador da fazenda, sem depender de internet.',
      impact:
        'Pesagem, sanidade, reprodução, ordenha, estoque e financeiro em um único programa instalado com um clique e atualizado sozinho.',
      overview:
        'Aplicação desktop para o produtor rural controlar o rebanho de corte e de leite no dia a dia. O backend em Python serve a interface React localmente e uma janela nativa a abre como um programa comum. Toda a regra de negócio fica no servidor local, testada de ponta a ponta.',
      problem:
        'Fazendas costumam ter internet instável ou inexistente no curral, e os controles ficam espalhados entre cadernos e planilhas. Isso dificulta calcular ganho de peso, respeitar a carência de medicamentos, acompanhar a reprodução e saber o custo real de cada lote.',
      audience:
        'Produtores de gado de corte, de leite ou com os dois rebanhos, e as equipes que lançam os dados no curral, com perfis de administrador, gerente e operador.',
      highlights: [
        'Funciona 100% offline; os dados ficam numa pasta separada do programa, preservada em atualizações.',
        'Telas de curral para lançamento em sequência, com botões grandes para notebook ou tablet.',
        'Cálculos zootécnicos: GMD, arrobas, lotação em UA/ha, DEL, carência e projeção de abate.',
        'Central de alertas: carência, partos, diagnósticos, IATF, desmama, secagem, estoque e contas vencidas.',
        'Ação "Enviar para Corte" transfere animais do leite mantendo todo o histórico.',
        'Backup diário automático, cópia para pendrive e backup antes de cada atualização ou migração.',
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
      summary:
        'Beef and dairy cattle management system that runs on the farm computer with no internet dependency.',
      impact:
        'Weighing, animal health, breeding, milking, inventory and finance in a single program, installed in one click and updated automatically.',
      overview:
        'Desktop application for ranchers to manage beef and dairy herds day to day. A Python backend serves the React interface locally and a native window opens it like any regular program. All business rules live on the local server and are tested end to end.',
      problem:
        'Farms often have unstable or no internet at the corral, and records end up scattered across notebooks and spreadsheets. That makes it hard to compute weight gain, respect drug withdrawal periods, track breeding and know the real cost of each lot.',
      audience:
        'Beef, dairy and mixed cattle producers and the teams entering data at the corral, with administrator, manager and operator roles.',
      highlights: [
        'Works 100% offline; data lives in a folder separate from the program and survives updates.',
        'Corral screens for sequential data entry, with large buttons for laptops or tablets.',
        'Livestock calculations: average daily gain, carcass arrobas, stocking rate in AU/ha, days in milk, withdrawal periods and slaughter projection.',
        'Alert center: withdrawal periods, calvings, pregnancy checks, FTAI, weaning, drying off, inventory and overdue bills.',
        '"Send to Beef" action moves dairy animals to the beef herd while keeping their full history.',
        'Automatic daily backup, copy to USB drive and backup before every update or migration.',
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
      summary:
        'Sistema de gestión de ganado de carne y de leche que funciona en la computadora de la finca, sin depender de internet.',
      impact:
        'Pesaje, sanidad, reproducción, ordeño, inventario y finanzas en un único programa, instalado con un clic y actualizado automáticamente.',
      overview:
        'Aplicación de escritorio para que el productor rural controle el rebaño de carne y de leche en el día a día. El backend en Python sirve la interfaz React localmente y una ventana nativa la abre como un programa común. Toda la lógica de negocio vive en el servidor local y se prueba de punta a punta.',
      problem:
        'Las fincas suelen tener internet inestable o inexistente en el corral, y los registros quedan dispersos entre cuadernos y planillas. Eso dificulta calcular la ganancia de peso, respetar el período de retiro de medicamentos, seguir la reproducción y conocer el costo real de cada lote.',
      audience:
        'Productores de ganado de carne, de leche o mixtos, y los equipos que registran datos en el corral, con perfiles de administrador, gerente y operador.',
      highlights: [
        'Funciona 100% sin conexión; los datos quedan en una carpeta separada del programa y se conservan en las actualizaciones.',
        'Pantallas de corral para registro en secuencia, con botones grandes para notebook o tablet.',
        'Cálculos zootécnicos: ganancia diaria, arrobas, carga animal en UA/ha, días en lactancia, retiro y proyección de faena.',
        'Central de alertas: retiro, partos, diagnósticos, IATF, destete, secado, inventario y cuentas vencidas.',
        'La acción "Enviar a Carne" transfiere animales del rebaño lechero conservando todo su historial.',
        'Copia de seguridad diaria automática, copia a pendrive y respaldo antes de cada actualización o migración.',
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
