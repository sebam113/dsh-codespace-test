# Criterios de aceptación y validación

Cómo se comprueba que el portafolio cumple [SPEC.md](../SPEC.md). Cada criterio indica la etapa en que se verifica y el método. Los comandos exactos se fijarán en la Etapa 1 cuando exista `package.json`.

## 0. Etapa 0 — Documentación (actual)

- [ ] Existen `README.md`, `SPEC.md`, `AGENTS.md` y los cuatro documentos de `docs/`.
- [ ] Cada documento tiene responsabilidad propia y no contradice a los demás.
- [ ] Todo dato no confirmado está como `[PENDIENTE]` en `docs/content.md`.
- [ ] No existe código de producción, `package.json` ni dependencias.
- [ ] El usuario revisa y aprueba el plan antes de la Etapa 1.

## 1. Etapa 1 — Andamiaje y datos

- [ ] `npm install` completa sin errores; único lockfile (`package-lock.json`).
- [ ] `npm run build` y `npm run dev` funcionan.
- [ ] Estructura de carpetas coincide con `docs/architecture.md` (o el documento está actualizado).
- [ ] `index.html` tiene `lang="es"`, `title`, `meta description`, viewport.
- [ ] `src/content/` contiene los datos confirmados sin ningún `[PENDIENTE]` que se renderice.
- [ ] Sin dependencias de producción más allá de `react` y `react-dom`.

## 2. Etapa 2 — Sistema visual, tema y layout

- [ ] Tokens definidos en `tokens.css`; ningún color/tamaño mágico fuera de tokens.
- [ ] Modo claro y oscuro funcionan; el selector permite Claro/Oscuro/Sistema.
- [ ] La preferencia persiste tras recargar; sin preferencia se sigue al sistema.
- [ ] No hay parpadeo de tema al cargar (verificación visual con caché lenta simulada).
- [ ] Contraste: todo par texto/fondo usado ≥ 4,5:1 (texto normal) y ≥ 3:1 (texto grande); bordes de controles ≥ 3:1.
- [ ] Sin scroll horizontal a 320 px, 768 px, 1024 px y 1440 px.
- [ ] Enlace "Saltar al contenido" visible al enfocar; foco visible en todos los interactivos.
- [ ] Menú móvil: abre/cierra con teclado, `aria-expanded` correcto, `Escape` cierra.
- [ ] Con `prefers-reduced-motion: reduce` no hay animaciones.
- [ ] Un solo `h1`; jerarquía de encabezados sin saltos.

## 3. Etapa 3 — Secciones y contenido

- [ ] Hero contiene nombre, rol, orientación, stack, ubicación (si confirmada), disponibilidad (si confirmada), botón CV, GitHub, LinkedIn y contacto (los confirmados).
- [ ] Sobre mí, Proyectos, Habilidades, Blandas, Formación, Idiomas y Contacto están presentes y son alcanzables por anclas.
- [ ] Cada afirmación publicada puede rastrearse a un dato confirmado en `docs/content.md`.
- [ ] No hay `[PENDIENTE]`, `TODO`, "lorem ipsum" ni texto de ejemplo en el contenido renderizado.
- [ ] Las habilidades muestran estado textual (no solo color) y coinciden con la tabla aprobada.
- [ ] Proyectos: no se afirman funcionalidades no confirmadas; Facturador ARCA figura "en desarrollo"; no se afirma emisión de comprobantes fiscales reales.
- [ ] Enlaces externos existentes abren con `rel="noopener noreferrer"`; no hay `href="#"`.
- [ ] Navegación completa por teclado en orden lógico.

## 4. Etapa 4 — CV, pre-renderizado y SEO

- [ ] El PDF existe en `public/cv/sebastian-morales-cv.pdf` y el botón del Hero lo descarga.
- [ ] `pdftotext` (o copiar/pegar desde un visor) extrae el texto en orden legible: nombre, rol, contacto, perfil, habilidades, proyectos, formación, idiomas.
- [ ] El PDF es de una columna, sin tablas ni imágenes que rompan la extracción; metadatos `title` y `author` presentes.
- [ ] El contenido del PDF coincide con el del sitio y con `docs/content.md` (sin datos no confirmados).
- [ ] `npm run build` genera `dist/index.html` con el contenido principal en el HTML (verificado con `curl`/lectura sin ejecutar JS o con `grep` sobre el archivo).
- [ ] Al abrir `dist/index.html` con JavaScript deshabilitado se leen todas las secciones.
- [ ] `dist/index.html` contiene Open Graph y Twitter Card; `og-image.png` existe y pesa < 200 KB.
- [ ] `robots.txt` referencia el sitemap; `sitemap.xml` contiene la URL definitiva (no `[PENDIENTE]` ni dominio de ejemplo).
- [ ] JSON-LD válido (probar en Rich Results Test o validador de schema.org) y solo con datos confirmados.
- [ ] No hay errores al hidratar (consola limpia, sin warnings de mismatch).

## 5. Etapa 5 — QA final y despliegue

### Rendimiento (Lighthouse móvil, build de producción servido con `npm run preview`)
- [ ] Performance ≥ 90; LCP < 2,5 s; CLS < 0,05; INP < 200 ms.
- [ ] JS inicial ≤ 70 KB gzip; CSS ≤ 15 KB gzip; HTML ≤ 30 KB gzip; total sin CV ≤ 160 KB.
- [ ] Sin recursos de terceros (fuentes, CDN, analítica).

### Accesibilidad
- [ ] Lighthouse Accessibility ≥ 95 (objetivo 100) y axe DevTools sin fallos críticos/serios.
- [ ] Tema claro y oscuro revisados con teclado y lector (estructura de encabezados y landmarks correcta).

### Navegadores y dispositivos
- [ ] Revisión en Chrome, Firefox y Safari/Edge actuales (o emulación representativa) en móvil, tablet y escritorio.
- [ ] Sin errores críticos en consola en producción.

### SEO y contenido
- [ ] Título y descripción únicos y descriptivos; canonical correcto con el dominio definitivo.
- [ ] Enlaces internos por ancla funcionan; enlaces externos responden (código 2xx/3xx).
- [ ] Revisión final de `docs/content.md`: cero pendientes que debieron publicarse, todos los marcadores de lo omitido documentados.
- [ ] El sitio desplegado en Vercel carga el build de `main` y el CV se descarga desde la URL pública.

### Despliegue
- [ ] Repositorio en GitHub con `node_modules/` y `dist/` fuera de Git.
- [ ] Proyecto en Vercel: build command `npm run build`, output `dist`, dominio asignado (`[PENDIENTE]` hasta confirmar) o URL de Vercel.
- [ ] Al cambiar de dominio: `site.js`, sitemap/robots, `og:url` y canonical actualizados y redesplegados.

## 6. Criterios globales (aplican desde la Etapa 1)

- [ ] `npm run build` termina con código de salida 0.
- [ ] La documentación refleja el estado real (sin secciones que describan algo no implementado como si existiera).
- [ ] Cada etapa tiene un resumen para el usuario con: qué cambió, por qué, cómo se verificó, qué queda pendiente.
- [ ] Ninguna dependencia nueva sin justificación registrada en `docs/architecture.md`.

## 7. Cómo se verifica (métodos previstos)

| Verificación | Método |
| --- | --- |
| HTML sin JavaScript | Leer `dist/index.html` con `curl`/herramienta de lectura; deshabilitar JS en el navegador |
| Contraste | Cálculo de luminancia WCAG (script puntual) + verificación visual |
| Responsive | DevTools responsive a 320/768/1024/1440 px |
| Accesibilidad | Lighthouse + axe DevTools + navegación por teclado |
| Rendimiento | Lighthouse móvil sobre `npm run preview` |
| PDF | `pdftotext`/copiar-papel + revisión visual de una página |
| SEO | Revisión de etiquetas en `dist/index.html`; validador de JSON-LD |
| Enlaces | Revisión manual y `curl -I` de los enlaces externos |
| Consola | Revisión de la pestaña Console en producción |
