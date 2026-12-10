/**
 * Contenus du site gérés sous forme de fichiers (un fichier = une fiche).
 * Le schéma vérifie chaque fiche à la génération : un champ oublié ou mal saisi
 * fait échouer le build avec un message clair, au lieu de casser la page en ligne.
 */
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const realisations = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/realisations" }),
  schema: z.object({
    /** Position dans la liste (1 = premier). */
    order: z.number().int(),
    name: z.string(),
    /** Nom court, utilisé dans le fil d'Ariane et les maquettes. */
    short: z.string(),
    place: z.string(),
    /** Logo (dans public/assets/img/). */
    logo: z.string(),
    /** Couleur principale et teinte claire du client (maquettes, galerie). */
    c: z.string(),
    t: z.string(),
    /** Préfixe des visuels dans public/assets/img/rl/ (voir src/data/realisations-media.json). */
    media: z.string().optional(),
    /** Type de maquette affichée : "photo" (visuels réels) ou "site" (ordinateur + mobile dessinés). */
    mock: z.enum(["photo", "site"]),
    cats: z.array(z.enum(["social", "ads", "content", "web", "emailing", "print", "event"])),
    tags: z.array(z.string()).min(1),
    exp: z.array(z.string()),
    channels: z.array(z.string()),
    approach: z.string(),
    url: z.object({ label: z.string(), href: z.string().url() }).optional(),
    lead: z.string(),
    intro: z.string(),
    items: z.array(z.object({ title: z.string(), text: z.string() })),
    quotes: z.array(z.object({ text: z.string(), author: z.string(), org: z.string() })).optional(),
    entities: z.array(z.object({ name: z.string(), logo: z.string(), url: z.string().url(), text: z.string() })).optional(),
    /** Galerie de cases « à fournir » quand il n'y a pas encore de visuels. */
    gallery: z.array(z.enum(["reel", "post", "print", "ad", "report", "mail", "postcard", "story", "page", "mobile"])).optional(),
    /** true = pas de galerie du tout. */
    nogal: z.boolean().optional(),
    /** Capture du site affichée dans l'ordinateur de la maquette « site » (dans public/assets/img/). */
    screen: z.string().optional(),
    /** true = mission terminée : « Ce que nous avons fait » au lieu de « Ce que nous faisons ». */
    past: z.boolean().optional(),
  }),
});

/**
 * Blog : un article = un fichier Markdown dans src/content/blog/.
 * Se modifie aussi depuis le navigateur avec Pages CMS (configuration : .pages.yml).
 */
const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().max(70),
    /** Résumé affiché dans la liste et sur Google (155 caractères maximum). */
    description: z.string().max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.enum(["Emilie Dabireau", "Simon Mazaud"]),
    category: z.enum(["Réseaux sociaux", "Sites web", "Référencement", "Vie locale"]),
    /** Image de couverture (dans public/assets/img/blog/ ou ailleurs dans public/). */
    cover: z.string(),
    coverAlt: z.string(),
    /** true = brouillon, non publié. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { realisations, blog };
