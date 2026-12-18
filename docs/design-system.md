# Sistema de diseño — Portafolio de Sebastián Morales

Identidad visual y reglas de UI. Los tokens aquí propuestos se implementan en `src/styles/tokens.css` durante la Etapa 2. La paleta y los contrastes ya fueron verificados numéricamente (fórmula WCAG 2.x).

## 1. Dirección visual

**Concepto:** "precisión técnica, sin ruido". Una página sobria, densa en información útil y fácil de escanear, con acentos de color contenidos que guían la lectura (rol, estado, llamado a la acción). Transmite profesionalismo de ingeniería, no creatividad decorativa.

- **Evitar:** gradientes llamativos, glassmorphism, animaciones de scroll, cursivas decorativas, badges sin texto, fondos con imágenes que reduzcan contraste.
- **Priorizar:** jerarquía tipográfica clara, mucho aire entre secciones, tarjetas con borde sutil, etiquetas textuales de estado, foco visible.
- **Estética:** editorial técnica. Números y etiquetas en monoespaciada del sistema para stack y estados, texto en sans del sistema.

## 2. Principios

1. La información primero: sin imágenes ni animaciones que oculten contenido.
2. Escaneable en bloques: cada sección responde a una pregunta del reclutador.
3. Accesible por defecto: contraste ≥ 4,5:1, foco visible, no depender del color.
4. Consistente: todo sale de tokens; nada de valores mágicos repetidos.
5. Mobile-first: el diseño base es móvil; se amplía con media queries.

## 3. Tokens

### 3.1 Color (tema claro)

| Token | Valor | Uso | Contraste verificado |
| --- | --- | --- | --- |
| `--color-bg` | `#f7f7f4` | Fondo de página | — |
| `--color-surface` | `#ffffff` | Tarjetas, header | — |
| `--color-surface-alt` | `#eef2ef` | Bloques alternos, chips | — |
| `--color-border` | `#d8ded9` | Bordes decorativos | No usar para texto |
| `--color-text` | `#141917` | Texto principal | 16.56:1 sobre bg |
| `--color-text-muted` | `#52605a` | Texto secundario | 6.15:1 sobre bg; 6.6:1 sobre surface |
| `--color-accent` | `#0f6b5c` | Enlaces, botón primario, foco | 5.97:1 sobre bg |
| `--color-accent-contrast` | `#ffffff` | Texto sobre accent | 6.41:1 sobre accent |
| `--color-accent-soft` | `#dff1ec` | Fondo de badges/estados informativos | texto `--color-text` sobre él: 15.18:1 |
| `--color-warn` | `#7a4a00` | Estado "en desarrollo" (texto) | 6.97:1 sobre bg; 6.52:1 sobre warn-soft |
| `--color-warn-soft` | `#fbeed7` | Fondo de estado "en desarrollo" | — |
| `--color-border-strong` | `#6b7872` | Bordes de controles (inputs, botones secundarios) | 4.30:1 sobre bg; 4.61:1 sobre surface |

### 3.2 Color (tema oscuro)

| Token | Valor | Uso | Contraste verificado |
| --- | --- | --- | --- |
| `--color-bg` | `#0d1211` | Fondo de página | — |
| `--color-surface` | `#141b19` | Tarjetas, header | — |
| `--color-surface-alt` | `#1c2623` | Bloques alternos, chips | — |
| `--color-border` | `#2a3732` | Bordes decorativos | No usar para texto |
| `--color-text` | `#edf2ef` | Texto principal | 16.68:1 sobre bg |
| `--color-text-muted` | `#a5b3ad` | Texto secundario | 8.68:1 sobre bg; 8.04:1 sobre surface |
| `--color-accent` | `#58d6bd` | Enlaces, foco | 10.59:1 sobre bg |
| `--color-accent-contrast` | `#062019` | Texto sobre accent | 9.58:1 sobre accent |
| `--color-accent-soft` | `#12332c` | Fondo de badges/estados | texto `--color-text` sobre él: 12.08:1 |
| `--color-warn` | `#f0c274` | Estado "en desarrollo" (texto) | 11.40:1 sobre bg; 8.18:1 sobre warn-soft |
| `--color-warn-soft` | `#3a2c12` | Fondo de estado "en desarrollo" | — |
| `--color-border-strong` | `#7b8d86` | Bordes de controles (inputs, botones secundarios) | 5.39:1 sobre bg; 4.99:1 sobre surface |

Notas de verificación:
- Contrastes calculados con luminancia relativa WCAG. `--color-border` (`#d8ded9` / `#2a3732`) es **solo** decorativo; los bordes que identifican controles enfocables usan `--color-border-strong` (≥ 3:1). El color de foco `--color-accent` sobre bg da 5.97:1 (claro) y 10.59:1 (oscuro), suficiente para indicadores no textuales (≥ 3:1).
- Todos los pares de estado (`warn`, `warn-soft`, `accent-soft`) fueron verificados con el método de luminancia; si al implementar se ajusta un color, recalcular el par texto/fondo.
- Los estados nunca se comunican solo con color: el `Badge` incluye texto ("Experiencia práctica", "En aprendizaje", "En desarrollo").
- Enfoque (`outline`) usa `--color-accent` con `outline-offset: 2px`, grosor 2–3 px.

### 3.3 Tipografía

- `--font-sans`: `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- `--font-mono`: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`.
- Sin fuentes externas (rendimiento y privacidad).
- Escala (mobile → escritorio con `clamp()`):
  - `--text-xs`: 0.75rem (etiquetas, badges)
  - `--text-sm`: 0.875rem (metadatos, nav)
  - `--text-base`: 1rem (cuerpo), interlineado 1.65
  - `--text-lg`: 1.125rem (entradillas)
  - `--text-xl`: 1.25rem (títulos de tarjeta)
  - `--text-2xl`: `clamp(1.5rem, 1.2rem + 1.2vw, 2rem)` (títulos de sección)
  - `--text-3xl`: `clamp(2.1rem, 1.5rem + 3vw, 3.25rem)` (nombre en Hero)
- Pesos: 400 cuerpo, 600 títulos y énfasis, 700 nombre. `letter-spacing` ligeramente negativo solo en tamaños grandes.
- Longitud de línea: 60–75 caracteres (`max-width: 65ch` en párrafos).

### 3.4 Espaciado, radios y sombras

- Escala de espacio (base 4 px): `--space-1: .25rem`, `--space-2: .5rem`, `--space-3: .75rem`, `--space-4: 1rem`, `--space-5: 1.5rem`, `--space-6: 2rem`, `--space-7: 3rem`, `--space-8: 4rem`, `--space-9: 6rem`.
- Separación vertical entre secciones: `clamp(3.5rem, 8vw, 6rem)`.
- Ancho de contenedor: `--container: 72rem` con padding lateral `clamp(1rem, 4vw, 2rem)`.
- Radios: `--radius-sm: 6px` (badges, chips), `--radius-md: 10px` (botones, tarjetas), `--radius-full: 999px` (píldoras).
- Sombras (sutiles, solo tarjetas elevadas/hover): `--shadow-sm: 0 1px 2px rgb(0 0 0 / .06)`; en oscuro, `0 1px 2px rgb(0 0 0 / .4)`. No usar sombras para jerarquía principal; preferir bordes.

### 3.5 Movimiento

- `--duration-fast: 150ms`, `--duration-base: 200ms`, `--ease: cubic-bezier(.2, .6, .2, 1)`.
- Solo se animan `background-color`, `border-color`, `color`, `opacity`, `transform` en hover/foco y apertura del menú. Nada en scroll.
- `@media (prefers-reduced-motion: reduce)`: duración 0 y sin transformaciones.

## 4. Layout y secciones

Orden de la página y jerarquía de encabezados:

| Sección | `id` | Encabezado | Componente |
| --- | --- | --- | --- |
| Navegación | — | — | `Header` + `Nav` |
| Inicio | `inicio` | `h1` (nombre) | `Hero` |
| Sobre mí | `sobre-mi` | `h2` | `About` |
| Proyectos | `proyectos` | `h2` | `Projects` → `ProjectCard` (`h3`) |
| Habilidades técnicas | `habilidades` | `h2` | `Skills` → grupo (`h3`) + chips/badges |
| Habilidades blandas | `habilidades-blandas` | `h2` | `SoftSkills` |
| Formación | `formacion` | `h2` | `Education` (académica, certificaciones, complementaria, idiomas o sección propia de idiomas) |
| Idiomas | `idiomas` | `h2` | `Languages` |
| Contacto | `contacto` | `h2` | `Contact` + `Footer` |

Solo un `h1` en toda la página. Ningún salto de nivel (`h2` → `h4`).

### Hero (Inicio)
- Nombre (h1), rol y orientación como subtítulo; una línea de stack principal; ubicación y disponibilidad como metadatos textuales.
- CTA primario: "Descargar CV (PDF)". CTA secundario: "Contacto". Enlaces de GitHub y LinkedIn (solo si confirmados).
- Sin foto obligatoria; si se añade, a la derecha en escritorio y arriba en móvil, con `alt` descriptivo.

### Tarjeta de proyecto
- Título (`h3`), estado (`Badge` con texto), resumen, bloques: Problema, Solución, Funcionalidades (lista), Tecnologías (chips), Decisiones técnicas (lista si existe).
- Enlaces al final: "Ver repositorio" y "Ver demo" solo si existen; con `rel="noopener noreferrer"` e icono externo accesible.
- En escritorio: 2 columnas máximo; en móvil una columna.

### Habilidades
- Agrupadas por categoría (`h3`). Cada ítem: nombre de tecnología + `Badge` de estado con texto. El estado no puede depender solo del color.
- Las categorías sin tecnologías confirmadas se omiten.

### Navegación
- Header sticky con fondo `--color-surface` (o translúcido con `backdrop-filter` solo si el contraste se mantiene; se prefiere sólido).
- Enlaces con estado activo mediante `aria-current="true"` (IntersectionObserver como mejora progresiva).
- Menú móvil: botón ☰ con etiqueta accesible ("Abrir menú"), panel desplegable; se cierra con `Escape`, clic fuera y al elegir sección.

## 5. Componentes reutilizables

| Componente | Props mínimas | Notas |
| --- | --- | --- |
| `Section` | `id`, `title`, `children`, `as` | Contenedor semántico con `aria-labelledby` |
| `Button` | `href` o `type`, `variant` (`primary`/`secondary`/`ghost`), `children`, `download?`, `external?` | Usa `<a>` si tiene `href`, `<button>` si no |
| `Badge` | `children`, `tone` (`neutral`/`accent`/`warn`) | Texto obligatorio |
| `Card` | `children`, `as` | Superficie con borde y padding |
| `Chip` | `children` | Tecnologías; sin estado |
| `ThemeToggle` | — | Grupo accesible Claro/Oscuro/Sistema |
| `Icon` | `name`, `size`, `title?` | SVG inline; decorativo si no hay `title` (`aria-hidden`) |
| `ExternalLink` | `href`, `children`, `showExternalIcon?` | Añade `target="_blank"` y `rel` seguro |
| `ProjectCard` | un objeto proyecto | Ver §4 |

## 6. Accesibilidad

- Contraste de texto ≥ 4,5:1; texto grande ≥ 3:1 (tokens verificados).
- Foco visible en todos los interactivos; nunca `outline: none` sin reemplazo.
- Un `<main id="contenido">`; enlace "Saltar al contenido" como primer elemento enfocable.
- Enlaces con texto descriptivo (evitar "ver más" repetido; usar "Ver repositorio de Agenda App").
- Imágenes con `alt`; iconos decorativos `aria-hidden="true"`.
- `prefers-reduced-motion` respetado.
- Áreas táctiles ≥ 44×44 px en móvil (botones y enlaces de navegación).
- El contenido y la navegación funcionan con teclado; el orden de tabulación sigue el orden visual.

## 7. Responsive (mobile-first)

| Breakpoint | Ancho | Cambios principales |
| --- | --- | --- |
| Base | < 48rem | Una columna; menú móvil; Hero apilado; tarjetas a ancho completo |
| `sm`/tablet | ≥ 48rem | Hero en fila (texto + aside opcional); grid de 2 columnas en proyectos/habilidades |
| `lg`/escritorio | ≥ 64rem | Contenedor centrado 72rem; 2 columnas en habilidades; header con nav completa |

Sin scroll horizontal en ningún ancho (verificar a 320 px).

## 8. Tono visual y microcopy

- Verbos en primera persona solo en "Sobre mí"; el resto, impersonal y directo.
- Estados visibles y honestos: "En desarrollo", "En aprendizaje", "Experiencia práctica" (según confirmación).
- Sin superlativos ("apasionado", "experto") ni promesas de resultados.
- Idioma del sitio: español (variante rioplatense neutra, sin localismos fuertes).
