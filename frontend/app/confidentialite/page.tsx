// ⚠️ SQUELETTE À FAIRE VALIDER PAR UN JURISTE avant la mise en ligne (RGPD).
// Les champs surlignés proviennent de content/legal.ts : les compléter là-bas.

import type { Metadata } from "next";

import { ACompleter, Valeur } from "@/components/ACompleter";
import { EnTetePage } from "@/components/EnTetePage";
import { IDENTITE } from "@/content/legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/confidentialite" },
};

export default function PageConfidentialite() {
  return (
    <>
      <EnTetePage titre="Politique de confidentialité" />
      <article className="conteneur texte-riche max-w-3xl py-16">
        <h2>Responsable du traitement</h2>
        <p>
          {IDENTITE.responsable}, {IDENTITE.nomCommercial}, <Valeur texte={IDENTITE.adresse} />. Contact :{" "}
          <Valeur texte={IDENTITE.email} />.
        </p>

        <h2>Données collectées et finalités</h2>
        <ul>
          <li>
            <strong>Formulaire de contact</strong> : nom, e-mail, sujet, message, date de votre accord. Finalité : répondre
            à votre demande. Base légale : votre consentement.
          </li>
          <li>
            <strong>Souscription</strong> : nom, e-mail, offre choisie, montant, dates d&apos;acceptation des CGV et de
            demande d&apos;exécution immédiate. Finalité : gérer la commande, la facturation et l&apos;accompagnement.
            Base légale : exécution du contrat et obligations comptables.
          </li>
          <li>
            <strong>Paiement</strong> : les données de carte bancaire sont saisies et traitées exclusivement par Stripe ;
            elles ne transitent pas par nos serveurs.
          </li>
        </ul>

        <h2>Durées de conservation</h2>
        <ul>
          <li>
            Messages de contact : <Valeur texte={IDENTITE.dureeConservationContacts} />.
          </li>
          <li>
            Commandes et factures : <ACompleter>[DURÉE À COMPLÉTER, obligations comptables]</ACompleter>.
          </li>
        </ul>

        <h2>Destinataires et sous-traitants</h2>
        <p>
          Vos données sont destinées uniquement à {IDENTITE.nomCommercial}. Sous-traitants : Stripe (paiement),
          hébergeur <Valeur texte={IDENTITE.hebergeurDonnees} />, prestataire d&apos;envoi d&apos;e-mails{" "}
          <ACompleter>[PRESTATAIRE E-MAIL À COMPLÉTER]</ACompleter>, outil d&apos;agenda pour la réservation du
          diagnostic <ACompleter>[OUTIL D&apos;AGENDA À COMPLÉTER]</ACompleter>. Transferts hors de l&apos;Union
          européenne : <ACompleter>[À COMPLÉTER selon les prestataires retenus]</ACompleter>.
        </p>

        <h2>Cookies</h2>
        <p>
          Le site n&apos;utilise pas de cookie publicitaire ni de mesure d&apos;audience à ce jour. La page de paiement
          Stripe peut déposer des cookies nécessaires à la sécurité du paiement.{" "}
          <ACompleter>[À METTRE À JOUR si un outil de mesure d&apos;audience est ajouté]</ACompleter>
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition
          et de portabilité de vos données, ainsi que du droit de retirer votre consentement à tout moment. Pour les
          exercer : <Valeur texte={IDENTITE.email} />. Vous pouvez également introduire une réclamation auprès de la CNIL
          (www.cnil.fr).
        </p>

        <p className="text-sm text-texte-doux">
          Dernière mise à jour : <Valeur texte={IDENTITE.dateMiseAJour} />
        </p>
      </article>
    </>
  );
}
