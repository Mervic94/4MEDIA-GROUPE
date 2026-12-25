// Télécharge les images WebP manquantes avant le build (bootstrap CI).
// Une fois committées dans le dépôt (premier passage CI réussi),
// le script les détecte par sha256 et ne télécharge plus rien.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dir = join(root, 'src', 'assets', 'images');
mkdirSync(dir, { recursive: true });

const IMAGES = [
  { file: 'hero.webp',      url: 'https://tmpfiles.org/dl/1798191165.b133893e15df1444/wgAIPkkAPv8q/hero.webp',      sha256: '078b996e39c445ef5888c1e2fe4428593a1f73ef70c9d5b616cbe9078e06f932' },
  { file: 'cinema.webp',    url: 'https://tmpfiles.org/dl/1798191167.e056d971b1f792ca/wJA5PxkAqgZa/cinema.webp',    sha256: '2f4424c85152300c2a34f378d6ad34728f7bf0f5c6d8800cd730929f2bacdced' },
  { file: 'brand.webp',     url: 'https://tmpfiles.org/dl/1798191169.b2d5363d74aa9a3b/wrASPokpqSLY/brand.webp',     sha256: '6885dddae0aebbe2e6fc498515792b7afb9342e5f8f292d050b31199354ae78c' },
  { file: 'broadcast.webp', url: 'https://tmpfiles.org/dl/1798191171.fcbec28f9ab38172/woAoPwkeqR01/broadcast.webp', sha256: '81edc5cbefc08c637c982cbaf06873d664fc51cfe92bc73c63d0c0861d7a5265' },
];

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

for (const { file, url, sha256 } of IMAGES) {
  const dest = join(dir, file);
  if (existsSync(dest) && sha(readFileSync(dest)) === sha256) {
    console.log(`[fetch-images] ${file} déjà présent, ignoré.`);
    continue;
  }
  let ok = false;
  let lastErr = '';
  for (let i = 1; i <= 3 && !ok; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1000) throw new Error(`fichier trop petit (${buf.length} o)`);
      if (sha(buf) !== sha256) throw new Error('sha256 different');
      writeFileSync(dest, buf);
      console.log(`[fetch-images] ${file} téléchargé (${buf.length} o).`);
      ok = true;
    } catch (e) {
      lastErr = e.message;
      console.warn(`[fetch-images] tentative ${i} échouée : ${e.message}`);
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  if (!ok) {
    console.error(`[fetch-images] ÉCHEC pour ${file} : ${lastErr}`);
    process.exit(1);
  }
}
console.log('[fetch-images] OK');
