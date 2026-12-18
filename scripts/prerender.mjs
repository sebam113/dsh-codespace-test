import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const SSR_DIR = path.resolve('dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');
const INDEX_HTML = path.join(DIST, 'index.html');
const MARKER = '<!--app-html-->';

async function main() {
  // 1. Comprobar que el cliente ya se construyó (vite build se ejecuta antes en npm run build).
  if (!fs.existsSync(INDEX_HTML)) {
    throw new Error(
      `No se encontró ${INDEX_HTML}. Ejecutar 'vite build' antes del prerenderizado.`
    );
  }

  // 2. Comprobar que el entry SSR compilado existe.
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error(
      `No se encontró el entry SSR compilado en ${SSR_ENTRY}. ` +
        'Ejecutar: vite build --ssr src/entry-server.jsx --outDir dist-ssr'
    );
  }

  // 3. Cargar el módulo SSR y renderizar la app a string.
  const { render } = await import(pathToFileUrl(SSR_ENTRY).href);
  const appHtml = render();

  // 4. Inyectar en el marcador de index.html.
  let index = fs.readFileSync(INDEX_HTML, 'utf-8');
  if (!index.includes(MARKER)) {
    throw new Error(
      `El marcador "${MARKER}" no está presente en ${INDEX_HTML}.`
    );
  }
  index = index.replace(MARKER, appHtml);

  // 5. Escribir el index.html final con el HTML pre-renderizado.
  fs.writeFileSync(INDEX_HTML, index, 'utf-8');

  // 6. Eliminar dist-ssr: solo se necesita durante el build, no se publica.
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log('Pre-renderizado inyectado en dist/index.html');
}

function pathToFileUrl(filePath) {
  return new URL('file://' + filePath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
