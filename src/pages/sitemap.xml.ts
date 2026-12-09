/**
 * sitemap.xml généré automatiquement : une nouvelle réalisation y apparaît toute seule.
 * Pour ajouter une page fixe, l'ajouter à STATIC_PAGES.
 */
import type { APIRoute } from "astro";
import { SITE_URL } from "../config/site";
import { getRealisations, caseUrl } from "../lib/realisations";
import { getPosts, postUrl } from "../lib/blog";

const STATIC_PAGES = ["/", "/reseaux-sociaux/", "/services-web/", "/mentions-legales/", "/politique-de-confidentialite/", "/realisations/"];
const LAST_PAGES = ["/a-propos/", "/agence-communication-pornic/", "/blog/"];

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const paths = [...STATIC_PAGES, ...(await getRealisations()).map(caseUrl), ...LAST_PAGES, ...(await getPosts()).map(postUrl)];
  const urls = paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${p === "/" ? "1.0" : "0.8"}</priority></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
};
