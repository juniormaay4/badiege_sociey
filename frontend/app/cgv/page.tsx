// ⚠️ SQUELETTE DE CGV À FAIRE VALIDER PAR UN JURISTE avant la mise en ligne.
// Les champs surlignés proviennent de content/legal.ts : les compléter là-bas.
// Régime TVA (franchise en base) à confirmer avec la cliente ou son comptable.

import type { Metadata } from "next";
import Link from "next/link";

import { ACompleter, Valeur } from "@/components/ACompleter";
import { EnTetePage } from "@/components/EnTetePage";
import { IDENTITE } from "@/content/legal";
import { FRANCHISE_TVA, MENTION_TVA } from "@/lib/config";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  alternates: { canonical: "/cgv" },
};

export default function PageCgv() {
  return (
    <>
      <EnTetePage titre="Conditions générales de vente" />
      <article className="conteneur texte-riche max-w-3xl py-16">
        <h2>1. Objet</h2>
        <p>
          Les présentes conditions régissent la vente des prestations d&apos;accompagnement proposées par{" "}
          {IDENTITE.nomCommercial} (<Valeur texte={IDENTITE.mentionEI} />, SIRET <Valeur texte={IDENTITE.siret} />,{" "}
          <Valeur texte={IDENTITE.adresse} />) à des particuliers, via le site ou par tout autre moyen. Toute souscription
          implique leur acceptation.
        </p>

        <h2>2. Prestations</h2>
        <p>
          Le contenu de chaque pack et de chaque prestation est décrit sur la page Tarifs au moment de la commande :
          diagnostic, travail sur les outils de candidature (CV, lettre de motivation, profil LinkedIn), préparation aux
          entretiens, orientation et, selon la formule, séances de suivi.
        </p>

        <h2>3. Prix</h2>
        <p>
          Les prix sont indiqués en euros, toutes taxes comprises le cas échéant. Le prix applicable est celui affiché au
          moment de la commande.{" "}
          {FRANCHISE_TVA ? (
            <strong>{MENTION_TVA}.</strong>
          ) : (
            <ACompleter>[RÉGIME DE TVA À COMPLÉTER]</ACompleter>
          )}
        </p>

        <h2>4. Commande et paiement</h2>
        <p>
          La commande s&apos;effectue depuis la page Tarifs. Le paiement est exigible immédiatement et s&apos;effectue en
          ligne par l&apos;intermédiaire du prestataire sécurisé Stripe. {IDENTITE.nomCommercial} ne conserve aucune donnée
          de carte bancaire. La commande est confirmée par e-mail après validation du paiement ; une facture est émise.
        </p>

        <h2>5. Exécution des prestations</h2>
        <p>
          Après confirmation du paiement, {IDENTITE.nomCommercial} contacte le client pour planifier les séances. Modalités
          (lieu, visioconférence, durée des séances, délai de réalisation) :{" "}
          <ACompleter>[MODALITÉS D&apos;EXÉCUTION À COMPLÉTER]</ACompleter>.
        </p>

        <h2>6. Droit de rétractation</h2>
        <p>
          Conformément au Code de la consommation, le client consommateur dispose d&apos;un délai de quatorze (14) jours à
          compter de la conclusion du contrat pour exercer son droit de rétractation, sans avoir à se justifier. Il
          l&apos;exerce en adressant une déclaration dénuée d&apos;ambiguïté à <Valeur texte={IDENTITE.email} /> ou par
          courrier à <Valeur texte={IDENTITE.adresse} />. Un formulaire type de rétractation est disponible :{" "}
          <ACompleter>[FORMULAIRE TYPE DE RÉTRACTATION À AJOUTER]</ACompleter>.
        </p>
        <p>
          Lors de la commande, le client peut demander expressément que la prestation commence avant la fin de ce délai.
          Dans ce cas :
        </p>
        <ul>
          <li>
            s&apos;il se rétracte, il verse un montant proportionnel à ce qui lui a été fourni jusqu&apos;à la
            communication de sa décision de se rétracter ;
          </li>
          <li>
            si la prestation a été pleinement exécutée avant la fin du délai, avec son accord préalable exprès et sa
            reconnaissance de la perte de son droit, le droit de rétractation ne peut plus être exercé.
          </li>
        </ul>
        <p>
          Le remboursement intervient dans un délai maximal de quatorze jours à compter de la réception de la décision de
          rétractation, par le même moyen de paiement que celui utilisé pour la commande.
        </p>

        <h2>7. Annulation et modification des rendez-vous</h2>
        <p>
          <Valeur texte={IDENTITE.conditionsRendezVous} />
        </p>

        <h2>8. Obligation de moyens</h2>
        <p>
          {IDENTITE.nomCommercial} s&apos;engage à mettre en œuvre tous les moyens prévus par la formule choisie (séances,
          outils, conseils, suivi). Il s&apos;agit d&apos;une <strong>obligation de moyens</strong> : le cabinet ne
          garantit aucun résultat, notamment l&apos;obtention d&apos;un stage, d&apos;une alternance, d&apos;un emploi ou
          d&apos;une admission, dont la décision appartient exclusivement aux entreprises et aux établissements.
        </p>

        <h2>9. Responsabilité</h2>
        <p>
          <ACompleter>[CLAUSE DE RESPONSABILITÉ À COMPLÉTER PAR LE JURISTE]</ACompleter>
        </p>

        <h2>10. Données personnelles</h2>
        <p>
          Les données collectées lors de la commande sont nécessaires à son traitement et à l&apos;exécution de
          l&apos;accompagnement. Leur traitement est décrit dans la <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>

        <h2>11. Réclamations et médiation</h2>
        <p>
          Toute réclamation peut être adressée à <Valeur texte={IDENTITE.email} />. En cas de litige non résolu, le client
          consommateur peut recourir gratuitement au médiateur de la consommation suivant :{" "}
          <Valeur texte={IDENTITE.mediateur} />.
        </p>

        <h2>12. Droit applicable</h2>
        <p>Les présentes conditions sont soumises au droit français.</p>

        <p className="text-sm text-texte-doux">
          Dernière mise à jour : <Valeur texte={IDENTITE.dateMiseAJour} />
        </p>
      </article>
    </>
  );
}
