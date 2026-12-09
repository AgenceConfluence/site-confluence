/** Outils du blog. */
import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** Articles publiés (hors brouillons), du plus récent au plus ancien. */
export async function getPosts() {
  return (await getCollection("blog", (p) => !p.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const postUrl = (p: Post) => `/blog/${p.id}/`;
export const formatDate = (d: Date) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
/** Temps de lecture estimé (200 mots par minute). */
export const readingTime = (body = "") => Math.max(1, Math.round(body.split(/\s+/).length / 200));
