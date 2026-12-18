# Arquitectura — Portafolio de Sebastián Morales

Explica **cómo** se resuelven técnicamente los requisitos de [SPEC.md](../SPEC.md). Todo lo aquí decidido debe poder explicarse en una entrevista.

## 1. Resumen de la decisión

| Aspecto | Decisión | Por qué |
| --- | --- | --- |
| App | SPA estática de una sola página con React 19 | Requisito del usuario; componente reutilizable para secciones y tarjetas |
| Build | Vite (react plugin) | Estándar de facto para React sin configuración pesada; dev rápido y build optimizado |
| Lenguaje | JavaScript (JSX), sin TypeScript | Requisito explícito; el sitio tiene poca lógica y datos tipados de facto por documentación |
| Estilos | CSS3 propio con custom properties | Control total de accesibilidad y tokens; sin dependencias de UI |
| Contenido | Módulos JS en `src/content/` | Separación datos/presentación; una sola fuente de verdad editable sin tocar componentes |
| HTML indexable | Pre-renderizado en build con `react-dom/server` | El HTML generado ya contiene el texto; sin librerías adicionales |
| Tema | `data-theme` en `<html>` + script inline mínimo + `localStorage` | Sin parpadeo (FOUC), respeta preferencia del sistema |
| CV | PDF estático versionado en `public/cv/` | Descarga directa, texto seleccionable, legible por ATS, sin generación en cliente |
| Medición | CSS/JS mínimos, sin fuentes externas ni librerías | Core Web Vitals y bundle pequeño |
| Hosting | Vercel (estático) | Plan gratuito, despliegue automático desde GitHub |

## 2. Por qué pre-renderizar (decisión clave)

Una SPA de React en modo cliente entrega un `index.html` casi vacío; los ATS y crawlers que no ejecutan JavaScript no verían el contenido. El requisito es que la información principal esté en el HTML.

**Solución sin dependencias extra:** Vite permite importar el mismo árbol de React en Node durante el build:

1. `src/entry-server.jsx` exporta una función que renderiza `<App />` a string con `renderToString` de `react-dom/server`.
2. `scripts/prerender.mjs` se ejecuta **después** de `vite build` (script `postbuild` o `build` encadenado):
   - construye el cliente normalmente;
   - compila el servidor con `vite build --ssr src/entry-server.jsx --outDir dist-ssr`;
   - renderiza el HTML y lo inserta en el marcador `<!--app-html-->` de `dist/index.html`;
   - elimina `dist-ssr` para no publicarlo.
3. `src/entry-client.jsx` usa `hydrateRoot` sobre `#root` para hacer interactivo el HTML ya presente (tema, menú móvil, año del footer).

Resultado: el archivo `dist/index.html` contiene todo el texto, encabezados y enlaces; con JavaScript deshabilitado se lee igual (menos el selector de tema y el menú móvil, que deben tener alternativa sin JS o no ocultar contenido sin JS). Coste: ~20 líneas de script y cero dependencias nuevas.

Alternativas descartadas:
- **`vite-plugin-ssr`/framework completo (Next, Astro, Remix):** sobredimensionado para una página y contradice el stack pedido (React + Vite).
- **`react-snap`/`puppeteer` en build:** añade navegador headless y complejidad; innecesario.
- **Contenido duplicado a mano en `index.html`:** se desincroniza y perjudica SEO (contenido duplicado).
- **`vite-plugin-ssg`:** dependencia extra para algo resoluble con la API de Vite.

**Riesgo a controlar:** el HTML pre-renderizado y el árbol hidratado deben coincidir. Si el tema aplicado en `<html>` cambia atributos fuera de React, no hay problema porque el script opera sobre `<html>`, no sobre nodos que React controle. Evitar `Date`/`Math.random` en el render (el año del footer se toma de una constante o se calcula igual en servidor y cliente).

## 3. Estructura de módulos

```text
src/
├── entry-client.jsx        # hydrateRoot(<App />)
├── entry-server.jsx        # renderToString(<App />)
├── App.jsx                 # orden de secciones
├── content/
│   ├── profile.js          # nombre, rol, orientación, stack, ubicación, disponibilidad, contacto
│   ├── projects.js         # lista de proyectos y campos
│   ├── skills.js           # categorías y estado por tecnología
│   ├── softSkills.js       # competencias con evidencia
│   ├── education.js        # formación, certificaciones, idiomas
│   ├── site.js             # navegación, metadatos, URLs
│   └── drafts.js           # [solo desarrollo] textos [PENDIENTE] — nunca se importa en producción
├── hooks/
│   ├── useTheme.js         # lee/escribe preferencia, expone tema efectivo
│   └── useActiveSection.js # (opcional) resalta sección activa; mejora progresiva
├── components/
│   ├── layout/             # SkipLink, Header, Nav, Footer, Section
│   ├── ui/                 # Button, Badge, Card, Chip, ThemeToggle, Icon, ExternalLink
│   └── sections/           # Hero, About, Projects, Skills, SoftSkills, Education, Languages, Contact
├── lib/
│   ├── links.js            # helper para enlaces externos y atributos seguros
│   └── theme.js            # constantes de tema y lectura segura de localStorage
└── styles/
    ├── tokens.css          # variables de diseño (ver design-system.md)
    ├── base.css            # reset, tipografía, foco, utilidades
    ├── layout.css          # contenedor, grid, header, secciones
    └── components.css      # botones, tarjetas, badges, tema, etc.
```

Criterio de tamaño: si un componente supera ~80 líneas de JSX, dividirlo. Los datos nunca se escriben dentro del JSX.

## 4. Modelo de contenido

Cada módulo de `src/content/` exporta objetos/arreglos con forma estable. Los campos que pueden faltar se representan con `null` (nunca con texto "N/A" ni `[PENDIENTE]` en el dato final). Los componentes **no renderizan** un campo `null`: omiten el elemento o el bloque completo. Así se garantiza que ningún `[PENDIENTE]` llegue a producción.

Ejemplo de forma de proyecto (los valores son ilustrativos, el contenido real está en [content.md](content.md)):

```js
{
  id: 'agenda-app',
  name: 'Agenda App',
  status: 'desplegado',            // 'en-desarrollo' | 'desplegado' | 'pendiente'
  summary: '...',                 // problema + solución en 2-3 líneas
  problem: '...',
  solution: '...',
  technologies: ['FastAPI', 'PostgreSQL', 'Neon'],
  features: ['CRUD de contactos', 'Búsqueda'],
  decisions: [],                  // vacío si no hay decisiones documentadas
  repoUrl: null,                  // null => se omite el enlace
  demoUrl: null,
}
```

Regla de render: `repoUrl && <Enlace ... />`. Un `null` nunca se muestra como botón deshabilitado salvo el CV cuando el PDF aún no existe en un entorno de desarrollo (ver §7).

Los campos `decisions` son obligatorios en la plantilla de documentación del proyecto (los llena el usuario); no se inventan.

## 5. Tema claro/oscuro

Mecánica:
- Atributo `data-theme="light" | "dark"` en `<html>`. Sin atributo = preferencia del sistema.
- Script inline en `<head>` (antes del CSS, mínimo, sin dependencias) que lee `localStorage.getItem('theme')` y aplica el atributo si existe. Evita el parpadeo de tema al cargar.
- `useTheme` mantiene el estado de React sincronizado con `<html>` y con el cambio del sistema (`matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`).
- Persistencia: `localStorage` con clave `theme`; valores `'light'`, `'dark'` o ausencia (sistema). `localStorage` puede fallar (modo privado, bloqueo): se envuelve en `try/catch` y se degrada a preferencia del sistema.
- El selector (`ThemeToggle`) es un `<button>` con tres opciones efectivas; puede implementarse como botón que cicla Claro → Oscuro → Sistema o como grupo `role="radiogroup"`. Recomendado grupo con botones/radios para estado explícito y accesible. Se decide en Etapa 2.

Reglas: ningún contenido depende del color para comunicar estado (Badge con texto + color). Los tokens deben cumplir contraste en ambos temas.

## 6. Navegación y responsive

- Una página, anclas `#id` a secciones con `scroll-margin-top` para compensar el header fijo.
- Header sticky discreto; en móvil, botón de menú con `aria-expanded`, `aria-controls`, cierre con `Escape` y clic fuera. En ausencia de JS, los enlaces del menú se muestran o no se ocultan (fallback CSS `:target`/details/summary o simplemente enlaces siempre visibles en una fila deslizable). Decisión recomendada: en móvil sin JS, mostrar los enlaces en un `<details>` nativo o listarlos horizontalmente; evaluar en Etapa 2.
- Breakpoints mobile-first: base ≤ 40rem (móvil), `@media (min-width: 48rem)` tablet, `@media (min-width: 64rem)` escritorio. Sin frameworks.
- Foco visible (`:focus-visible`) y enlace "Saltar al contenido".

## 7. CV descargable (PDF)

- Fuente: documento HTML/CSS propio en `scripts/cv/curriculum.html` (o generador) que comparte contenido con `docs/content.md`.
- Generación: script `npm run cv` con **pdfkit** (devDependency, no entra al bundle del sitio) que genera el PDF a partir de contenido estructurado. Alternativa descartada: navegador headless (no instalado en el entorno y añade complejidad).
- Requisitos del PDF: una columna, texto seleccionable, fuentes del sistema o estándar, encabezados convencionales (`Datos personales`, `Perfil profesional`, `Experiencia`, `Proyectos`, `Habilidades técnicas`, `Formación`, `Idiomas`), sin tablas ni columnas múltiples, enlaces con texto visible, metadatos `title`/`author` rellenados.
- Almacenamiento: `public/cv/sebastian-morales-cv.pdf` (ruta estable). Sin fechas en el nombre para no romper enlaces.
- Botón: `Button` con `href="/cv/sebastian-morales-cv.pdf"`, `download`, texto "Descargar CV (PDF)" y tamaño/peso visible opcional. Si el PDF no existe se trata como pendiente de publicación (ver acceptance).
- El CV se mantiene sincronizado con `docs/content.md`; cuando cambia un dato se regenera el PDF en la misma etapa.

## 8. SEO, metadatos y datos estructurados

Todo en `index.html` (plantilla Vite), que el pre-render conserva:
- `lang="es"`, `meta charset`, `viewport`.
- `<title>` y `meta description` orientados a "Sebastián Morales — Desarrollador Web Junior | Full Stack, Backend y SQL".
- Canonical y `og:url` con la URL configurable en `src/content/site.js` (placeholder `[PENDIENTE]` hasta confirmar dominio; se actualiza antes de publicar).
- Open Graph (`og:type=profile`, `og:title`, `og:description`, `og:image`, `og:locale=es_AR` si se confirma) y Twitter Card `summary_large_image`.
- `link rel="icon"` SVG + `apple-touch-icon` si aplica.
- JSON-LD (`schema.org/Person`): `name`, `jobTitle`, `knowsAbout` (solo tecnologías confirmadas), `url`, `sameAs` (solo perfiles confirmados), `alumniOf` (si se confirma institución y estado). Sin datos inventados; si un dato falta, se omite la propiedad.
- `public/robots.txt` (allow total + URL del sitemap) y `public/sitemap.xml` (una URL con última modificación real). Si el dominio sigue `[PENDIENTE]`, los archivos no se publican con URL falsa: se genera la versión con dominio confirmado antes de desplegar.
- Imagen Open Graph: `public/og-image.png` 1200×630, generada una vez (screenshot del Hero o plantilla simple con nombre y rol), < 200 KB.

## 9. Rendimiento

- Dependencias de producción: `react`, `react-dom` (únicas). Herramientas de desarrollo: `vite`, `@vitejs/plugin-react`; opcionalmente Playwright solo para generar CV/QA, nunca en el bundle.
- CSS único importado en `entry-client` (Vite lo extrae a un archivo con hash). Sin CSS-in-JS.
- Iconos: SVG inline pequeños (16–24 px), pocos; sin librería.
- Imágenes: el MVP no usa fotografía en el sitio. Si se añade avatar o capturas: `<img loading="lazy" decoding="async" width height alt>` y formatos WebP/AVIF.
- Fuentes: stack de sistema (`system-ui, -apple-system, 'Segoe UI', Roboto, ...`), sin descargas.
- Animaciones: solo transiciones CSS de opacidad/transformación ≤ 200 ms, desactivadas con `prefers-reduced-motion`.
- Presupuesto (gzip): JS inicial ≤ 70 KB, CSS ≤ 15 KB, HTML ≤ 30 KB, total ≤ 160 KB sin CV.
- Build: Vite minifica y hace tree-shaking; sin `sourcemap` en producción.

## 10. Despliegue en Vercel

- Importar el repo de GitHub en Vercel (plan Hobby/gratuito).
- Framework preset: Vite. Build Command: `npm run build`. Output Directory: `dist`. Install Command: `npm install`.
- Sin `vercel.json` salvo que haga falta para headers de caché/seguridad; si se añade, justificar (p. ej., `Cache-Control` para `/assets`, `X-Content-Type-Options`). No es imprescindible para el MVP.
- Sin funciones serverless ni API.
- Dominio: `[PENDIENTE]`; al asignarlo, actualizar `site.js` (URL), `index.html` si aplica, regenerar `sitemap.xml`/`robots.txt` y volver a desplegar.
- Rollback: desde el panel de Vercel (deployments) o `git revert`.

## 11. Registro de decisiones

Cada decisión técnica nueva se añade aquí con: contexto, decisión, alternativas, consecuencias.

| # | Decisión | Alternativas descartadas | Motivo |
| --- | --- | --- | --- |
| D1 | React + Vite, JS sin TS | Next/Astro/TS | Stack pedido y mínimo |
| D2 | Pre-render en build con `react-dom/server` | Framework SSG, puppeteer, HTML manual | Cero dependencias extra y HTML con contenido |
| D3 | CSS propio con tokens | Tailwind, CSS-in-JS, librería de componentes | Accesibilidad y control; sin peso ni dependencias |
| D4 | Contenido en módulos JS | Markdown + plugin, CMS, JSON remoto | Una página, sin infraestructura; editable con revisión |
| D5 | Tema con `data-theme` + script inline | Solo CSS `prefers-color-scheme` (sin elección), librería de tema | Permite elección manual sin parpadeo |
| D6 | CV PDF estático versionado | Generar en cliente (jsPDF), página HTML imprimible | ATS-friendly, descarga directa, sin peso en el bundle |
| D7 | Sin router | React Router | Una sola página con anclas |
| D8 | Vite 7.x + `@vitejs/plugin-react` 5.x + React 19 | Vite 8 + plugin-react 6 (peers raros: oxc-transform, rolldown, babel compiler) | Estabilidad y pares de dependencia estándar |
| D9 | npm | pnpm/yarn | Un solo lockfile coherente con el entorno; npm es el estándar pedido |
| D10 | CV con pdfkit (devDependency) | Playwright/headless browser, jsPDF en cliente | Sin navegador en el entorno; pdfkit no entra al bundle y genera PDF con texto seleccionable |
| D11 | OG image con sharp (devDependency) | Screenshot del Hero, plantilla externa | Generación determinista 1200×630 desde SVG; cero dependencia de red en build |

## 12. Limitaciones conocidas

- El pre-render es estático: no hay SSR en producción ni contenido dinámico; es aceptable para un portafolio.
- Si el JavaScript está deshabilitado, el menú móvil y el selector de tema no funcionan; el contenido sigue siendo legible. Se busca que la navegación por anclas sea usable igualmente.
- El PDF del CV depende de un paso de generación con navegador headless; en entornos sin red se puede omitir y versionar el PDF generado localmente.
- No se garantiza el resultado en todos los ATS; se maximiza la compatibilidad con prácticas estándar.
