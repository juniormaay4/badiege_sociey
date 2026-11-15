// SEUL point d'accès à l'API Django. Aucun composant n'appelle fetch() directement.

import type {
  CheckoutEntree,
  CommandeStatut,
  ContactEntree,
  ErreursChamps,
  Fondatrice,
  Offre,
  QuestionFaq,
  Temoignage,
} from "./types";

const URL_PUBLIQUE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const REVALIDATION_CONTENUS = 60; // secondes

function urlApi(chemin: string): string {
  // Côté serveur (conteneur Next.js) on passe par le réseau Docker interne.
  const base = typeof window === "undefined" ? (process.env.API_INTERNAL_URL ?? URL_PUBLIQUE) : URL_PUBLIQUE;
  return `${base}/api${chemin}`;
}

/** URL absolue d'un fichier envoyé dans l'admin (ex. photo de la fondatrice). */
export function urlMedia(chemin: string): string {
  return `${URL_PUBLIQUE}${chemin}`;
}

export class ErreurApi extends Error {
  constructor(
    message: string,
    public statut: number,
    public champs: ErreursChamps = {},
  ) {
    super(message);
  }
}

// ---------- Lecture des contenus (composants serveur) ----------

async function lireContenu<T>(chemin: string, valeurParDefaut: T): Promise<T> {
  try {
    const reponse = await fetch(urlApi(chemin), { next: { revalidate: REVALIDATION_CONTENUS } });
    if (!reponse.ok) {
      if (reponse.status !== 404) console.error(`API ${chemin} : statut ${reponse.status}`);
      return valeurParDefaut;
    }
    return (await reponse.json()) as T;
  } catch (erreur) {
    // API indisponible (ex. pendant un build) : la page s'affiche sans ce bloc et se régénère ensuite.
    console.error(`API ${chemin} injoignable`, erreur);
    return valeurParDefaut;
  }
}

export const getOffres = () => lireContenu<Offre[]>("/offres/", []);
export const getFondatrice = () => lireContenu<Fondatrice | null>("/fondatrice/", null);
export const getTemoignages = () => lireContenu<Temoignage[]>("/temoignages/", []);
export const getFaq = () => lireContenu<QuestionFaq[]>("/faq/", []);

// ---------- Actions du navigateur (composants client) ----------

async function envoyer<T>(chemin: string, corps: unknown): Promise<T> {
  let reponse: Response;
  try {
    reponse = await fetch(urlApi(chemin), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corps),
    });
  } catch {
    throw new ErreurApi("Connexion impossible. Vérifiez votre connexion internet et réessayez.", 0);
  }
  const donnees = await reponse.json().catch(() => ({}));
  if (!reponse.ok) {
    if (reponse.status === 429) {
      throw new ErreurApi("Trop de tentatives. Merci de patienter un peu avant de réessayer.", 429);
    }
    const detail = typeof donnees.detail === "string" ? donnees.detail : "Une erreur est survenue. Merci de réessayer.";
    throw new ErreurApi(detail, reponse.status, donnees as ErreursChamps);
  }
  return donnees as T;
}

export const creerCheckout = (corps: CheckoutEntree) =>
  envoyer<{ checkout_url: string }>("/paiements/checkout/", corps);

export const envoyerContact = (corps: ContactEntree) => envoyer<{ ok: true }>("/contacts/", corps);

/** Statut d'une commande pour la page /merci : jamais mis en cache. Renvoie null si inconnue. */
export async function getStatutCommande(sessionId: string): Promise<CommandeStatut | null> {
  const reponse = await fetch(urlApi(`/paiements/commandes/${encodeURIComponent(sessionId)}/`), {
    cache: "no-store",
  });
  if (reponse.status === 404) return null;
  if (!reponse.ok) throw new ErreurApi("Statut indisponible", reponse.status);
  return (await reponse.json()) as CommandeStatut;
}
