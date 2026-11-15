"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getStatutCommande } from "@/lib/api";
import type { CommandeStatut } from "@/lib/types";

const NOMBRE_ESSAIS = 10;
const INTERVALLE_MS = 2000;

type Affichage =
  | { etat: "chargement" }
  | { etat: "commande"; commande: CommandeStatut }
  | { etat: "introuvable" }
  | { etat: "delai_depasse" };

/**
 * Lit le statut de la commande. Si le webhook Stripe n'est pas encore arrivé, réessaie quelques secondes.
 * Cette page n'écrit jamais rien : seul le webhook peut marquer une commande comme payée.
 */
export function StatutCommande({ sessionId }: { sessionId: string }) {
  const [affichage, setAffichage] = useState<Affichage>({ etat: "chargement" });

  useEffect(() => {
    let annule = false;
    let minuteur: ReturnType<typeof setTimeout>;

    async function interroger(essai: number) {
      try {
        const commande = await getStatutCommande(sessionId);
        if (annule) return;
        if (!commande) return setAffichage({ etat: "introuvable" });
        if (commande.statut !== "en_attente") return setAffichage({ etat: "commande", commande });
      } catch {
        // Erreur réseau ponctuelle : on retente.
      }
      if (annule) return;
      if (essai + 1 >= NOMBRE_ESSAIS) return setAffichage({ etat: "delai_depasse" });
      minuteur = setTimeout(() => interroger(essai + 1), INTERVALLE_MS);
    }

    interroger(0);
    return () => {
      annule = true;
      clearTimeout(minuteur);
    };
  }, [sessionId]);

  if (affichage.etat === "introuvable") {
    return (
      <Message titre="Commande introuvable">
        Nous ne retrouvons pas cette commande. Si vous avez été débité, contactez-nous en précisant l&apos;adresse e-mail
        utilisée : nous vérifierons rapidement.
      </Message>
    );
  }

  if (affichage.etat === "commande" && affichage.commande.statut === "payee") {
    return (
      <Message titre="Merci, votre paiement est confirmé !" succes>
        Votre souscription à <strong>« {affichage.commande.offre_nom} »</strong> est bien enregistrée. Vous allez recevoir un
        e-mail de confirmation, ainsi que votre facture. Gracia Ballossath vous contactera prochainement pour organiser
        votre première séance.
      </Message>
    );
  }

  if (affichage.etat === "commande" && affichage.commande.statut !== "en_attente") {
    return (
      <Message titre="Cette commande n'est pas active">
        Le paiement de cette commande n&apos;a pas abouti ou a été annulé. Vous pouvez reprendre votre souscription depuis
        la page Tarifs.
      </Message>
    );
  }

  if (affichage.etat === "delai_depasse") {
    return (
      <Message titre="Paiement en cours de confirmation">
        La confirmation prend un peu plus de temps que prévu. Pas d&apos;inquiétude : vous recevrez un e-mail dès que
        votre paiement sera confirmé. Vous pouvez aussi actualiser cette page dans quelques minutes.
      </Message>
    );
  }

  return (
    <div role="status" aria-live="polite" className="carte text-center">
      <div
        aria-hidden="true"
        className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-accent-clair border-t-accent"
      />
      <h1 className="mt-5 text-2xl font-bold">Paiement en cours de confirmation…</h1>
      <p className="mt-2 text-texte-doux">Merci de patienter quelques secondes.</p>
    </div>
  );
}

function Message({ titre, children, succes = false }: { titre: string; children: React.ReactNode; succes?: boolean }) {
  return (
    <div role="status" aria-live="polite" className={`carte ${succes ? "border-green-200" : ""}`}>
      <h1 className="text-3xl font-bold">{titre}</h1>
      <p className="mt-4 text-lg leading-relaxed">{children}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-principal">
          Retour à l&apos;accueil
        </Link>
        <Link href={succes ? "/contact" : "/tarifs"} className="btn-secondaire">
          {succes ? "Nous contacter" : "Voir les tarifs"}
        </Link>
      </div>
    </div>
  );
}
