// Metadatos y URLs del sitio. Fuente de verdad: docs/content.md (§8 Contacto y enlaces).
// Dominio/canonical: URL de Vercel hasta confirmar uno definitivo.

export const site = {
  title: 'Sebastián Morales — Desarrollador Web Junior',
  description:
    'Portafolio profesional de Sebastián Morales, Desarrollador Web Junior orientado a Full Stack, backend y bases de datos SQL. ' +
    'Stack: HTML, CSS, JavaScript, React, Python, FastAPI, SQL, PostgreSQL. Córdoba, Argentina. ' +
    'Disponible para posiciones Junior, Trainee o pasantía y proyectos freelance.',
  url: 'https://portafolio-ecru-three.vercel.app/',
  ogImage: '/og-image.png',
  locale: 'es_AR',
  canonical: 'https://portafolio-ecru-three.vercel.app/',
  github: 'https://github.com/sebam113',
  // LinkedIn: omitir (el usuario no tiene perfil).
  linkedin: null,
};

export const nav = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'habilidades', label: 'Habilidades técnicas' },
  { id: 'habilidades-blandas', label: 'Habilidades blandas' },
  { id: 'formacion', label: 'Formación' },
  { id: 'idiomas', label: 'Idiomas' },
  { id: 'contacto', label: 'Contacto' },
];
