import { PDFDocument } from 'pdfkit';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/cv');
const OUT_FILE = path.join(OUT_DIR, 'sebastian-morales-cv.pdf');

const name = 'Sebastián Morales';
const role = 'Desarrollador Web Junior';
const location = 'Córdoba, Argentina';
const email = null; // [REEMPLAZAR: email]
const whatsapp = null; // [REEMPLAZAR: whatsapp]
const github = 'https://github.com/sebam113';
const linkedin = null; // el usuario no tiene LinkedIn

const about =
  'Desarrollador web junior con orientación full stack, backend y bases de datos SQL. ' +
  'Egresado de la Tecnicatura en Programación de Teclab (2023–2026) y certificado por freeCodeCamp. ' +
  'Desarrollé y desplegué Agenda App, mi primer proyecto full stack en producción, ' +
  'con FastAPI, PostgreSQL (Neon) y React. Antes trabajé 3 años como conductor de Uber, ' +
  'con 98% de clientes satisfechos. Busco mi primera oportunidad entry level ' +
  'y también proyectos freelance; mi rumbo es backend y ciberseguridad.';

const skills = [
  { category: 'Frontend', items: ['HTML — Experiencia práctica', 'CSS — Experiencia práctica', 'JavaScript — Experiencia práctica', 'React — Experiencia práctica'] },
  { category: 'Backend', items: ['Python — Experiencia práctica', 'FastAPI — Experiencia práctica', 'Node.js — En aprendizaje', 'Express — En aprendizaje'] },
  { category: 'Bases de datos', items: ['SQL — Experiencia práctica', 'PostgreSQL — Experiencia práctica', 'Neon — Experiencia práctica'] },
  { category: 'Control de versiones', items: ['Git — Experiencia práctica', 'GitHub — Experiencia práctica'] },
  { category: 'APIs', items: ['FastAPI / APIs REST — Experiencia práctica'] },
  { category: 'Despliegue', items: ['Vercel — Experiencia práctica', 'Render — Experiencia práctica'] },
  { category: 'Herramientas', items: ['Alembic — Experiencia práctica', 'bcrypt + JWT — Experiencia práctica'] },
];

const projects = [
  {
    name: 'Agenda App',
    status: 'Desplegado en producción',
    stack: 'FastAPI, PostgreSQL (Neon), React + Vite, Vercel, Render, Alembic, bcrypt + JWT',
    summary: 'Primer proyecto full stack desplegado: agenda con autenticación, CRUD y búsqueda. ' +
      'API FastAPI en Render, PostgreSQL en Neon y frontend React/Vite en Vercel. ' +
      'Auth con bcrypt + JWT y migraciones con Alembic. Incluye aviso por la demora de Render al despertar. ' +
      'Próximos pasos: límite de contraseñas >72 bytes, revisión de seguridad, Google OAuth y cierre de sesión.',
    repo: 'https://github.com/sebam113/agenda-app',
    demo: null,
  },
  {
    name: 'Facturador ARCA',
    status: 'Maqueta de diseño (en pausa)',
    stack: '—',
    summary: 'Maqueta de diseño (mock en v0), en pausa, sin código real. Explora una app de facturación ' +
      'para comerciantes que no saben usar ARCA: factura y nota de crédito en lenguaje simple, delegación ' +
      'del web service sin clave fiscal, historial con buscador y calendario, envío por mail/WhatsApp y descarga. ' +
      'No es un producto funcional ni emite comprobantes fiscales.',
    repo: null,
    demo: null,
  },
];

const education = [
  { institution: 'Teclab', program: 'Tecnicatura en Programación', period: '2023–2026', status: 'Egresado' },
  { institution: 'UPC (Córdoba)', program: 'Tecnicatura en Ciberseguridad', period: 'Ingreso 2027', status: 'Formación futura' },
];

const certifications = [
  { name: 'Responsive Web Design', platform: 'freeCodeCamp', date: '24/10/2026' },
  { name: 'JavaScript', platform: 'freeCodeCamp', date: '19/11/2026' },
  { name: 'Front-End Development Libraries', platform: 'freeCodeCamp', date: '11/12/2026' },
];

const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Conversacional (nivel formal pendiente de certificar)' },
];

function heading(doc, text) {
  doc
    .fontSize(13)
    .font('Helvetica-Bold')
    .fillColor('#141917')
    .text(text, { continued: false })
    .moveDown(0.3);
}

function body(doc, text, opts = {}) {
  doc
    .fontSize(10)
    .font('Helvetica')
    .fillColor('#141917')
    .text(text, { ...opts });
}

function metaRow(doc, label, value) {
  doc
    .fontSize(9.5)
    .font('Helvetica-Bold')
    .fillColor('#52605a')
    .text(label, { continued: true })
    .font('Helvetica')
    .fillColor('#141917')
    .text(` ${value}`);
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  const doc = new PDFDocument({
    size: 'A4',
    margins: { left: 54, right: 54, top: 54, bottom: 54 },
    info: {
      Title: `${name} — ${role} — CV`,
      Author: name,
      Subject: 'Curriculum vitae — Desarrollador Web Junior',
      Creator: 'Portafolio de Sebastián Morales',
    },
  });

  const stream = fs.createWriteStream(OUT_FILE);
  doc.pipe(stream);

  // Encabezado
  doc.fontSize(20).font('Helvetica-Bold').fillColor('#0f6b5c').text(name, { continued: false });
  doc.moveDown(0.2);
  doc.fontSize(11).font('Helvetica').fillColor('#141917').text(role);
  doc.moveDown(0.2);

  // Datos de contacto (una línea, solo confirmados)
  const contactParts = [location];
  if (email) contactParts.push(email);
  if (whatsapp) contactParts.push(whatsapp);
  if (github) contactParts.push(github);
  doc.fontSize(9.5).font('Helvetica').fillColor('#52605a').text(contactParts.join('  |  '));
  doc.moveDown(0.6);

  // Perfil profesional
  heading(doc, 'Perfil profesional');
  body(doc, about);
  doc.moveDown(0.4);

  // Experiencia práctica (Uber)
  heading(doc, 'Experiencia práctica');
  body(doc, 'Conductor de Uber durante 3 años, con 98% de clientes satisfechos. Orientación al cliente, resolución de problemas y puntualidad.');
  doc.moveDown(0.4);

  // Habilidades técnicas
  heading(doc, 'Habilidades técnicas');
  for (const group of skills) {
    doc.fontSize(9.5).font('Helvetica-Bold').fillColor('#0f6b5c').text(group.category, { continued: true });
    doc.font('Helvetica').fillColor('#141917').text(': ' + group.items.join('; '));
  }
  doc.moveDown(0.4);

  // Proyectos
  heading(doc, 'Proyectos');
  for (const p of projects) {
    doc.fontSize(10).font('Helvetica-Bold').fillColor('#141917').text(p.name, { continued: true });
    doc.font('Helvetica').fillColor('#52605a').text(` — ${p.status}`);
    body(doc, p.summary);
    if (p.repo) {
      doc.fontSize(9.5).font('Helvetica-Bold').fillColor('#52605a').text('Repositorio: ', { continued: true });
      doc.font('Helvetica').fillColor('#141917').text(` ${p.repo}`);
    }
    doc.moveDown(0.3);
  }

  // Formación académica
  heading(doc, 'Formación académica');
  for (const e of education) {
    doc.fontSize(9.5).font('Helvetica-Bold').fillColor('#141917').text(`${e.program} — ${e.institution}`, { continued: true });
    doc.font('Helvetica').fillColor('#52605a').text(` (${e.period}) — ${e.status}`);
  }
  doc.moveDown(0.4);

  // Certificaciones
  heading(doc, 'Certificaciones');
  for (const c of certifications) {
    doc.fontSize(9.5).font('Helvetica-Bold').fillColor('#141917').text(c.name, { continued: true });
    doc.font('Helvetica').fillColor('#52605a').text(` — ${c.platform}, ${c.date}`);
  }
  doc.moveDown(0.4);

  // Idiomas
  heading(doc, 'Idiomas');
  for (const l of languages) {
    doc.fontSize(9.5).font('Helvetica-Bold').fillColor('#141917').text(l.name, { continued: true });
    doc.font('Helvetica').fillColor('#52605a').text(` — ${l.level}`);
  }

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

main().then(() => {
  console.log(`CV generado en ${OUT_FILE}`);
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
