// Bootstrap CI : télécharge les visuels WebP depuis tmpfiles.org si absents du dépôt.
// tmpfiles.org régénère les liens signés /dl/{id}.{hash}/ à chaque consultation de la
// page viewer : on passe donc d'abord par la page viewer (https://tmpfiles.org/{id}/{file})
// pour extraire un lien frais, puis on télécharge et on vérifie le sha256.
// Une fois les .webp committés dans le dépôt (premier passage CI réussi),
// le script détecte les fichiers par sha256 et ne télécharge plus rien.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dir = join(root, 'src', 'assets', 'images');
mkdirSync(dir, { recursive: true });

const IMAGES = [
  { file: 'hero.webp',      viewer: 'https://tmpfiles.org/wgAIPkkAPv8q/hero.webp',      sha256: '078b996e39c445ef5888c1e2fe4428593a1f73ef70c9d5b616cbe9078e06f932' },
  { file: 'cinema.webp',    viewer: 'https://tmpfiles.org/wJA5PxkAqgZa/cinema.webp',    sha256: '2f4424c85152300c2a34f378d6ad34728f7bf0f5c6d8800cd730929f2bacdced' },
  { file: 'brand.webp',     viewer: 'https://tmpfiles.org/wrASPokpqSLY/brand.webp',     sha256: '6885dddae0aebbe2e6fc498515792b7afb9342e5f8f292d050b31199354ae78c' },
  { file: 'broadcast.webp', viewer: 'https://tmpfiles.org/woAoPwkeqR01/broadcast.webp', sha256: '81edc5cbefc08c637c982cbaf06873d664fc51cfe92bc73c63d0c0861d7a5265' },
];

const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const UA = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) CI-bootstrap/1.0' };

async function fetchBinary(viewerUrl) {
  const res = await fetch(viewerUrl, { headers: UA });
  if (!res.ok) throw new Error(`HTTP ${res.status} (viewer)`);
  const type = res.headers.get('content-type') || '';
  if (type.includes('text/html')) {
    const html = await res.text();
    const m = html.match(/https:\/\/tmpfiles\.org\/dl\/[^"'\s<>]+/);
    if (!m) throw new Error('lien /dl/ introuvable dans la page viewer');
    const bin = await fetch(m[0], { headers: UA });
    if (!bin.ok) throw new Error(`HTTP ${bin.status} (dl)`);
    return Buffer.from(await bin.arrayBuffer());
  }
  return Buffer.from(await res.arrayBuffer());
}

for (const { file, viewer, sha256 } of IMAGES) {
  const dest = join(dir, file);
  if (existsSync(dest) && sha(readFileSync(dest)) === sha256) {
    console.log(`[fetch-images] ${file} déjà présent, ignoré.`);
    continue;
  }
  let ok = false;
  let lastErr = '';
  for (let i = 1; i <= 5 && !ok; i++) {
    try {
      const buf = await fetchBinary(viewer);
      if (buf.length < 1000) throw new Error(`fichier trop petit (${buf.length} o)`);
      if (sha(buf) !== sha256) throw new Error('sha256 different');
      writeFileSync(dest, buf);
      console.log(`[fetch-images] ${file} téléchargé (${buf.length} o).`);
      ok = true;
    } catch (e) {
      lastErr = e.message;
      console.warn(`[fetch-images] tentative ${i} échouée : ${e.message}`);
      await new Promise((r) => setTimeout(r, 1200));
    }
  }
  if (!ok) {
    console.error(`[fetch-images] ÉCHEC pour ${file} : ${lastErr}`);
    process.exit(1);
  }
}
console.log('[fetch-images] OK');
