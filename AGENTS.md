# AGENTS.md — Guía de trabajo para agentes y desarrolladores

Este archivo define **cómo** se trabaja en el repositorio. Los requisitos están en [SPEC.md](SPEC.md); la verificación, en [docs/acceptance-criteria.md](docs/acceptance-criteria.md).

## 1. Estado del proyecto

- **Etapa actual: 5 (QA final y despliegue).** Etapas 0-4 completadas: documentación, andamiaje Vite+React, pre-renderizado, tema, menú móvil accesible, archivos estáticos, CV PDF, OG image, SEO. Falta: QA final (Lighthouse/axe si se instalan, enlaces, consola) y despliegue en Vercel.
- El despliegue requiere aprobación del usuario: no pushear a `sebam113/portafolio` ni vincular Vercel sin decidirlo.
- El usuario quiere **comprender, auditar y defender** el proyecto: toda decisión debe ser explicable y proporcional.

## 2. Mapa de documentación (evitar duplicar)

| Documento | Contenido | Cuándo actualizarlo |
| --- | --- | --- |
| `README.md` | Entrada: estado, instalación, ejecución, estructura, despliegue | Al crear scripts, cambiar estructura o despliegue |
| `SPEC.md` | Requisitos, alcance, riesgos | Al cambiar el alcance o agregar requisitos |
| `AGENTS.md` | Reglas de trabajo y etapas | Al cambiar el flujo de trabajo |
| `docs/architecture.md` | Stack, componentes, pre-renderizado, CV, SEO, decisiones | Ante cualquier decisión técnica nueva |
| `docs/design-system.md` | Tokens, paleta, tipografía, componentes, a11y visual | Al cambiar estilos o componentes de UI |
| `docs/content.md` | Datos, textos, estados de habilidades, pendientes | Al confirmar o corregir cualquier dato |
| `docs/acceptance-criteria.md` | Criterios y métodos de validación | Al agregar o ajustar requisitos verificables |

Regla: un dato vive en **un** documento y el resto lo referencia. No copiar tablas ni listas completas entre documentos.

## 3. Reglas de oro

1. **No inventar información.** Ni fechas, ni métricas, ni usuarios, ni tecnologías, ni funcionalidades, ni niveles de idioma, ni enlaces, ni títulos. Lo no confirmado es `[PENDIENTE]` en `docs/content.md`, nunca una suposición en el sitio.
2. **No publicar `[PENDIENTE]`** en HTML, CV ni metadatos. Antes de publicar: se reemplaza por el dato real o se omite el elemento.
3. **Contenido y presentación separados.** Los textos y datos viven en `src/content/`; los componentes solo renderizan.
4. **Stack mínimo.** React + Vite + JavaScript + CSS3. Prohibido agregar backend, router, gestor de estado, librería de UI/iconos/animación, CSS framework, fuentes externas o TypeScript sin aprobación explícita y justificación escrita.
5. **Contenido legible sin JavaScript.** Todo cambio debe conservar el HTML pre-renderizado con la información principal.
6. **Un solo cambio por etapa.** No reescribir archivos completos si basta una edición puntual.
7. **Cambios quirúrgicos.** Leer antes de editar; no tocar archivos ajenos al objetivo; no reformatear código no relacionado.
8. **Sin secretos** en el repositorio. Sin analítica, cookies ni rastreo.
9. **Documentación sincronizada** en el mismo cambio que el código.
10. **No afirmar que el sitio garantiza superar ATS.**

## 4. Economía de tokens y uso de agentes

- Resolver con el agente principal lo que una sola persona puede hacer. **No** paralelizar tareas triviales ni crear subagentes para leer o editar pocos archivos.
- Delegar o paralelizar solo si hay trabajo independiente y sustancial (p. ej., investigación externa larga o auditoría independiente al final).
- Antes de investigar, revisar la documentación existente: la investigación se registra una vez y se referencia.
- Inspeccionar solo lo necesario (leer rangos concretos, usar búsqueda por patrón), no volcar archivos enteros al contexto.
- Validar antes de re-ejecutar: no repetir un build o una búsqueda sin haber cambiado algo relevante.
- Mantener `docs/content.md` como único lugar de verdad para datos y pendientes.
- La prioridad es calidad y comprensión, no el ahorro extremo.

## 5. Flujo por etapas

Cada etapa termina con: build/validaciones aplicables, verificación contra [docs/acceptance-criteria.md](docs/acceptance-criteria.md), actualización de documentación y una **pausa para revisión del usuario** antes de la siguiente (salvo indicación contraria).

| Etapa | Objetivo | Validación mínima |
| --- | --- | --- |
| 0 | Documentación (actual) | Revisión del usuario; sin código |
| 1 | Andamiaje Vite + React, `package.json`, estructura, `index.html` con metadatos, `src/content/` inicial | `npm run dev` y `npm run build` exitosos |
| 2 | Sistema visual y layout: tokens CSS, tema claro/oscuro, Header/Nav responsive, Hero, Sobre mí | Build, ambos temas, teclado, móvil/escritorio |
| 3 | Secciones restantes: Proyectos, Habilidades (con estado), Blandas, Formación, Idiomas, Contacto | Contenido contra `docs/content.md`, sin `[PENDIENTE]` publicados |
| 4 | CV PDF + botón de descarga, pre-renderizado, OG image, favicon, `robots.txt`, `sitemap.xml`, JSON-LD | Texto extraíble del PDF, HTML sin JS con contenido, metadatos válidos |
| 5 | QA final y despliegue en Vercel | Lighthouse, axe, enlaces, consola, revisión de contenido |

Antes de cada etapa: leer solo la documentación relevante. Al terminar: actualizar los documentos afectados e informar qué cambió, cómo se verificó y qué queda pendiente.

## 6. Convenciones de código (a partir de la Etapa 1)

- Archivos de componentes en **PascalCase** (`ProjectCard.jsx`); hooks con prefijo `use`; utilidades en **camelCase**.
- Un componente por archivo, funcional, sin estado innecesario. Estado global solo para el tema; el resto es derivado de `src/content/`.
- JSX en `.jsx`; lógica pura en `.js`. Sin TypeScript.
- CSS: `tokens.css` (variables), `base.css` (reset y tipografía), `components.css` o CSS co-localizado por componente. Nombres de clase en kebab-case con prefijo semántico por componente (`project-card__title`). Sin estilos inline salvo valores dinámicos justificados.
- Datos de contenido con forma estable y documentada en [docs/content.md](docs/content.md).
- Enlaces externos: `target="_blank"` con `rel="noopener noreferrer"` y texto que indique que abre en nueva pestaña cuando aporte claridad.
- Prohibido `dangerouslySetInnerHTML` salvo justificación (p. ej., JSON-LD en `index.html`, que es plantilla estática).
- Comentarios solo donde expliquen el porqué (decisiones, workarounds), no lo obvio.

## 7. Comandos y herramientas

- Entorno actual verificado: Node 24, npm 11, git 2.x, Python 3.14. No hay navegador ni Playwright instalados; se instalarán como herramientas de desarrollo solo cuando la etapa lo requiera (preferentemente `npx` sin agregarlos a dependencias del sitio).
- Gestor: **npm** exclusivamente (no crear `pnpm-lock.yaml` ni `yarn.lock`).
- Comandos previstos: `npm run dev`, `npm run build`, `npm run preview`, `npm run cv`, más validaciones manuales de [docs/acceptance-criteria.md](docs/acceptance-criteria.md).
- No hay tests unitarios planificados en el MVP: la lógica es mínima y se valida por build, revisión de HTML generado y verificación manual/asistida. Si se agrega lógica no trivial, agregar prueba correspondiente.

## 8. Definición de terminado (por etapa)

- Se cumple el objetivo de la etapa y los criterios de aceptación aplicables.
- `npm run build` termina sin errores (desde Etapa 1).
- No hay errores nuevos en consola del navegador.
- No se publica ningún `[PENDIENTE]` ni afirmación sin respaldo en `docs/content.md`.
- Documentación actualizada y sin contradicciones.
- El resumen al usuario explica qué se hizo, por qué y cómo se verificó, en lenguaje comprensible, sin ocultar limitaciones.

## 9. Git

- Commits pequeños y temáticos (p. ej., `docs: planificación inicial`, `feat: hero y navegación`, `feat: sección proyectos`).
- No reescribir historial ni hacer `force-push`.
- No commitear `node_modules`, `dist` ni archivos de entorno local.
- El repositorio actual tiene rama `main` siguiendo a `origin/main`; trabajar sobre ella salvo que el usuario indique otra cosa.
