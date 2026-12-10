/**
 * Identité de l’agence : LE fichier à modifier pour changer un numéro, une adresse,
 * un lien de réseau social, la note Google ou les données structurées (JSON-LD) de l’agence.
 * Tout le site (en-tête, contact, pied de page, SEO, GEO) lit ces valeurs.
 */

export const SITE_URL = "https://www.agence-confluence.com";

/** Adresse e-mail affichée sur le site. Peut être surchargée par la variable d’environnement CFL_MAIL. */
export const MAIL: string = import.meta.env.CFL_MAIL || "confluence.agence@gmail.com";

/** Numéros affichés ; le lien d’appel (tel:) est calculé par `telHref`. */
export const PHONES = ["06 44 89 71 76", "06 73 07 62 31"];
export const telHref = (phone: string) => `tel:+33${phone.replace(/\s/g, "").slice(1)}`;

/**
 * Localisation publique : la ville seulement. L’agence ne reçoit pas de public,
 * aucune adresse de rue ne doit apparaître sur le site (hors siège social dans les pages légales).
 */
export const OFFICE = { postalCode: "44210", city: "Pornic" };
export const OFFICE_LINE = `${OFFICE.city} (${OFFICE.postalCode})`;

/** Siège social : uniquement dans les pages légales. */
export const LEGAL_SEAT = "32 bis route de l’Olivier, 44760 Les Moutiers-en-Retz";

/** Horaires (fiche Google). */
export const HOURS = { days: "Du lundi au vendredi", from: "08:30", to: "18:00" };

/** Fiche Google : la note s’affiche sur le site et dans les données structurées. À tenir à jour. */
export const GOOGLE_REVIEWS = {
  rating: 5,
  count: 7,
  url: "https://share.google/gQzeQyd28WmlfX3Aq",
};

export const SOCIALS = {
  instagram: "https://www.instagram.com/agence.confluence/",
  linkedin: "https://www.linkedin.com/company/agence-confluence-communication-digitale-web/",
  facebook: "https://www.facebook.com/profile.php?id=61579031783549",
};

/** Mesure d’audience Umami (sans cookie). Laisser vide pour la désactiver. */
export const UMAMI_WEBSITE_ID: string = import.meta.env.PUBLIC_UMAMI_ID || "";
/** Clé publique Cloudflare Turnstile (anti-robot invisible du formulaire). Vide = désactivé. */
export const TURNSTILE_SITEKEY: string = import.meta.env.PUBLIC_TURNSTILE_SITEKEY || "";

/** Communes de la Côte de Jade et villes du 44 servies (données structurées et page locale). */
export const AREAS = {
  coteDeJade: ["Pornic", "Sainte-Marie-sur-Mer", "La Bernerie-en-Retz", "Les Moutiers-en-Retz", "Préfailles", "La Plaine-sur-Mer", "Saint-Michel-Chef-Chef", "Chaumes-en-Retz", "Chauvé"],
  loireAtlantique: ["Nantes", "Saint-Nazaire", "Saint-Brevin-les-Pins", "La Baule-Escoublac", "Machecoul-Saint-Même", "Clisson"],
};

/** Organisation (schema.org) : réutilisée dans le JSON-LD de chaque page. */
export const ORGANIZATION = {
  "@type": ["ProfessionalService", "Organization"],
  "@id": `${SITE_URL}/#agence`,
  name: "Agence Confluence",
  legalName: "Agence Confluence SAS",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/img/logo-confluence.png`,
  image: `${SITE_URL}/assets/img/og-confluence.jpg`,
  description: "Agence de communication digitale à Pornic, sur la Côte de Jade (Loire-Atlantique) : stratégie et gestion des réseaux sociaux (Instagram, Facebook, LinkedIn, Meta Ads), création de sites web sur mesure conçus avec l’intelligence artificielle et maintenance de sites Webflow, pour les entreprises de Pornic et de toute la Loire-Atlantique.",
  slogan: "Des réseaux qui engagent, des sites qui convertissent",
  email: MAIL,
  telephone: PHONES.map((p) => telHref(p).slice(4)),
  vatID: "FR46993535962",
  identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "993535962" },
  address: {
    "@type": "PostalAddress",
    postalCode: OFFICE.postalCode,
    addressLocality: OFFICE.city,
    addressRegion: "Pays de la Loire",
    addressCountry: "FR",
  },
  hasMap: GOOGLE_REVIEWS.url,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: HOURS.from,
    closes: HOURS.to,
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: GOOGLE_REVIEWS.rating, bestRating: 5, reviewCount: GOOGLE_REVIEWS.count },
  areaServed: [
    ...AREAS.coteDeJade.map((name) => ({ "@type": "City", name })),
    { "@type": "Place", name: "Côte de Jade" },
    { "@type": "Place", name: "Pays de Retz" },
    ...AREAS.loireAtlantique.map((name) => ({ "@type": "City", name })),
    { "@type": "AdministrativeArea", name: "Loire-Atlantique (44)" },
    { "@type": "AdministrativeArea", name: "Pays de la Loire" },
  ],
  knowsAbout: [
    "Stratégie social media", "Community management", "Instagram", "Facebook", "LinkedIn", "Publicité Meta Ads",
    "Formation réseaux sociaux", "Création de site web", "Sites web conçus avec l’intelligence artificielle",
    "Webflow", "Maintenance de site Webflow", "Référencement naturel (SEO)", "Référencement local",
    "Référencement dans les IA (GEO)", "UX design",
  ],
  founder: [{ "@id": `${SITE_URL}/#emilie` }, { "@id": `${SITE_URL}/#simon` }],
  sameAs: [SOCIALS.instagram, SOCIALS.linkedin, SOCIALS.facebook, GOOGLE_REVIEWS.url],
};

/** Fondateurs (schema.org). */
export const PERSONS = [
  {
    "@type": "Person",
    "@id": "https://www.agence-confluence.com/#emilie",
    "name": "Emilie Dabireau",
    "jobTitle": "Co-fondatrice et experte Social Media",
    "worksFor": {
      "@id": "https://www.agence-confluence.com/#agence"
    },
    "sameAs": [
      "https://www.linkedin.com/in/emilie-dabireau-31078b1b7/"
    ]
  },
  {
    "@type": "Person",
    "@id": "https://www.agence-confluence.com/#simon",
    "name": "Simon Mazaud",
    "jobTitle": "Co-fondateur, expert sites web (Webflow et IA)",
    "worksFor": {
      "@id": "https://www.agence-confluence.com/#agence"
    },
    "sameAs": [
      "https://www.linkedin.com/in/smazaud/"
    ]
  }
];

/** Fil d’Ariane au format schema.org. */
export function breadcrumbLd(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}
