# SPEC — Requisitos del portafolio

Documento normativo de **qué** se construye. El **cómo** técnico está en [docs/architecture.md](docs/architecture.md); el diseño visual en [docs/design-system.md](docs/design-system.md); los textos y datos en [docs/content.md](docs/content.md); la verificación en [docs/acceptance-criteria.md](docs/acceptance-criteria.md).

## 1. Objetivo

Conseguir entrevistas para el primer empleo de Sebastián Morales como **Desarrollador Web Junior / Trainee / Pasantía**, demostrando competencias reales mediante un sitio que:

1. Puede ser extraído e interpretado por ATS y herramientas de IA.
2. Permite a RR. HH. entender el perfil en 5–10 segundos.
3. Da a reclutadores técnicos evidencia suficiente para evaluar proyectos, decisiones y conocimientos.

Principio rector: **construir un portafolio que consiga entrevistas, demuestre competencias reales y sea técnicamente defendible.**

## 2. Público y pruebas que debe superar

| Público | Qué busca | Dónde lo encuentra |
| --- | --- | --- |
| ATS / IA | Texto plano extraíble, títulos convencionales, tecnologías explícitas, fechas y estados | `index.html` pre-renderizado + CV PDF con texto seleccionable |
| RR. HH. | Rol, stack, ubicación, disponibilidad, contacto y CV en segundos | Hero + barra de navegación + botón CV |
| Técnico | Proyectos reales, decisiones, stack, repositorio y demo | Secciones Proyectos, Habilidades y enlaces verificables |

## 3. Alcance

### Dentro del alcance (MVP)

- Una única página de inicio con navegación por secciones: Inicio, Sobre mí, Proyectos, Habilidades técnicas, Habilidades blandas, Formación, Idiomas, Contacto.
- Modo claro y oscuro con selector de tema.
- Diseño responsive mobile-first.
- Contenido centralizado en módulos de datos, sin inventar información.
- Descarga de CV en PDF apto para ATS.
- SEO estático: metadatos, Open Graph, `robots.txt`, `sitemap.xml`, JSON-LD.
- Pre-renderizado a HTML: el contenido principal se lee sin ejecutar JavaScript.
- Despliegue estático en Vercel.

### Fuera del alcance

- Backend, API, base de datos, autenticación, formulario de contacto con envío real o almacenamiento de datos.
- Blog, i18n multiidioma, rutas múltiples o gestor de contenido.
- Analítica, cookies, rastreadores o publicidad.
- Panel de administración, integración con GitHub API o carga dinámica de repositorios.
- Tests end-to-end exhaustivos o infraestructura Docker propia.

## 4. Requisitos funcionales

### RF-01 — Inicio (Hero)
Debe mostrar, sin necesidad de scroll ni interacción y en texto real: nombre, rol ("Desarrollador Web Junior"), orientación (Full Stack, backend y bases de datos SQL), stack principal, ubicación, disponibilidad laboral (solo cuando esté confirmada), botón destacado de descarga de CV, acceso a GitHub y contacto (solo los canales confirmados; LinkedIn no existe y se omite). Los datos aún no confirmados se muestran como `[PENDIENTE]` solo en desarrollo y se omiten o reemplazan antes de publicar (ver RF-12).

### RF-02 — Navegación
Barra con enlaces a cada sección (`#inicio`, `#sobre-mi`, `#proyectos`, `#habilidades`, `#habilidades-blandas`, `#formacion`, `#idiomas`, `#contacto`). Debe funcionar con teclado, cerrar el menú móvil con `Escape`, exponer `aria-expanded` y no ocultar contenido en ausencia de JavaScript. Un enlace "Saltar al contenido" es obligatorio.

### RF-03 — Tema claro/oscuro
Selector accesible con tres estados efectivos: claro, oscuro y preferencia del sistema. La preferencia del usuario se persiste en `localStorage`; sin preferencia guardada se respeta `prefers-color-scheme`. El tema se aplica antes del primer pintado para evitar parpadeo (FOUC). Todo contenido debe verse correctamente en ambos temas.

### RF-04 — Sobre mí
Presentación breve orientada a formación, orientación técnica, experiencia práctica (proyectos) y objetivo profesional. Sin biografía extensa ni frases genéricas. Máximo orientativo: 3 párrafos cortos o 1 párrafo + 3–4 viñetas concretas.

### RF-05 — Proyectos
Cada proyecto se documenta de forma individual con: nombre, problema, solución implementada, tecnologías, funcionalidades, decisiones técnicas, estado, repositorio GitHub y demo (si existe). Proyectos identificados: **Agenda App** (desplegado), **Facturador ARCA** (maqueta de diseño, en pausa, sin código real) y **Ruloweb** (omitido del sitio por falta de datos). Reglas:
- Agenda App: FastAPI, PostgreSQL/Neon, frontend desplegado, CRUD de contactos, búsqueda. Autenticación con bcrypt + JWT y migraciones con Alembic, funcionando en producción al 17/12/2026. Demo URL pendiente: no renderizar enlace de demo, sí el repositorio.
- Facturador ARCA: maqueta de diseño en pausa, sin código real. No afirmar que emite comprobantes fiscales reales ni que es un producto funcional.
- Ruloweb: no se publica por falta de datos.
- Sin métricas, usuarios, resultados ni enlaces inventados.

### RF-06 — Habilidades técnicas
Agrupadas por categoría: Frontend, Backend, Bases de datos, Control de versiones, APIs, Despliegue y Seguridad aplicada. Cada tecnología muestra su estado real de forma visible y textual (no solo color): **Experiencia práctica**, **En aprendizaje** o estado confirmado equivalente. La clasificación debe ser confirmada por el usuario (ver [docs/content.md](docs/content.md)). No incluir categorías sin tecnologías confirmadas (por ejemplo Desarrollo mobile ni Herramientas de IA no confirmadas). Ciberseguridad no se incluye como habilidad; sí como formación futura.

### RF-07 — Habilidades blandas
Resolver problemas, pensamiento lógico y analítico, aprendizaje autónomo, adaptabilidad, perseverancia, organización, investigación, comunicación y colaboración. Cada una debe acompañarse de una evidencia breve y defendible (situación real de estudio o proyecto) o, si no existe, no publicarse. Prohibidas las afirmaciones vacías.

### RF-08 — Formación
Incluir Tecnicatura en Programación (Teclab), certificaciones de freeCodeCamp y formación complementaria. Estado y fechas `[PENDIENTE]` de verificación. No mostrar "en curso" ni "finalizado" sin confirmación.

### RF-09 — Idiomas
Mostrar solo los idiomas confirmados con su nivel real (Español nativo, Inglés conversacional). Sin niveles hasta confirmarlos; no usar barras ni porcentajes decorativos. Portugués no confirmado: omitir.

### RF-10 — Contacto
Email, LinkedIn, GitHub y WhatsApp solo si se confirma su publicación. Los enlaces deben ser clicables y verificables. Sin formularios que simulen envío.

### RF-11 — CV descargable
Botón visible que enlaza a un PDF estático (p. ej. `/cv/sebastian-morales-cv.pdf`) con `download` o apertura directa. El PDF debe: tener texto seleccionable, estructura lineal de una columna, títulos convencionales, sin tablas complejas ni gráficos que rompan la extracción, y contenido coherente con el sitio. Si el PDF aún no existe, el botón no debe aparentar funcionar (se deshabilita o se marca como pendiente y se excluye del build público). Su contenido se detalla en [docs/content.md](docs/content.md).

### RF-12 — Política de datos pendientes
Todo dato no confirmado se marca con `[PENDIENTE]` en `docs/content.md` y en los datos fuente. Ningún `[PENDIENTE]` debe aparecer en el sitio publicado ni en el CV: antes de publicar se reemplaza por el dato real o se omite el elemento. No hay lugar para "placeholders" visibles que simulen información real.

## 5. Requisitos no funcionales

### RNF-01 — ATS, SEO y contenido sin JavaScript
- HTML semántico (`header`, `nav`, `main`, `section`, `article`, `footer`) y jerarquía de encabezados con un solo `h1`.
- Contenido principal presente en el HTML entregado por el servidor (pre-renderizado en build), no inyectado solo por JavaScript.
- Metadatos: `<title>`, meta description, canonical (cuando exista dominio), Open Graph, Twitter Card, `lang="es"`.
- `robots.txt` y `sitemap.xml` con la URL definitiva; JSON-LD `Person` con datos verdaderos.
- Palabras clave usadas con naturalidad (React, JavaScript, Node.js, Python, FastAPI, SQL, PostgreSQL, etc.). Prohibidas prácticas engañosas (keywords ocultas, texto duplicado, cloaking).
- El proyecto **no afirma** garantizar la superación de todos los ATS.

### RNF-02 — Rendimiento
- Sin librerías de UI, animación, iconos ni fuentes externas. Fuente del sistema (system font stack).
- Presupuesto orientativo (gzip, sin PDF): JS inicial ≤ 70 KB, CSS ≤ 15 KB, total ≤ 160 KB. Sin imágenes en el MVP salvo `og-image` y favicon; si se añaden capturas, formato WebP/AVIF, `width`/`height` explícitos y lazy loading.
- Objetivos Lighthouse móvil: Performance ≥ 90, LCP < 2,5 s, CLS < 0,05, INP < 200 ms. Accesibilidad ≥ 95 (ideal 100).
- Animaciones solo CSS, discretas, con `prefers-reduced-motion`.

### RNF-03 — Accesibilidad (objetivo WCAG 2.2 AA razonable)
Contraste mínimo 4,5:1 en texto normal (verificado en [docs/design-system.md](docs/design-system.md)), foco visible, navegación completa por teclado, landmarks, `aria-*` correctos, texto alternativo en imágenes, estados comunicados en texto, sin dependencia del color.

### RNF-04 — Compatibilidad
Navegadores modernos (últimas 2 versiones de Chrome, Firefox, Edge y Safari). JavaScript no crítico para leer contenido. Sin polyfills innecesarios.

### RNF-05 — Privacidad y seguridad
Sin backend ni recolección de datos. Enlaces externos con `rel="noopener noreferrer"` cuando abran nueva pestaña. Sin secretos ni tokens en el repositorio. La única persistencia es la preferencia de tema en `localStorage`.

### RNF-06 — Mantenibilidad
- JavaScript (no TypeScript) con JSX; componentes funcionales pequeños y reutilizables.
- Contenido separado de la presentación en `src/content/`.
- CSS con custom properties y convención única de nombres; sin `!important` salvo justificación.
- Sin abstracciones ni dependencias sin justificación. Toda decisión técnica relevante queda en [docs/architecture.md](docs/architecture.md).

## 6. Restricciones y decisiones detectadas

1. **React (CSR) vs. contenido legible sin JavaScript.** Una SPA de React sin más entrega un `index.html` vacío. Se resuelve con pre-renderizado en build usando las capacidades de Vite y `react-dom/server` (sin dependencias extra). Ver [docs/architecture.md](docs/architecture.md).
2. **Portafolio sin backend vs. proyectos con backend.** La restricción aplica al sitio del portafolio; Agenda App y Facturador ARCA documentan su propio stack.
3. **Pedido de "estado de habilidades" sin datos confirmados.** Se propone una matriz tentativa en [docs/content.md](docs/content.md) que el usuario debe confirmar; hasta entonces ningún estado se publica como definitivo.
4. **"Proyectos con enlaces verificables" vs. enlaces pendientes.** Un proyecto sin repositorio o demo verificable no se publica como si los tuviera; se indica el estado o se omite del MVP.
5. **WhatsApp y redes.** Solo se muestran si el usuario confirma que desea publicarlos.
6. **Sin dominio definitivo.** Sitemap, canonical y `og:url` quedan parametrizados por una variable de build hasta confirmarlo.
7. **El CV no se genera en el navegador.** Se produce como PDF estático versionado en el repositorio; así es indexable, descargable y auditable.

## 7. Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Datos inventados o inflados dañan credibilidad | Regla de veracidad, marcadores `[PENDIENTE]`, validación contra `docs/content.md` antes de publicar. |
| Contenido invisible para ATS por ser SPA | Pre-renderizado en build + verificación con `curl` sin ejecutar JS. |
| Proyectos sin información suficiente | Ruloweb y detalles faltantes permanecen como pendientes; no se publican afirmaciones no verificadas. |
| Deuda por sobre-ingeniería | Stack mínimo; cualquier dependencia nueva requiere justificación en architecture.md. |
| Fechas/estados de formación incorrectos | No publicar hasta confirmación del usuario. |

## 8. Criterios de éxito del producto

- Un reclutador entiende perfil, stack, ubicación y contacto en menos de 10 segundos.
- El HTML sin JavaScript contiene nombre, rol, proyectos, tecnologías y contacto.
- El CV se descarga, se abre y su texto se extrae correctamente.
- Build de producción exitoso, sin errores críticos de consola, con presupuestos de rendimiento y accesibilidad cumplidos.
- El usuario puede explicar y defender cada decisión técnica y cada afirmación del sitio.
