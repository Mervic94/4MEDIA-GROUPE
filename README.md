# 4MEDIA GROUPE — Site web

> **L'INFORMATION D'ICI, VUE POUR LE MONDE.**

Site du groupe média 4MEDIA GROUPE (Bénin) : **4TV**, **4RADIOFM** et **4Presse**, nés à Cotonou et tournés vers l'Afrique et le monde.

## Les pages

| Page | Contenu |
|---|---|
| `index.html` | Accueil : héros, cartes des trois chaînes, à la une |
| `tv.html` | **4TV** : lecteur direct 16/9, grille des programmes du jour (heure de Cotonou), émissions phares, replays |
| `radio.html` | **4RADIOFM** : lecteur audio direct (play/pause, volume, égaliseur), grille des émissions, podcasts, formulaire « Participer à l'antenne » |
| `presse.html` | **4Presse** : 9 articles, filtres par rubrique, recherche, lecteur d'articles en modale, newsletter |

## Fonctionnalités

- Horloge et grille des programmes en direct (fuseau `Africa/Porto-Novo`) : chaque programme affiche **EN DIRECT / PROCHAIN / TERMINÉ** automatiquement
- Compteurs d'audience animés (spectateurs, auditeurs)
- Filtres par rubrique + recherche instantanée sur 4Presse (les liens `presse.html?cat=eco` pré-sélectionnent la rubrique)
- Lecteur d'articles complet en modale (fermeture par Échap ou clic hors cadre)
- Menu mobile, bandeau FLASH INFO défilant, toasts de notification
- Aucune dépendance : HTML, CSS et JavaScript vanilla. Polices : Archivo Black + Inter (Google Fonts)

## Brancher les vrais flux (une ligne à modifier)

Dans `js/main.js` :

- **TV** : chercher `var TV_STREAM_URL = '';` et coller l'URL du flux vidéo (HLS/DASH/MP4)
- **Radio** : chercher `var RADIO_STREAM_URL = '';` et coller l'URL du flux audio (MP3/AAC/Icecast)

Tant que ces variables sont vides, les lecteurs fonctionnent en mode démo (message explicatif affiché au clic).

## Structure

```
4media-groupe/
├── index.html      # Accueil
├── tv.html         # Chaîne 4TV
├── radio.html      # Chaîne 4RADIOFM
├── presse.html     # Journal numérique 4Presse
├── css/style.css   # Styles (noir / rouge / blanc, responsive)
├── js/main.js      # Horloges, lecteurs, grilles, filtres, modale, formulaires
└── README.md
```

## Mise en ligne avec GitHub Pages

1. Ouvre le dépôt sur GitHub → **Settings** → **Pages**
2. Dans « Build and deployment » → **Source** : choisis **Deploy from a branch**
3. **Branch** : `main`, dossier **/ (root)** → **Save**
4. Le site est en ligne après 1 à 2 minutes sur :
   `https://mervic94.github.io/4MEDIA-GROUPE/`
