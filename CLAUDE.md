# Règles de travail sur ce projet (pour l'IA)

Site statique Astro de l'Agence Confluence. Il sert de modèle aux sites clients : garder la structure propre est plus important que d'aller vite.

## Avant de modifier
- Lire `README.md` (section « Où modifier quoi ») pour trouver le bon fichier. Ne pas créer un nouveau fichier quand l'endroit existe déjà.
- Un contenu répété (client, service, avis, coordonnées) va dans `src/content/`, `src/data/` ou `src/config/site.ts`, jamais copié en dur dans plusieurs pages.
- Un bloc présent sur plusieurs pages devient un composant dans `src/components/`.

## Règles
1. **Une seule source par chose.** CSS dans `src/styles/site.css`, JS dans `src/scripts/site.js`. Ne jamais modifier `public/assets/css/`, `public/assets/js/`, `src/generated/` ni `dist/` : ils sont générés.
2. **Liens en absolu dans le code** (`/a-propos/`, `/assets/img/x.webp`). La conversion en liens relatifs est automatique (`src/lib/relative-urls.mjs`).
3. **Scripts et styles inline** : toujours `is:inline`, sinon Astro les transforme.
4. **Nouvelle page** : utiliser `BaseLayout` (titre ≤ 60 caractères, description ≤ 155, `path`, JSON-LD avec `ORGANIZATION` et `breadcrumbLd`) et un seul `<h1>`. L'ajouter dans `src/pages/sitemap.xml.ts` si c'est une page fixe.
5. **Images** : WebP, avec `width`/`height`, `alt` descriptif (ou `alt=""` si décorative), `loading="lazy"` hors du premier écran.
6. **Accessibilité** : ne pas retirer les `aria-*`, le lien d'évitement ni la gestion de « réduire les animations ».
7. **Pas de nouvelle dépendance** sans le dire et sans raison claire. Versions figées (`npm i -E`).
8. **Données personnelles** : aucun outil de suivi, cookie ou service tiers sans mettre à jour la politique de confidentialité.

## Après chaque modification
1. `npm run check` doit passer (build + HTML valide + aucun lien cassé).
2. Mettre à jour `README.md` si l'organisation, une commande ou un emplacement a changé.
3. Un commit Git par modification cohérente, message en français qui dit *ce qui change pour le visiteur* (ex. « Ajoute la réalisation Les Voiles de Pornic »).
