/**
 * Proyectos mostrados en el portafolio.
 *
 * Campos obligatorios: id, name, kind, status, statusType ('live' | 'progress' | 'neutral'),
 * summary, description, contribution, tech, repo, visual ('cancha' | 'cabins').
 *
 * Campos opcionales:
 * - demo:       URL pública; muestra el botón «Ver demo».
 * - highlights: logros concretos y verificables (frases cortas).
 * - featured:   true para destacarlo con una tarjeta más grande.
 * - image:      ruta a una captura real (p. ej. '/projects/cancha.webp'); reemplaza la vista
 *               conceptual. Requiere imageAlt.
 * - imageAlt:   texto alternativo descriptivo de la captura.
 * - features:   funciones principales; se listan en el detalle como «03 / FUNCIONES».
 * - note:       aviso breve que se muestra al final del detalle (p. ej. arranque en frío).
 *
 * Las cifras de los highlights se verificaron en los repositorios (diciembre de 2026, v1.2.0).
 */

export const projects = [
  {
    id: 'cancha',
    name: 'Cancha',
    kind: 'Aplicación web full-stack · Gestión deportiva',
    status: 'v1.2 en producción',
    statusType: 'live',
    featured: true,
    summary:
      'Simulador y gestor de campeonatos de fútbol sudamericano: calendarios, tablas, copas y resultados importados desde fuentes oficiales.',
    description:
      'Monorepo con npm workspaces: un núcleo de dominio en TypeScript puro (sin DOM ni APIs de Node), una web en React y Vite, y una API en NestJS que expone los casos de uso por GraphQL. Funciona sin cuenta guardando en el navegador; con una cuenta opcional, la biblioteca de campeonatos se sincroniza en el servidor y se abre desde cualquier navegador.',
    contribution:
      'Diseñé las capas y las reglas de dependencia, que el lint verifica: el dominio no puede importar React, Node ni globales del navegador. Construí la API con autenticación JWT y token de refresco rotativo en cookie HttpOnly, persistencia en MongoDB con transacciones y control de versiones optimista, y los importadores de resultados desde fuentes oficiales y ESPN. El CI ejecuta lint, build, pruebas unitarias y de integración, y E2E con Playwright en escritorio y móvil; la API se despliega en Render con Docker y la web en Vercel, ambas solo desde la rama production y con el CI en verde.',
    highlights: [
      'Más de 2.100 pruebas con Vitest en núcleo, API, proxy y web, y 155 recorridos E2E con Playwright en escritorio y móvil, con auditoría de accesibilidad WCAG 2.1 AA.',
      'Aplica los reglamentos oficiales de Chile, Argentina y Brasil: desempates, ascensos, descensos y cupos a Libertadores y Sudamericana 2027, cada uno con su fuente y estado (verificado o provisional).',
      'Arquitectura hexagonal en un monorepo TypeScript: la lógica deportiva vive en un núcleo puro que comparten la web y la API (NestJS, GraphQL y MongoDB con transacciones).',
      'CI/CD con GitHub Actions: la API se despliega en Render y la web en Vercel solo desde la rama production y con el CI en verde. PageSpeed móvil: 97 en rendimiento y 100 en accesibilidad.',
    ],
    features: [
      'Importa ligas y copas reales de Chile, Argentina, Brasil y Conmebol desde fuentes oficiales.',
      'Simula fechas, ruedas o temporadas completas, con tablas y desempates de cada reglamento.',
      'Pasa a la temporada siguiente con ascensos y descensos (Chile, Argentina y Brasil 2027).',
      'Prepara la Libertadores y la Sudamericana 2027 desde el cierre de temporada.',
      'Actualiza torneos importados con los resultados oficiales y descarga la tabla como imagen.',
      'Funciona sin cuenta (en el navegador) o con cuenta (biblioteca en el servidor).',
    ],
    note: 'La API usa el plan gratuito de Render: la primera carga puede tardar cerca de un minuto mientras despierta.',
    tech: [
      'React',
      'TypeScript',
      'NestJS',
      'GraphQL',
      'MongoDB',
      'GitHub Actions',
      'Docker',
      'Vitest',
      'Playwright',
    ],
    repo: 'https://github.com/imeduuu/cancha',
    demo: 'https://cancha-eduardo-dominguez.vercel.app',
    visual: 'cancha',
    image: '/projects/cancha.webp',
    imageAlt:
      'Resumen del torneo en Cancha: datos de la liga, próximo paso, avance de la temporada, tabla resumida y últimos resultados.',
  },
  {
    id: 'cabanias',
    name: 'Cabañas',
    kind: 'Aplicación web · Reservas',
    status: 'En desarrollo',
    statusType: 'progress',
    summary:
      'Base reutilizable para sitios de arriendo de cabañas, con catálogo público, solicitudes de reserva y panel de administración.',
    description:
      'Aplicación en Next.js (App Router) pensada para pequeños negocios de alojamiento. El sitio público muestra un catálogo filtrable por modalidad (por noche o por hora) y recibe solicitudes de reserva. La identidad del negocio, el catálogo y las tarifas se administran desde un panel autenticado y se leen desde PostgreSQL.',
    contribution:
      'Modelé los datos con Prisma: cabañas, tarifas por temporada, solicitudes y bloqueos de disponibilidad. Las reglas críticas viven en la base de datos: triggers mantienen la ocupación y una restricción de exclusión rechaza reservas solapadas incluso con escrituras concurrentes. El panel protege cada lectura y acción en el servidor, y las solicitudes siguen transiciones de estado explícitas (pendiente, confirmada, rechazada o cancelada).',
    tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Better Auth', 'Docker'],
    repo: 'https://github.com/imeduuu/cabanias',
    visual: 'cabins',
  },
];
