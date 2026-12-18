// Habilidades técnicas. Fuente de verdad: docs/content.md (§4 Habilidades técnicas).
// Cada ítem: tecnología + estado textual visible (no solo color).
// Las categorías vacías se omiten en el renderizado.

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML', status: 'Experiencia práctica' },
      { name: 'CSS', status: 'Experiencia práctica' },
      { name: 'JavaScript', status: 'Experiencia práctica' },
      { name: 'React', status: 'Experiencia práctica' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Python', status: 'Experiencia práctica' },
      { name: 'FastAPI', status: 'Experiencia práctica' },
      { name: 'Node.js', status: 'En aprendizaje' },
      { name: 'Express', status: 'En aprendizaje' },
    ],
  },
  {
    category: 'Bases de datos',
    items: [
      { name: 'SQL', status: 'Experiencia práctica' },
      { name: 'PostgreSQL', status: 'Experiencia práctica' },
      { name: 'Neon', status: 'Experiencia práctica' },
    ],
  },
  {
    category: 'Control de versiones',
    items: [
      { name: 'Git', status: 'Experiencia práctica' },
      { name: 'GitHub', status: 'Experiencia práctica' },
    ],
  },
  {
    category: 'APIs',
    items: [{ name: 'FastAPI / APIs REST', status: 'Experiencia práctica' }],
  },
  {
    category: 'Despliegue',
    items: [
      { name: 'Vercel', status: 'Experiencia práctica' },
      { name: 'Render', status: 'Experiencia práctica' },
    ],
  },
  {
    category: 'Herramientas',
    items: [
      { name: 'Alembic', status: 'Experiencia práctica' },
      { name: 'bcrypt + JWT', status: 'Experiencia práctica' },
    ],
  },
];

// Objetivo (no se publica como habilidad confirmada)
export const skillsGoal = [
  { name: 'TypeScript', status: 'Objetivo a largo plazo, en aprendizaje' },
];

// No se publican como habilidades: Ciberseguridad (solo rumbo de formación), React Native, PWA, IA.
