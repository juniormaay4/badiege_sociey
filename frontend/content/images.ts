// Images provisoires (illustrations SVG). Pour les remplacer : déposer le nouveau fichier dans public/images/
// en respectant le ratio, puis adapter le chemin ci-dessous si l'extension change (ex. .svg → .jpg).
// N'utiliser que des images dont vous détenez les droits.

export interface Illustration {
  src: string;
  alt: string;
  largeur: number;
  hauteur: number;
}

export const IMAGES = {
  // 16:9
  hero: {
    src: "/images/hero.svg",
    alt: "Illustration : un chemin qui s'ouvre vers l'horizon",
    largeur: 1600,
    hauteur: 900,
  },
  // 4:5
  fondatrice: {
    src: "/images/fondatrice.svg",
    alt: "Emplacement du portrait de Gracia Ballossath, fondatrice de Badiege Society",
    largeur: 800,
    hauteur: 1000,
  },
  // 3:2
  poleStageAlternance: {
    src: "/images/pole-stage-alternance.svg",
    alt: "Illustration : un carnet de recherche et un calendrier",
    largeur: 900,
    hauteur: 600,
  },
  polePremierEmploi: {
    src: "/images/pole-premier-emploi.svg",
    alt: "Illustration : une mallette et une flèche vers le haut",
    largeur: 900,
    hauteur: 600,
  },
  poleRepriseEtudes: {
    src: "/images/pole-reprise-etudes.svg",
    alt: "Illustration : une pile de livres et un chemin qui repart",
    largeur: 900,
    hauteur: 600,
  },
} satisfies Record<string, Illustration>;

export const IMAGE_OG = "/images/og-image.png"; // 1200×630
export const FAVICON = "/images/favicon.svg"; // carré
