import type { Offre } from "./types";

const euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const eurosRonds = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function formaterMontant(centimes: number): string {
  return centimes % 100 === 0 ? eurosRonds.format(centimes / 100) : euros.format(centimes / 100);
}

export function formaterPrixOffre(offre: Offre): string {
  if (offre.est_gratuite) return "Gratuit";
  return (offre.prix_a_partir_de ? "À partir de " : "") + formaterMontant(offre.prix_centimes);
}
