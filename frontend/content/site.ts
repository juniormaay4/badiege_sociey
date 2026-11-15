// Textes statiques du site. Centralisés ici pour être faciles à relire et à traduire (anglais prévu en V2).

export const SITE = {
  nom: "Badiege Society",
  description:
    "Cabinet d'accompagnement des jeunes vers le stage, l'alternance, le premier emploi et la reprise d'études. " +
    "Un accompagnement personnalisé fondé sur l'écoute.",
  accroche: "Révéler le potentiel de chaque jeune",
  sousAccroche:
    "Un accompagnement personnalisé pour trouver un stage ou une alternance, décrocher un premier emploi " +
    "ou reprendre ses études, à votre rythme et avec méthode.",
  ctaDiagnostic: "Réserver mon diagnostic gratuit",
  ctaDiagnosticCourt: "Diagnostic gratuit",
  engagement:
    "Nous nous engageons sur les moyens : des séances, des outils et un suivi sérieux. " +
    "La décision finale appartient toujours à l'entreprise ou à l'établissement.",
};

export const TEXTES_DIAGNOSTIC = {
  surtitre: "Premier pas",
  titre: "Un diagnostic gratuit de 30 minutes pour faire le point",
  texte:
    "Votre situation, vos objectifs, vos questions : on en parle, puis on vous oriente vers l'accompagnement " +
    "adapté. Sans engagement.",
};

export const NAVIGATION = [
  { href: "/accompagnements", libelle: "Accompagnements" },
  { href: "/tarifs", libelle: "Tarifs" },
  { href: "/fondatrice", libelle: "La fondatrice" },
  { href: "/temoignages", libelle: "Témoignages" },
  { href: "/faq", libelle: "FAQ" },
  { href: "/contact", libelle: "Contact" },
];

export const LIENS_LEGAUX = [
  { href: "/mentions-legales", libelle: "Mentions légales" },
  { href: "/cgv", libelle: "Conditions générales de vente" },
  { href: "/confidentialite", libelle: "Politique de confidentialité" },
];

/**
 * Réseaux sociaux : renseigner l'URL quand le compte existe.
 * Une entrée sans URL n'est pas affichée (aucun lien inventé).
 */
export const RESEAUX_SOCIAUX: { nom: string; url: string }[] = [
  { nom: "LinkedIn", url: "" }, // [URL LINKEDIN À COMPLÉTER]
  { nom: "Instagram", url: "" }, // [URL INSTAGRAM À COMPLÉTER]
];

export const PILIERS = [
  {
    titre: "Écouter",
    texte: "Comprendre votre parcours, vos envies et vos contraintes, sans jugement.",
  },
  {
    titre: "Orienter",
    texte: "Clarifier votre projet et repérer les pistes adaptées : formations, secteurs, entreprises.",
  },
  {
    titre: "Préparer",
    texte: "Construire des outils solides (CV, lettre, LinkedIn) et s'entraîner aux entretiens.",
  },
  {
    titre: "Connecter",
    texte: "Aller vers les entreprises et les établissements avec une méthode claire et un suivi.",
  },
];

export const TEXTES_TARIFS = {
  titre: "Tarifs",
  intro:
    "Choisissez un pack complet ou une prestation ciblée. Vous hésitez ? Le diagnostic gratuit sert justement à " +
    "identifier la formule adaptée à votre situation.",
  mentionLancement: "Tarifs indicatifs de lancement.",
};

export const TEXTES_TEMOIGNAGES = {
  titre: "Ils ont été accompagnés",
  intro:
    "Cette page accueillera les témoignages des jeunes accompagnés par le cabinet, publiés uniquement avec leur accord.",
  aucun: "Les premiers témoignages seront publiés ici prochainement, avec l'accord des personnes accompagnées.",
  badgeExemple: "Exemple illustratif",
  avertissementExemples:
    "Les témoignages marqués « Exemple illustratif » sont fictifs : ils montrent le type d'accompagnement proposé " +
    "et ne sont pas des avis de personnes réelles.",
};
