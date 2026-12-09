/**
 * Identité de l'agence : LE fichier à modifier pour changer un numéro, une adresse,
 * un lien de réseau social ou les données structurées (JSON-LD) de l'agence.
 * Tout le site (en-tête, formulaire, pied de page, SEO) lit ces valeurs.
 */

export const SITE_URL = "https://www.agence-confluence.com";

/** Adresse affichée sur le site. Peut être surchargée par la variable d'environnement CFL_MAIL. */
export const MAIL: string = import.meta.env.CFL_MAIL || "contact@agence-confluence.com";

export const PHONES = ["06 44 89 71 76", "06 73 07 62 31"];

export const SOCIALS = {
  instagram: "https://www.instagram.com/agence.confluence/",
  linkedin: "https://www.linkedin.com/company/agence-confluence-communication-digitale-web/",
};

/** Organisation (schema.org) : réutilisée dans le JSON-LD de chaque page. */
export const ORGANIZATION = {
  "@type": [
    "ProfessionalService",
    "Organization"
  ],
  "@id": "https://www.agence-confluence.com/#agence",
  "name": "Agence Confluence",
  "legalName": "Agence Confluence SAS",
  "url": "https://www.agence-confluence.com/",
  "logo": "https://www.agence-confluence.com/assets/img/logo-confluence.png",
  "image": "https://www.agence-confluence.com/assets/img/og-confluence.jpg",
  "description": "Agence de communication digitale basée à Pornic, sur la Côte de Jade (Loire-Atlantique), spécialisée en stratégie social media (Instagram, LinkedIn, Meta Ads), en création de sites web sur mesure conçus avec l’intelligence artificielle et en maintenance de sites Webflow.",
  "slogan": "Des réseaux qui engagent, des sites qui convertissent",
  "email": MAIL,
  "telephone": [
    "+33644897176",
    "+33673076231"
  ],
  "vatID": "FR46993535962",
  "identifier": {
    "@type": "PropertyValue",
    "propertyID": "SIREN",
    "value": "993535962"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "32 bis route de l'Olivier",
    "postalCode": "44760",
    "addressLocality": "Les Moutiers-en-Retz",
    "addressRegion": "Pays de la Loire",
    "addressCountry": "FR"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Pornic"
    },
    {
      "@type": "Place",
      "name": "Côte de Jade"
    },
    {
      "@type": "City",
      "name": "Nantes"
    },
    {
      "@type": "City",
      "name": "Saint-Nazaire"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Loire-Atlantique"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Pays de la Loire"
    },
    {
      "@type": "Country",
      "name": "France"
    }
  ],
  "knowsAbout": [
    "Stratégie social media",
    "Community management",
    "Instagram",
    "LinkedIn",
    "Publicité Meta Ads",
    "Formation réseaux sociaux",
    "Création de site web",
    "Sites web conçus avec l’intelligence artificielle",
    "Webflow",
    "Maintenance de site Webflow",
    "Référencement naturel (SEO)",
    "Référencement dans les IA (GEO)",
    "UX design"
  ],
  "founder": [
    {
      "@id": "https://www.agence-confluence.com/#emilie"
    },
    {
      "@id": "https://www.agence-confluence.com/#simon"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/agence.confluence/",
    "https://www.linkedin.com/company/agence-confluence-communication-digitale-web/"
  ]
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

/** Fil d'Ariane au format schema.org. */
export function breadcrumbLd(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}
