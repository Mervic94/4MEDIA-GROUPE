# 4MEDIA GROUPE — Agence (React)

Version React (Vite 6 + TypeScript + Tailwind 4 + framer-motion) de la page « Agence créative », publiée dans le sous-dossier `agence/` du site GitHub Pages :

**https://mervic94.github.io/4MEDIA-GROUPE/agence/**

## Fonctionnement

- Les sources vivent dans ce dossier (`agence-src/`). Le workflow `.github/workflows/build-agence.yml` compile (`npm run build`) à chaque push touchant `agence-src/**`, puis publie le résultat dans `agence/` sur `main`. Le site GitHub Pages (branche `main`) sert ensuite `https://mervic94.github.io/4MEDIA-GROUPE/agence/`.
- `vite.config.ts` fixe `base: '/4MEDIA-GROUPE/agence/'` et inline tous les assets (`assetsInlineLimit` élevé) : le build final se réduit à `index.html` + 1 JS + 1 CSS.
- Images : 4 visuels WebP importés par `src/data/agencyData.ts`. `fetch-images.mjs` les télécharge avant le build s'ils sont absents (URLs de bootstrap temporaires, contrôle sha256). Dès le premier passage CI réussi, les `.webp` sont commités dans le dépôt et le téléchargement n'a plus lieu.

## Build local

```bash
cd agence-src
node fetch-images.mjs   # seulement si src/assets/images/*.webp est absent
npm install
npm run build           # sortie : dist/
```
