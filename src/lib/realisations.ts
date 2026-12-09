/** Outils partagés par les pages Réalisations. */
import { getCollection, type CollectionEntry } from "astro:content";
import media from "../data/realisations-media.json";

export type Realisation = CollectionEntry<"realisations">;
export { media };

/** Toutes les réalisations, dans l'ordre d'affichage. */
export async function getRealisations() {
  return (await getCollection("realisations")).sort((a, b) => a.data.order - b.data.order);
}

export const caseUrl = (r: Realisation) => `/realisations/${r.id}/`;

/** Filtres de la page liste (seuls ceux utilisés par au moins une réalisation s'affichent). */
export const CATEGORIES: [key: string, label: string][] = [
  ["all", "Tous les projets"], ["social", "Réseaux sociaux"], ["ads", "Sponsorisé"], ["content", "Contenus & tournage"],
  ["web", "Site web"], ["emailing", "Emailing"], ["print", "Print"], ["event", "Événementiel"],
];

/** Logo du client dans le dossier des visuels (rl/). */
export const clientLogo = (r: Realisation) => (r.data.media === "barnes" ? "barnes-logo.svg" : `${r.data.media}-logo.webp`);

/** Balise <title> : « Nom : prestation | Confluence » si ça tient, sinon « Nom | Agence Confluence ». */
export function caseTitle(r: Realisation) {
  const { name, tags } = r.data;
  return name.length + tags[0].length < 44 ? `${name} : ${tags[0].toLowerCase()} | Confluence` : `${name} | Agence Confluence`;
}

/** Meta description : l'accroche, coupée proprement vers 155 caractères. */
export function caseDescription(r: Realisation) {
  const { lead } = r.data;
  if (lead.length <= 158) return lead;
  const cut = lead.slice(0, 155);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}
