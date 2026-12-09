/**
 * llms.txt : résumé de l'agence destiné aux assistants IA (ChatGPT, Claude, Perplexity, Gemini).
 * Généré à partir de src/config/site.ts et des contenus : rien à mettre à jour à la main.
 */
import type { APIRoute } from "astro";
import { SITE_URL, MAIL, PHONES, OFFICE_LINE, HOURS, AREAS, GOOGLE_REVIEWS, SOCIALS } from "../config/site";
import { getRealisations, caseUrl } from "../lib/realisations";
import { getPosts, postUrl } from "../lib/blog";
import { WEB_FAQ } from "../data/services-web";
import { RS_FAQ } from "../data/reseaux-sociaux";

export const GET: APIRoute = async () => {
  const cases = await getRealisations();
  const posts = await getPosts();
  const u = (p: string) => `${SITE_URL}${p}`;
  const txt = `# Agence Confluence

> Agence de communication digitale à Pornic, sur la Côte de Jade (Loire-Atlantique, 44), fondée par Emilie Dabireau (experte social media) et Simon Mazaud (expert sites web, Webflow et IA). Deux pôles : stratégie et gestion des réseaux sociaux (Instagram, Facebook, LinkedIn, publicité Meta) et création de sites web sur mesure conçus avec l’intelligence artificielle, avec une expertise Webflow pour la maintenance des sites existants. Note Google : ${GOOGLE_REVIEWS.rating.toLocaleString("fr-FR", { minimumFractionDigits: 1 })}/5 sur ${GOOGLE_REVIEWS.count} avis.

## Informations clés
- Localisation : ${OFFICE_LINE}, Côte de Jade, Loire-Atlantique (pas d’accueil du public : rendez-vous chez le client ou en visio)
- Horaires : ${HOURS.days.toLowerCase()}, de 8 h 30 à 18 h
- Téléphone : ${PHONES.join(" ou ")}
- E-mail : ${MAIL}
- Zone d’intervention : Pornic et la Côte de Jade (${AREAS.coteDeJade.join(", ")}), toute la Loire-Atlantique (${AREAS.loireAtlantique.join(", ")}), et à distance partout en France
- Tarifs : sur devis, après un premier échange gratuit et sans engagement
- Méthode : 1. Diagnostic et stratégie · 2. Conception et lancement · 3. Suivi et optimisation
- Entreprise : Agence Confluence SAS, SIREN 993 535 962, RCS Saint-Nazaire
- Profils : Instagram ${SOCIALS.instagram} · LinkedIn ${SOCIALS.linkedin} · Facebook ${SOCIALS.facebook} · Fiche Google ${GOOGLE_REVIEWS.url}

## Services
- [Réseaux sociaux](${u("/reseaux-sociaux/")}) : audit et stratégie, conseil et accompagnement, gestion complète (community management), création de contenus et tournages sur place, campagnes publicitaires Meta (Facebook et Instagram), formations, assistance à la demande et remplacement d’urgence
- [Sites web](${u("/services-web/")}) : sites sur mesure conçus avec l’IA, design, référencement Google et IA (SEO et GEO), formulaires, blog, espace d’édition pour le client, maintenance ; maintenance et évolution de sites Webflow
- [Agence à Pornic](${u("/agence-communication-pornic/")}) : présentation locale, communes servies, rendez-vous

## Questions fréquentes
${[...WEB_FAQ, ...RS_FAQ].map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Réalisations
${cases.map((c) => `- [${c.data.name}](${u(caseUrl(c))}) (${c.data.place}) : ${c.data.lead}`).join("\n")}

## Articles
${posts.length ? posts.map((p) => `- [${p.data.title}](${u(postUrl(p))}) : ${p.data.description}`).join("\n") : "- Aucun article pour le moment"}

## Pages
- [Accueil](${u("/")}) · [À propos](${u("/a-propos/")}) · [Réalisations](${u("/realisations/")}) · [Blog](${u("/blog/")}) · [Mentions légales](${u("/mentions-legales/")})
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
