// Types des réponses de l'API Django (à garder alignés avec les serializers DRF).

export type Categorie = "pack" | "prestation" | "partenaire";
export type Pole = "stage_alternance" | "premier_emploi" | "reprise_etudes" | "transversal";

export interface Offre {
  slug: string;
  nom: string;
  categorie: Categorie;
  pole: Pole;
  description_courte: string;
  inclus: string[];
  nombre_seances: number | null;
  prix_centimes: number;
  prix_a_partir_de: boolean;
  achetable_en_ligne: boolean;
  mise_en_avant: boolean;
  est_gratuite: boolean;
  ordre: number;
}

export interface Fondatrice {
  nom: string;
  titre: string;
  /** Chemin relatif (/media/...) ou null si aucune photo n'a été envoyée dans l'admin. */
  photo: string | null;
  texte: string;
  /** HTML produit côté Django à partir du Markdown, après échappement du HTML saisi. */
  texte_html: string;
  citation: string;
}

export interface Temoignage {
  id: number;
  prenom: string;
  contexte: string;
  texte: string;
  est_exemple: boolean;
}

export interface QuestionFaq {
  id: number;
  question: string;
  reponse: string;
}

export interface CheckoutEntree {
  offre_slug: string;
  nom: string;
  email: string;
  cgv_acceptees: boolean;
  execution_immediate_demandee: boolean;
}

export interface ContactEntree {
  nom: string;
  email: string;
  sujet: string;
  message: string;
  consentement: boolean;
  /** Champ piège anti-spam : doit rester vide. */
  site_web: string;
}

export type StatutCommande = "en_attente" | "payee" | "annulee" | "remboursee";

export interface CommandeStatut {
  offre_nom: string;
  statut: StatutCommande;
}

/** Erreurs de validation DRF : { champ: ["message"] } ou { detail: "message" }. */
export type ErreursChamps = Partial<Record<string, string[]>>;
