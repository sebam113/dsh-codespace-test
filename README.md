# Portafolio Profesional — Sebastián Morales

Portafolio web estático de **Sebastián Morales**, orientado a conseguir su primer empleo como desarrollador web Junior, Trainee o pasantía. Diseñado para ser leído por sistemas ATS, herramientas de selección con IA, reclutadores de RR. HH. y reclutadores técnicos.

> **Estado actual: Etapa 1 — andamiaje y datos.**
> Existe `package.json`, `vite.config.js`, `index.html`, `src/` con componentes y `src/content/` con los datos confirmados. `npm run dev`, `npm run build` y `npm run preview` funcionan. El pre-renderizado a HTML se ejecuta en `npm run build`.

## Documentación

| Documento | Responsabilidad |
| --- | --- |
| [SPEC.md](SPEC.md) | Qué se construye y por qué: requisitos funcionales, no funcionales, alcance y riesgos. |
| [AGENTS.md](AGENTS.md) | Cómo se trabaja: reglas para agentes y desarrolladores, etapas, validaciones y definición de terminado. |
| [docs/architecture.md](docs/architecture.md) | Cómo se resuelve técnicamente: stack, componentes, pre-renderizado, CV, SEO y despliegue. |
| [docs/design-system.md](docs/design-system.md) | Identidad visual: tokens, paleta con contraste, tipografía, componentes y accesibilidad. |
| [docs/content.md](docs/content.md) | Fuente de verdad del contenido: datos confirmados, textos propuestos y marcadores `[PENDIENTE]`. |
| [docs/acceptance-criteria.md](docs/acceptance-criteria.md) | Cómo se verifica cada etapa y qué debe cumplirse antes de publicar. |

## Requisitos del entorno (previstos)

Los comandos siguientes estarán disponibles **a partir de la Etapa 1**:

- Node.js 20.19+ o 22+ (el entorno actual tiene Node 24 y npm 11).
- npm (gestor único del proyecto; no mezclar con pnpm/yarn).
- Git.

## Instalación y ejecución (previstas)

```bash
npm install        # instalar dependencias (Etapa 1)
npm run dev        # servidor de desarrollo con Vite
npm run build      # build de producción + pre-renderizado a HTML
npm run preview    # servir localmente el resultado de dist/
```

Scripts adicionales planificados: `npm run cv` (regenerar el PDF del CV, Etapa 4) y `npm run check` (validación de enlaces/contenido, Etapa 5). Se documentarán en `package.json` cuando se creen.

## Estructura prevista del proyecto

```text
├── public/
│   ├── cv/sebastian-morales-cv.pdf   # CV final (Etapa 4)
│   ├── og-image.png                  # imagen Open Graph (Etapa 4)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   ├── prerender.mjs                 # inyecta HTML pre-renderizado (Etapa 4)
│   └── generate-cv.mjs               # genera el PDF desde HTML (Etapa 4)
├── src/
│   ├── entry-client.jsx              # hidratación en el navegador
│   ├── entry-server.jsx              # render a string en build
│   ├── App.jsx
│   ├── content/                      # datos y textos del sitio (fuente única)
│   ├── components/
│   │   ├── layout/                   # Header, Footer, Section
│   │   ├── ui/                       # Button, Badge, Card, ThemeToggle, Icon
│   │   └── sections/                 # Hero, About, Projects, Skills, ...
│   ├── hooks/                        # useTheme, etc.
│   ├── styles/                       # tokens.css, base.css, componentes
│   └── lib/                          # utilidades pequeñas
├── docs/
├── index.html                        # plantilla HTML con metadatos y JSON-LD
├── vite.config.js
├── package.json
├── AGENTS.md
├── SPEC.md
└── README.md
```

La estructura definitiva puede ajustarse durante la Etapa 1; los cambios se reflejan en [docs/architecture.md](docs/architecture.md).

## Despliegue (previsto)

- Plataforma: **Vercel**, plan gratuito, sitio estático.
- Build command: `npm run build` · Output directory: `dist`.
- Sin funciones serverless, sin backend, sin variables de entorno con secretos.
- Dominio definitivo: `[PENDIENTE]`. Hasta confirmarlo, los metadatos usan URLs relativas o el dominio de Vercel que se asigne, y el canonical se actualiza al definir el dominio.
- No se requiere rewrite SPA: el sitio es una sola página y se entrega pre-renderizado.

## Principios del proyecto

1. **Veracidad:** nada se inventa. Todo dato no confirmado queda como `[PENDIENTE]` y no se publica como afirmación.
2. **Empleabilidad:** cada sección responde a lo que necesita un reclutador para decidir una entrevista.
3. **Simplicidad defendible:** React + Vite + CSS propio; sin librerías pesadas, backend ni infraestructura innecesaria.
4. **Accesibilidad y ATS:** HTML semántico, contenido presente sin JavaScript, contraste verificado.

Ver [AGENTS.md](AGENTS.md) antes de contribuir.
