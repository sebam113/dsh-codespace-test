# Contenido — Fuente de verdad del portafolio

Todo texto y dato que se publique en el sitio y en el CV debe estar en este documento (o en `src/content/` una vez implementado). Lo que no está confirmado se marca `[PENDIENTE]` y **no se publica**.

Convenciones:
- **[CONFIRMADO POR EL USUARIO]** — dato aportado por el usuario.
- **[PROPUESTA]** — redacción sugerida; requiere aprobación antes de usarse.
- **[PENDIENTE]** — falta el dato; no se renderiza en producción.

## 1. Perfil

| Campo | Valor | Estado |
| --- | --- | --- |
| Nombre | Sebastián Morales | CONFIRMADO |
| Rol | Desarrollador Web Junior | CONFIRMADO |
| Orientación | Full Stack, backend y bases de datos SQL | CONFIRMADO |
| Stack principal | HTML, CSS, JavaScript, React, Python, FastAPI, SQL, PostgreSQL, Neon | CONFIRMADO (stack real; orden y énfasis del sitio se deciden al renderizar) |
| Stack en aprendizaje | Node.js, Express | CONFIRMADO (Express aún no usado; se usará en un e-commerce) |
| Ubicación | Córdoba, Argentina | CONFIRMADO |
| Disponibilidad laboral | Entry level (Junior / Trainee / Pasantía) en desarrollo de aplicaciones; también freelance web | CONFIRMADO |
| Modalidad (remoto/híbrido/presencial) | `[PENDIENTE]` | No afirmar |
| Nivel de inglés para el rol | `[PENDIENTE]` | No publicar nivel no confirmado |

### Texto propuesto para Hero [PROPUESTA — requiere aprobación del usuario]

- Nombre: **Sebastián Morales**
- Título: **Desarrollador Web Junior**
- Subtítulo/orientación: "Orientado a desarrollo Full Stack, backend y bases de datos SQL."
- Línea de stack: "HTML · CSS · JavaScript · React · Python · FastAPI · SQL · PostgreSQL · Neon"
- Disponibilidad: "Disponible para posiciones Junior / Trainee / Pasantía y proyectos freelance" (según confirmación del usuario, no afirmar modalidad).
- Botones: **Descargar CV (PDF)** (primario) · **Contacto** · GitHub (`https://github.com/sebam113`) · [LinkedIn omitido: el usuario no tiene].
- Comentario para contacto: email y WhatsApp son `[PENDIENTE]`; el usuario los agrega manualmente. Dejar `// [REEMPLAZAR: email]` y `// [REEMPLAZAR: whatsapp]` donde corresponda.

### Texto propuesto para Sobre mí [PROPUESTA]

> Desarrollador web junior con orientación full stack, backend y bases de datos SQL. Egresado de la Tecnicatura en Programación de Teclab (2023–2026) y certificado por freeCodeCamp. Desarrollé y desplegué Agenda App, mi primer proyecto full stack en producción, con FastAPI, PostgreSQL (Neon) y React. Antes trabajé 3 años como conductor de Uber, con 98% de clientes satisfechos. Busco mi primera oportunidad entry level y también proyectos freelance; mi rumbo es backend y ciberseguridad.

Notas:
- No afirmar "estudiante de X" ni "graduado" hasta confirmar el estado de la Tecnicatura (ver §6).
- No mencionar años de experiencia en tecnología como logro; los 3 años de Uber son experiencia práctica separada (conducir, no programar).
- Si el usuario describe experiencia práctica adicional (freelance, colaboración, prácticas), agregarla aquí con hechos concretos.

## 2. Experiencia

### 2.1 Uber — Conductor [CONFIRMADO]

| Campo | Valor | Estado |
| --- | --- | --- |
| Rol | Conductor | CONFIRMADO |
| Duración | 3 años (sin fechas exactas confirmadas → no inventarlas) | CONFIRMADO la duración, PENDIENTE las fechas |
| Evidencia clave | 98% de clientes satisfechos | CONFIRMADO |

Redacción propuesta:
> Conductor de Uber durante 3 años, con 98% de clientes satisfechos. Única evidencia real de habilidades blandas (orientación al cliente, resolución de problemas, puntualidad). No se afirma experiencia técnica en este rol.

## 3. Proyectos

Regla: un proyecto solo se publica con la información que el usuario pueda respaldar. Los campos que figuran como `[PENDIENTE]` se omiten o se muestran como estado, nunca como afirmación.

### 3.1 Agenda App [CONFIRMADO — destacar]

| Campo | Contenido | Estado |
| --- | --- | --- |
| Nombre | Agenda App | CONFIRMADO |
| Stack | FastAPI (Render), PostgreSQL (Neon), React + Vite (Vercel) | CONFIRMADO |
| Estado | Desplegado en producción al 17/12/2026 | CONFIRMADO |
| Repositorio | `https://github.com/sebam113/agenda-app` | CONFIRMADO |
| Demo | URL pendiente (el usuario la tiene) | PENDIENTE → **no renderizar enlace de demo**, sí el repositorio |
| Problema | `[PENDIENTE — redactar con hechos confirmados]` | PENDIENTE |
| Solución implementada | CRUD de agenda, login, aviso por demora de Render al despertar | CONFIRMADO |
| Autenticación | bcrypt + JWT, funcionando en producción al 17/12/2026 | CONFIRMADO |
| Migraciones | Alembic | CONFIRMADO |
| Pendientes (próximos pasos) | Límite de contraseñas >72 bytes, revisión de seguridad, Google OAuth, cierre de sesión | CONFIRMADO como próximos pasos, no como hechos |

Redacción segura para el sitio (agenda-app.summary):
> Primer proyecto full stack desplegado: agenda con autenticación, CRUD y búsqueda. API FastAPI en Render, PostgreSQL en Neon y frontend React/Vite en Vercel. Auth con bcrypt + JWT y migraciones con Alembic. Incluye aviso por la demora de Render al despertar. Próximos pasos: límite de contraseñas >72 bytes, revisión de seguridad, Google OAuth y cierre de sesión.

### 3.2 Facturador ARCA [CONFIRMADO — solo maqueta]

| Campo | Contenido | Estado |
| --- | --- | --- |
| Nombre | Facturador ARCA | CONFIRMADO |
| Estado | Maqueta de diseño (mock en v0), en pausa, sin código real | CONFIRMADO |
| Descripción | Explora una app de facturación para comerciantes que no saben usar ARCA, en lenguaje simple: factura y nota de crédito ("anular factura"), delegación del web service de ARCA sin clave fiscal, historial con buscador por nombre y calendario, envío por mail/WhatsApp y descarga | CONFIRMADO como maqueta |
| Repositorio / Demo | No existen | No publicar |
| Afirmación prohibida | Que emite comprobantes fiscales reales o que es un producto funcional | — |

Redacción segura para el sitio (facturador-arca.summary):
> Maqueta de diseño (mock en v0), en pausa. Explora una app de facturación para comerciantes que no saben usar ARCA: factura y nota de crédito en lenguaje simple, delegación del web service sin clave fiscal, historial con buscador y calendario, envío por mail/WhatsApp y descarga. No es un producto funcional ni emite comprobantes fiscales.

### 3.3 Ruloweb [OMITIR]

Ruloweb es un mock de relleno sin datos → **no se publica** en el sitio público.

## 4. Habilidades técnicas

Clasificación confirmada por el usuario. Cada tecnología muestra su estado de forma textual visible.

| Categoría | Tecnología | Estado | Evidencia |
| --- | --- | --- | --- |
| Frontend | HTML | Experiencia práctica | Formación y proyectos |
| Frontend | CSS | Experiencia práctica | Formación y proyectos |
| Frontend | JavaScript | Experiencia práctica (foco actual: profundizar) | Formación y proyectos |
| Frontend | React | Experiencia práctica | Agenda App (frontend), este portafolio |
| Backend | Python | Experiencia práctica | Agenda App |
| Backend | FastAPI | Experiencia práctica | Agenda App (CRUD, búsqueda, auth) |
| Backend | Node.js | En aprendizaje | En aprendizaje; no usado aún en proyectos |
| Backend | Express | En aprendizaje | Express aún no usado; se usará en un e-commerce |
| Bases de datos | SQL | Experiencia práctica | Agenda App, Facturador ARCA |
| Bases de datos | PostgreSQL | Experiencia práctica | Agenda App |
| Bases de datos | Neon | Experiencia práctica | Agenda App (base de datos en la nube) |
| Control de versiones | Git | Experiencia práctica | Repositorios en GitHub |
| Control de versiones | GitHub | Experiencia práctica | Perfil `sebam113`, repositorios públicos |
| APIs | FastAPI / APIs REST | Experiencia práctica | Agenda App |
| Despliegue | Vercel | Experiencia práctica | Frontend Agenda App, este portafolio |
| Despliegue | Render | Experiencia práctica | API de Agenda App |
| Herramientas | Alembic | Experiencia práctica | Migraciones de Agenda App |
| Seguridad | bcrypt + JWT | Experiencia práctica | Autenticación de Agenda App |
| Objetivo (no publicar como habilidad) | TypeScript | Objetivo a largo plazo, en aprendizaje | — |
| No incluir | Ciberseguridad | No es habilidad; solo rumbo de formación (UPC, ingreso 2027) | — |
| No incluir | React Native, PWA, IA | No confirmados | — |

Reglas:
- No mostrar una tecnología como "dominada" o "avanzada" sin confirmación.
- Si una categoría queda vacía tras confirmar, se omite.
- Ciberseguridad no se incluye como habilidad; sí aparece en Formación (UPC 2027).

## 5. Habilidades blandas (máx. 3, con evidencia)

| Competencia | Evidencia |
| --- | --- |
| Orientación al cliente | 3 años como conductor de Uber, 98% de clientes satisfechos. |
| Aprendizaje autónomo | Stack autodidacta (FastAPI, PostgreSQL/Neon, despliegue en Render y Vercel) y primer proyecto full stack desplegado. |
| Resolución de problemas | Implementación de auth con bcrypt + JWT, migraciones con Alembic y despliegue de frontend y backend en producción. |

No agregar competencias sin evidencia. No publicar afirmaciones vacías ("soy proactivo", "trabajo en equipo" sin hecho concreto).

## 6. Formación académica

| Ítem | Detalle | Estado |
| --- | --- | --- |
| Tecnicatura en Programación — Teclab | Ingreso 2023, egreso 2026 | CONFIRMADO |
| Tecnicatura en Ciberseguridad — UPC (Córdoba) | Ingreso 2027 (formación futura) | CONFIRMADO como futuro |
| freeCodeCamp — Responsive Web Design | 24/10/2026 | CONFIRMADO |
| freeCodeCamp — JavaScript | 19/11/2026 | CONFIRMADO |
| freeCodeCamp — Front-End Development Libraries | 11/12/2026 | CONFIRMADO |

No escribir "en curso" ni fechas hasta confirmar. La Tecnicatura en Ciberseguridad se muestra como formación futura (ingreso 2027), no como habilidad.

## 7. Idiomas

| Idioma | Nivel | Estado |
| --- | --- | --- |
| Español | Nativo | CONFIRMADO |
| Inglés | Conversacional (nivel formal/certificado pendiente) | CONFIRMADO como conversacional; no inventar nivel MCER |
| Portugués | Omitir (no confirmado) | OMITIDO |

No usar barras ni porcentajes. Si no se confirma nivel, mostrar solo el nombre del idioma.

## 8. Contacto y enlaces

| Canal | Valor | Estado |
| --- | --- | --- |
| Email | `[PENDIENTE — email profesional]` | PENDIENTE; el usuario lo agrega manualmente. Comentario `// [REEMPLAZAR: email]`. |
| WhatsApp | `[PENDIENTE]` | PENDIENTE; el usuario lo agrega manualmente. Comentario `// [REEMPLAZAR: whatsapp]`. |
| GitHub | `https://github.com/sebam113` | CONFIRMADO |
| LinkedIn | Omitir (el usuario no tiene) | OMITIDO en todo el sitio y el CV |
| Dominio del sitio | `https://portafolio-ecru-three.vercel.app/` | CONFIRMADO como canonical/OG/sitemap hasta dominio definitivo |
| Ubicación mostrada | Córdoba, Argentina | CONFIRMADO |

Regla: un canal se muestra solo si tiene URL verificable. No usar iconos sin `aria-label`, ni enlaces "a redes" que apunten a `#`.

## 9. CV (PDF)

| Campo | Estado |
| --- | --- |
| Existencia del PDF | Se genera en Etapa 4 con pdfkit |
| Ruta prevista | `public/cv/sebastian-morales-cv.pdf` |
| Contenido | Refleja exactamente las secciones confirmadas de este documento |
| Título del documento | "Sebastián Morales — Desarrollador Web Junior — CV" |
| Datos de contacto en el CV | `[PENDIENTE — email/WhatsApp vacíos; comentarios para completar manualmente]` |
| Fechas | Solo las confirmadas |

Estructura del CV (una columna, títulos convencionales):
1. Nombre, rol, ubicación (Córdoba, Argentina), email/teléfono/LinkedIn/GitHub (solo confirmados; email y WhatsApp con comentarios para completar).
2. **Perfil profesional** — 2–3 líneas (mismo texto aprobado de "Sobre mí").
3. **Habilidades técnicas** — lista por categoría con la tecnología y su estado real.
4. **Proyectos** — por proyecto: nombre, estado, stack, problema/solución, funcionalidades y enlaces verificables (solo Agenda App con repositorio; Facturador ARCA como maqueta; Ruloweb omitido).
5. **Formación académica** — institución, programa, estado y fechas (solo las confirmadas).
6. **Certificaciones** — freeCodeCamp (tres certificaciones con fechas).
7. **Idiomas** — solo los confirmados con su nivel real (Español nativo, Inglés conversacional).

No incluir: foto, tablas, iconos decorativos, columnas paralelas, barras de nivel ni referencias. Sin LinkedIn. Ciberseguridad no como habilidad; sí en formación (UPC 2027). Incluir experiencia Uber (3 años, 98% satisfacción).

## 10. Lista consolidada de pendientes

1. `[PENDIENTE]` Email profesional (usuario lo agrega manualmente; comentario `// [REEMPLAZAR: email]`).
2. `[PENDIENTE]` WhatsApp (decisión de publicar + número; comentario `// [REEMPLAZAR: whatsapp]`).
3. `[PENDIENTE]` Modalidad (remoto/híbrido/presencial) — no afirmar hasta confirmar.
4. `[PENDIENTE]` Problema de Agenda App en palabras propias del usuario (redactar solo con hechos confirmados).
5. `[PENDIENTE]` Demo URL de Agenda App (no renderizar enlace; sí el repositorio).
6. `[PENDIENTE]` Dominio definitivo (hasta entonces, canonical/OG/sitemap usan la URL de Vercel).

## 11. Qué NO se afirmará en ningún documento ni en el sitio

- Que el sitio garantiza superar todos los ATS.
- Que Facturador ARCA emite comprobantes fiscales reales o está operativo.
- Métricas de uso, usuarios, rendimiento o resultados de proyectos (salvo el 98% de satisfacción de Uber, que es del rol de conductor, no técnico).
- Niveles de idioma, años de experiencia en programación o dominio de tecnologías no confirmados.
- Funcionalidades, tecnologías o enlaces de Ruloweb (se omite del sitio).
- LinkedIn (el usuario no tiene perfil).
- Ciberseguridad como habilidad (solo como formación futura en UPC, ingreso 2027).
- Express como experiencia práctica (está en aprendizaje; aún no usado).
