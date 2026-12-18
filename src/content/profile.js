// Perfil del sitio. Fuente de verdad: docs/content.md (§1 Perfil).
// Campos faltantes se dejan en null y los componentes los omiten (nunca renderizan "[PENDIENTE]").
// [REEMPLAZAR: email] y [REEMPLAZAR: whatsapp] — pendientes; el usuario los agrega manualmente.

export const profile = {
  name: 'Sebastián Morales',
  role: 'Desarrollador Web Junior',
  orientation: 'Full Stack, backend y bases de datos SQL',
  stack: 'HTML · CSS · JavaScript · React · Python · FastAPI · SQL · PostgreSQL · Neon',
  availability:
    'Disponible para posiciones Junior, Trainee o pasantía en desarrollo de aplicaciones, y proyectos freelance',
  location: 'Córdoba, Argentina',
  // Modalidad (remoto/híbrido/presencial) pendiente: no afirmar.
  modality: null,
  // Email pendiente: el usuario lo agrega manualmente.
  email: null, // [REEMPLAZAR: email]
  // WhatsApp pendiente: el usuario lo agrega manualmente.
  whatsapp: null, // [REEMPLAZAR: whatsapp]
  github: 'https://github.com/sebam113',
  // LinkedIn: el usuario no tiene perfil. Omitir en todo el sitio y el CV.
  linkedin: null,
  siteUrl: 'https://portafolio-ecru-three.vercel.app/',
};

export const aboutText =
  'Desarrollador web junior con orientación full stack, backend y bases de datos SQL. ' +
  'Egresado de la Tecnicatura en Programación de Teclab (2023–2026) y certificado por freeCodeCamp. ' +
  'Desarrollé y desplegué Agenda App, mi primer proyecto full stack en producción, ' +
  'con FastAPI, PostgreSQL (Neon) y React. Antes trabajé 3 años como conductor de Uber, ' +
  'con 98% de clientes satisfechos. Busco mi primera oportunidad entry level ' +
  'y también proyectos freelance; mi rumbo es backend y ciberseguridad.';
