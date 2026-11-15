// Valeurs issues des variables d'environnement publiques (lues au build pour le navigateur).

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Lien de l'agenda externe du diagnostic gratuit ; repli sur le formulaire de contact. */
export const URL_RESERVATION =
  process.env.NEXT_PUBLIC_BOOKING_URL || "/contact?sujet=" + encodeURIComponent("Diagnostic gratuit");

export const RESERVATION_EXTERNE = URL_RESERVATION.startsWith("http");

/** Doit refléter FRANCHISE_TVA côté Django (micro-entreprise, à confirmer avec le comptable). */
export const FRANCHISE_TVA = process.env.NEXT_PUBLIC_FRANCHISE_TVA !== "false";
export const MENTION_TVA = "TVA non applicable, art. 293 B du CGI";
