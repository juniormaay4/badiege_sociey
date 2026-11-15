"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import { creerCheckout, ErreurApi } from "@/lib/api";
import type { ErreursChamps } from "@/lib/types";

/**
 * Bouton « Souscrire » + fenêtre modale (élément <dialog> natif : focus piégé, Échap pour fermer).
 * Le prix affiché est indicatif : le montant réellement facturé est relu en base par Django.
 */
export function SouscrireDialog({ offreSlug, offreNom, prix }: { offreSlug: string; offreNom: string; prix: string }) {
  const dialogue = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [erreursChamps, setErreursChamps] = useState<ErreursChamps>({});

  const ouvrir = () => {
    setErreur(null);
    setErreursChamps({});
    dialogue.current?.showModal();
  };
  const fermer = () => dialogue.current?.close();

  async function soumettre(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formulaire = new FormData(e.currentTarget);
    setEnvoiEnCours(true);
    setErreur(null);
    setErreursChamps({});
    try {
      const { checkout_url } = await creerCheckout({
        offre_slug: offreSlug,
        nom: String(formulaire.get("nom") ?? ""),
        email: String(formulaire.get("email") ?? ""),
        cgv_acceptees: formulaire.get("cgv") === "on",
        execution_immediate_demandee: formulaire.get("execution") === "on",
      });
      window.location.assign(checkout_url);
    } catch (err) {
      setEnvoiEnCours(false);
      if (err instanceof ErreurApi) {
        setErreur(err.message);
        setErreursChamps(err.champs);
      } else {
        setErreur("Une erreur inattendue est survenue. Merci de réessayer.");
      }
    }
  }

  const erreurDe = (champ: string) => erreursChamps[champ]?.[0];

  return (
    <>
      <button type="button" className="btn-principal w-full" onClick={ouvrir}>
        Souscrire<span className="sr-only"> à « {offreNom} »</span>
      </button>

      <dialog
        ref={dialogue}
        aria-labelledby={`${id}-titre`}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-carte bg-white p-0 text-texte shadow-2xl"
      >
        <form onSubmit={soumettre} className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="surtitre">Souscription</p>
              <h2 id={`${id}-titre`} className="mt-1 text-2xl font-bold">
                {offreNom}
              </h2>
              <p className="mt-1 font-semibold text-nuit">{prix}</p>
            </div>
            <button
              type="button"
              onClick={fermer}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-fond"
            >
              <span aria-hidden="true" className="text-2xl leading-none">×</span>
              <span className="sr-only">Fermer</span>
            </button>
          </div>

          <p className="mt-4 text-sm text-texte-doux">
            Vous serez ensuite redirigé vers la page de paiement sécurisée de Stripe. Aucun compte à créer.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor={`${id}-nom`} className="font-medium">
                Nom et prénom
              </label>
              <input
                id={`${id}-nom`}
                name="nom"
                required
                maxLength={120}
                autoComplete="name"
                className="champ"
                aria-invalid={!!erreurDe("nom")}
                aria-describedby={erreurDe("nom") ? `${id}-nom-err` : undefined}
              />
              {erreurDe("nom") && (
                <p id={`${id}-nom-err`} className="mt-1 text-sm text-red-700">
                  {erreurDe("nom")}
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`${id}-email`} className="font-medium">
                Adresse e-mail
              </label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                className="champ"
                aria-invalid={!!erreurDe("email")}
                aria-describedby={erreurDe("email") ? `${id}-email-err` : undefined}
              />
              {erreurDe("email") && (
                <p id={`${id}-email-err`} className="mt-1 text-sm text-red-700">
                  {erreurDe("email")}
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <input id={`${id}-cgv`} name="cgv" type="checkbox" required className="mt-1 h-5 w-5 flex-none accent-nuit" />
              <label htmlFor={`${id}-cgv`} className="text-sm">
                J&apos;ai lu et j&apos;accepte les{" "}
                <Link href="/cgv" target="_blank" className="font-medium underline">
                  conditions générales de vente
                  <span className="sr-only"> (nouvel onglet)</span>
                </Link>
                .
              </label>
            </div>
            <div className="flex gap-3">
              <input
                id={`${id}-execution`}
                name="execution"
                type="checkbox"
                required
                className="mt-1 h-5 w-5 flex-none accent-nuit"
              />
              <label htmlFor={`${id}-execution`} className="text-sm">
                Je demande que l&apos;accompagnement commence avant la fin du délai de rétractation de 14 jours. J&apos;ai
                bien noté que je dispose de ce droit et que, si je l&apos;exerce après le début de l&apos;accompagnement,
                je devrai payer la part du service déjà fournie (voir CGV).
              </label>
            </div>
          </div>

          <div aria-live="polite" className="mt-4 min-h-6">
            {erreur && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{erreur}</p>}
          </div>

          <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" className="btn-secondaire" onClick={fermer}>
              Annuler
            </button>
            <button type="submit" className="btn-principal" disabled={envoiEnCours} aria-busy={envoiEnCours}>
              {envoiEnCours ? "Redirection vers le paiement…" : "Continuer vers le paiement"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
