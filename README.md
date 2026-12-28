# Double portfolio

Deux portfolios one-page dans un seul projet, administrables avec Pages CMS et hébergés gratuitement sur GitHub Pages.

- `/` : portfolio professionnel (clair, sobre)
- `/art/` : portfolio artistique (expressif, sans lien de retour vers le pro)

Aucun serveur, aucune base de données, aucune page d’administration sur le site : le site est entièrement statique.

## Mise en ligne (rien à installer sur votre ordinateur)

1. Créez un compte GitHub (activez l’authentification à deux facteurs) puis un dépôt **public**.
   Nommé `votre-pseudo.github.io`, il aura l’adresse `https://votre-pseudo.github.io/`.
2. Envoyez-y tout le contenu de ce dossier, **y compris** les éléments cachés `.github/workflows/deploy.yml`, `.pages.yml` et `.gitignore`.
   Vérifiez qu’ils apparaissent bien dans le dépôt ; sinon créez-les avec *Add file > Create new file*.
3. *Settings > Pages > Source* : choisissez **GitHub Actions**.
4. L’onglet *Actions* montre la construction (1 à 2 minutes). Le site est ensuite en ligne.

## Administration

1. Allez sur <https://app.pagescms.org> et connectez-vous avec GitHub.
2. Ouvrez votre dépôt. Vous y trouvez quatre entrées : réalisations pro, textes pro, productions artistiques, textes artistiques.
3. Chaque enregistrement met le site à jour en 1 à 2 minutes.

Pour chaque réalisation : titre/légende, année, visuel, catégorie (facultatif), ordre, mise en avant, publié ou non.
- **Pro** : une réalisation mise en avant s’affiche en plus grand.
- **Artistique** : choisissez le **format** (normal, large, grand, haut) pour composer la page ; les trois premières productions mises en avant servent de visuels pour l’introduction, la section À propos et le fond de la section Contact.

## Images, GIF et vidéos

- JPG, PNG et WebP sont convertis automatiquement en versions légères (640, 1280 et 2000 px). Envoyez-les en 2000 px de large maximum.
- **Vidéos** : utilisez le champ « Boucle vidéo » (MP4 H.264 ou WebM, sans son, quelques secondes, idéalement moins de 10 Mo). Le visuel de couverture sert alors d’aperçu.
- **GIF** : acceptés comme visuel, mais non compressés, donc lourds. Préférez une boucle MP4.
- GitHub refuse les fichiers de plus de 100 Mo, et un site GitHub Pages doit rester sous 1 Go environ.

## Personnalisation

- Accès au portfolio artistique : petite image presque invisible en bas à droite du portfolio pro (remplaçable dans « Textes et contact » ou en changeant `public/art-link.svg`).
- Le portfolio artistique est exclu des moteurs de recherche (balise « noindex » et absence du sitemap) ; pour l’indexer, retirez `noindex` dans `src/layouts/Art.astro` et le filtre dans `astro.config.mjs`.
- Couleurs et polices : variables en haut de `src/styles/pro.css` et `src/styles/art.css`.
- Exemples : supprimez les fichiers `exemple-*.md` des dossiers `src/content/` et les images `pro-*.svg` et `art-*.svg` de `public/uploads/`.
- Développement local (facultatif, Node.js 20+) : `npm install` puis `npm run dev`.
