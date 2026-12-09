# Agence Confluence — site web

Site vitrine de l'Agence Confluence, construit avec [Astro](https://astro.build).
Astro assemble des composants et produit un site **100 % statique** (HTML, CSS, JS) :
rapide, sans base de données, sans rien à mettre à jour côté serveur.

> Ce projet sert aussi de **modèle pour les sites clients** : même structure, mêmes commandes, mêmes contrôles.

---

## Démarrer

Prérequis : [Node.js](https://nodejs.org) version 22 ou plus (une seule installation).

- **Windows, le plus simple** : double-cliquez sur `LANCER-LE-SITE.bat`.
  La première fois, il installe ce qu'il faut, puis ouvre http://localhost:4321.
- **En ligne de commande** :

  ```bash
  npm install        # une seule fois
  npm run dev        # site en local, mis à jour à chaque enregistrement
  ```

| Commande | Rôle |
|---|---|
| `npm run dev` | Site en local sur http://localhost:4321 |
| `npm run build` | Génère le site final dans `dist/` |
| `npm run check` | Génère **et contrôle** le site (HTML valide, aucun lien ou fichier cassé). À lancer avant toute mise en ligne. |
| `npm run preview` | Affiche le contenu de `dist/` comme en ligne |

Le dossier `dist/` s'ouvre aussi en double-cliquant sur `dist/index.html` (les liens sont relatifs).

---

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Téléphone, e-mail, adresse, horaires, note Google, communes servies, réseaux sociaux | `src/config/site.ts` |
| Méthode et FAQ des pages de services | `src/data/services-web.ts`, `src/data/reseaux-sociaux.ts` |
| Un article de blog | `src/content/blog/<article>.md` (ou Pages CMS, voir plus bas) |
| Une réalisation client (textes, tags, avis, couleurs) | `src/content/realisations/<client>.json` |
| Les visuels d'une réalisation | `public/assets/img/rl/` + `src/data/realisations-media.json` |
| Le texte d'une page | `src/pages/<page>.astro` (entre `<main>` et `</main>`) |
| Le menu / l'en-tête | `src/components/SiteHeader.astro` |
| Le formulaire et le bloc contact | `src/components/ContactSection.astro` |
| Le pied de page | `src/components/SiteFooter.astro` |
| Couleurs, typos, mise en page | `src/styles/site.css` (variables de la charte en tête de fichier) |
| Animations et interactions | `src/scripts/site.js` |
| Titre et description Google d'une page | attributs `title` et `description` de `<BaseLayout>` en haut de chaque page |
| En-têtes de sécurité et de cache | `public/_headers` |

Les fichiers de `public/` (images, vidéos, polices, jeu) sont copiés tels quels.

### Ajouter une réalisation client

1. Copier un fichier de `src/content/realisations/` (ex. `moodhouse.json`) et le renommer : le nom du fichier devient l'adresse (`/realisations/nom-du-fichier/`).
2. Adapter les textes, `order` (position dans la liste), les couleurs `c` / `t`.
3. Ajouter les visuels dans `public/assets/img/rl/` et les déclarer dans `src/data/realisations-media.json`.
4. `npm run check`.

La page, la carte dans la liste, le lien « réalisation suivante », le sitemap et les données Google sont générés automatiquement.
Si un champ manque ou est mal rempli, le build s'arrête avec un message qui indique lequel (`src/content.config.ts`).

---

## Arborescence

```
├── public/                 fichiers copiés tels quels (images, vidéos, polices, jeu, robots.txt, _headers)
├── src/
│   ├── config/site.ts      identité de l'agence (coordonnées, réseaux, JSON-LD)
│   ├── content/            contenus en fichiers (une réalisation = un .json)
│   ├── content.config.ts   schéma qui vérifie les contenus
│   ├── data/               données annexes (dimensions des visuels)
│   ├── layouts/            gabarit commun (<head>, en-tête, contact, pied de page)
│   ├── components/         blocs réutilisables (en-tête, contact, hero, icônes, maquettes)
│   ├── pages/              une page = un fichier ; [slug].astro = page générée par réalisation
│   ├── lib/                outils (réalisations, conversion des liens relatifs)
│   ├── styles/site.css     CSS lisible (minifié automatiquement)
│   └── scripts/site.js     JS lisible (minifié automatiquement)
├── scripts/                minification et contrôles qualité
├── CLAUDE.md               règles de travail pour l'IA sur ce projet
└── docs/                   checklist de mise en ligne
```

Ce qui est généré automatiquement (à ne jamais modifier à la main, non suivi par Git) :
`dist/`, `public/assets/css/`, `public/assets/js/`, `src/generated/`.

---

## Mettre en ligne

Recommandé : **GitHub + Netlify** (ou Cloudflare Pages).

1. Envoyer le projet sur un dépôt GitHub (privé).
2. Sur Netlify : *Add new site → Import from GitHub*. La configuration est déjà dans `netlify.toml`.
3. Chaque envoi sur GitHub reconstruit et contrôle le site. Si un contrôle échoue, **l'ancienne version reste en ligne**.
4. Retour en arrière : sur Netlify, *Deploys → choisir une version → Publish deploy*.

Avant la première mise en ligne : suivre `docs/CHECKLIST-MISE-EN-LIGNE.md`.

## Hébergement : Cloudflare Pages

1. Sur dash.cloudflare.com : *Workers & Pages → Create → Pages → Connect to Git*, choisir ce dépôt.
2. Build command : `npm run check` · Output directory : `dist` · Variable `NODE_VERSION` = `22`.
3. Le dossier `functions/` (envoi du formulaire) est pris en charge automatiquement.

## Formulaire de contact

Le formulaire envoie les demandes à `/api/contact` (`functions/api/contact.js`), qui les transmet par e-mail avec [Resend](https://resend.com).
Anti-spam : champ piège invisible + délai minimal. En cas d'échec, le visiteur voit l'e-mail et le téléphone.

À configurer une fois dans Cloudflare (*Pages → Settings → Variables and secrets*) :

| Variable | Exemple |
|---|---|
| `RESEND_API_KEY` (secret) | clé créée sur resend.com |
| `CONTACT_TO` | `contact@agence-confluence.com` |
| `CONTACT_FROM` | `Site Confluence <site@agence-confluence.com>` (domaine vérifié chez Resend, réglage DNS) |

Sur GitHub Pages (aperçu), le formulaire ne peut pas fonctionner : il affiche le message de secours.

## Mesure d'audience : Umami

Sans cookie, donc sans bandeau. Créer le site sur cloud.umami.is, puis définir la variable `PUBLIC_UMAMI_ID` (l'identifiant du site) dans Cloudflare.
Événements suivis : `formulaire-envoye`, `clic-telephone`, `clic-email`, `clic-avis-google`.

## Blog

Un article = un fichier Markdown dans `src/content/blog/` (titre, résumé, date, auteur, catégorie, image, brouillon).
**Écrire depuis le navigateur** : sur [pagescms.org](https://pagescms.org), se connecter avec GitHub, ouvrir ce dépôt : le formulaire d'article est déjà configuré (`.pages.yml`).
Enregistrer un article le publie sur le site en une à deux minutes (case « Brouillon » cochée = non publié).
Images : WebP, environ 1200 × 750 px, moins de 200 Ko.

## Bibliothèques

GSAP 3.12.5 + ScrollTrigger et Lenis 1.1.13, hébergées dans `public/assets/vendor/`.
Polices Schibsted Grotesk et Inter, auto-hébergées. Versions d'Astro et des outils figées dans `package.json` (le site ne change pas tout seul).
Mise à jour conseillée une à deux fois par an : `npm outdated`, puis `npm run check`.
