import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public');
const OUT_FILE = path.join(OUT_DIR, 'og-image.png');

const width = 1200;
const height = 630;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#f7f7f4"/>
  <rect x="0" y="0" width="${width}" height="${height * 0.28}" fill="#0f6b5c"/>
  <text x="${width / 2}" y="${height * 0.14}" font-family="sans-serif" font-size="56" font-weight="bold" fill="#ffffff" text-anchor="middle">Sebastián Morales</text>
  <text x="${width / 2}" y="${height * 0.20}" font-family="sans-serif" font-size="28" fill="#dff1ec" text-anchor="middle">Desarrollador Web Junior</text>
  <rect x="${width * 0.08}" y="${height * 0.55}" width="${width * 0.84}" height="${height * 0.30}" fill="#ffffff" stroke="#d8ded9" stroke-width="2" rx="12"/>
  <text x="${width * 0.12}" y="${height * 0.64}" font-family="sans-serif" font-size="30" fill="#141917">Full Stack · Backend · Bases de datos SQL</text>
  <text x="${width * 0.12}" y="${height * 0.72}" font-family="sans-serif" font-size="24" fill="#52605a">Córdoba, Argentina · Junior / Trainee / Pasantía</text>
  <text x="${width * 0.12}" y="${height * 0.82}" font-family="sans-serif" font-size="22" fill="#52605a">github.com/sebam113</text>
</svg>
`;

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  await sharp(Buffer.from(svg))
    .resize(width, height)
    .png({ compressionLevel: 9 })
    .toFile(OUT_FILE);

  const stat = fs.statSync(OUT_FILE);
  console.log(`OG image generada en ${OUT_FILE} (${Math.round(stat.size / 1024)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
