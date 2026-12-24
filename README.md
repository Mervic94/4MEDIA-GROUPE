# 4MEDIA GROUPE — Site web

> **L'INFORMATION D'ICI, VUE POUR LE MONDE.**

Site vitrine du groupe média 4MEDIA GROUPE (Bénin) : **4TV**, **4RADIOFM** et **4Presse**, nés à Cotonou et tournés vers l'Afrique et le monde.

## Contenu reproduit

- Barre supérieure : devise « Du Bénin vers l'Afrique, vers le monde », sélecteur FR/EN, connexion
- En-tête : logo, compteur de spectateurs en direct, badge DIRECT
- Bandeau **FLASH INFO** défilant avec horloge en direct (heure de Cotonou) et température
- Héros : présentation du groupe, 3 appels à l'action (Regarder 4TV / Écouter 4RADIOFM / Lire 4Presse)
- Statistiques : 3 médias réunis · 24h/24 · 12 rubriques d'actualité · 2 langues d'édition
- Section **À LA UNE** : article principal (Port de Cotonou) + 3 articles (Entrepreneuriat, Culture, Sport)
- Pied de page : médias, rubriques, groupe

## Structure

```
4MEDIA-GROUPE/
├── index.html      # Page unique
├── css/style.css   # Styles (noir / rouge / blanc, responsive)
├── js/main.js      # Horloge en direct + menu mobile
└── README.md
```

Aucune dépendance : HTML, CSS et JavaScript vanilla. Polices chargées via Google Fonts (Archivo Black, Inter) avec repli système.

## Mise en ligne avec GitHub Pages

1. Ouvre le dépôt sur GitHub → **Settings** → **General** → en bas, **Danger Zone** → **Change visibility** → **Public** (GitHub Pages exige un dépôt public)
2. **Settings** → **Pages** → « Build and deployment » → **Source** : **Deploy from a branch**
3. **Branch** : `main`, dossier **/ (root)** → **Save**
4. Le site est en ligne après 1 à 2 minutes sur :
   `https://mervic94.github.io/4MEDIA-GROUPE/`
