// Proyectos. Fuente de verdad: docs/content.md (§3 Proyectos).
// status: 'desplegado' | 'en-desarrollo' | 'maqueta' | 'omitido'.
// repoUrl y demoUrl null => se omiten los enlaces (nunca enlaces vacíos ni placeholders).
// Las tecnologías se listan como chips; estado visible con texto en el Badge.

export const projects = [
  {
    id: 'agenda-app',
    name: 'Agenda App',
    status: 'desplegado',
    statusLabel: 'Desplegado en producción',
    summary:
      'Primer proyecto full stack desplegado: agenda con autenticación, CRUD y búsqueda. ' +
      'API FastAPI en Render, PostgreSQL en Neon y frontend React/Vite en Vercel. ' +
      'Auth con bcrypt + JWT y migraciones con Alembic. Incluye aviso por la demora de Render al despertar. ' +
      'Próximos pasos: límite de contraseñas >72 bytes, revisión de seguridad, Google OAuth y cierre de sesión.',
    problem: null, // pendiente: redactar con hechos confirmados por el usuario
    solution:
      'CRUD de agenda, login y aviso por la demora de Render al despertar. ' +
      'Autenticación con bcrypt + JWT y migraciones con Alembic.',
    technologies: ['FastAPI', 'PostgreSQL', 'Neon', 'React', 'Vite', 'Vercel', 'Render', 'Alembic', 'bcrypt', 'JWT'],
    features: ['CRUD de contactos', 'Búsqueda de contactos', 'Autenticación (login)', 'Migraciones con Alembic'],
    decisions: [
      'FastAPI para la API por simplicidad y tipado con Pydantic',
      'PostgreSQL en Neon como base de datos en la nube',
      'Frontend React + Vite desplegado en Vercel',
      'bcrypt + JWT para autenticación de usuario y contraseña',
    ],
    repoUrl: 'https://github.com/sebam113/agenda-app',
    demoUrl: null, // pendiente: el usuario tiene la URL; no renderizar enlace hasta confirmar
  },
  {
    id: 'facturador-arca',
    name: 'Facturador ARCA',
    status: 'maqueta',
    statusLabel: 'Maqueta de diseño (en pausa)',
    summary:
      'Maqueta de diseño (mock en v0), en pausa, sin código real. ' +
      'Explora una app de facturación para comerciantes que no saben usar ARCA: ' +
      'factura y nota de crédito en lenguaje simple, delegación del web service de ARCA sin clave fiscal, ' +
      'historial con buscador y calendario, envío por mail/WhatsApp y descarga. ' +
      'No es un producto funcional ni emite comprobantes fiscales.',
    problem: null,
    solution: null,
    technologies: [],
    features: [],
    decisions: [],
    repoUrl: null,
    demoUrl: null,
  },
];

export const projectsOmitted = ['Ruloweb']; // solo registro interno; no se publica
