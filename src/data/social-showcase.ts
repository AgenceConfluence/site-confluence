/**
 * Vitrine réseaux sociaux (accueil + page Réseaux sociaux) :
 * - FEED : les 15 cases du profil Instagram dans le téléphone (images dans public/assets/img/feed/)
 * - CLIENT_POSTS : les 4 publications clients qui flottent autour du téléphone
 */
export type FeedItem = { img: string } | { monogram: true };

export const FEED: FeedItem[] = [
  { img: "post-veille" }, { img: "tournage-simon" }, { monogram: true },
  { img: "post-heure" }, { img: "post-ancres" }, { img: "post-trends" },
  { img: "tournage-chef" }, { img: "post-tpl" }, { img: "pornic-cote" },
  { img: "post-univers" }, { img: "tournage-lumiere" }, { img: "post-humain" },
  { img: "pornic-mer" }, { img: "tournage-emilie" }, { monogram: true },
];

export type ClientPost = {
  /** Emplacement autour du téléphone (f1 haut gauche, f2 haut droite, f3 bas gauche, f4 bas droite). */
  slot: "f1" | "f2" | "f3" | "f4";
  kind: "post" | "reel";
  handle: string;
  sub: string;
  /** Logo du client (dans public/assets/img/). */
  logo: string;
  /** Visuel (dans public/assets/img/feed/). */
  img: string;
  caption?: string;
  label?: string;
};

export const CLIENT_POSTS: ClientPost[] = [
  { slot: "f1", kind: "post", handle: "benodettourisme", sub: "Bénodet", logo: "rl/ben-logo.webp", img: "client-benodet", caption: "À Bénodet, on voit la vie en bleu." },
  { slot: "f2", kind: "post", handle: "glacieresdajaccio", sub: "Ajaccio", logo: "rl/gda-logo.webp", img: "client-glacieres", caption: "Notre Catalogue Festif 2026 est arrivé !" },
  { slot: "f3", kind: "post", handle: "MoodHouse", sub: "LinkedIn", logo: "rl/mood-logo.webp", img: "client-moodhouse", caption: "Une démarche de prévention qui s’inscrit dans le temps." },
  { slot: "f4", kind: "reel", handle: "barnescollectionclub", sub: "Reel Instagram", logo: "rl/barnes-logo.svg", img: "client-barnes", label: "Barnes Collection Club" },
];
