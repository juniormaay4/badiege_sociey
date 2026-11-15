// ⚠️ SQUELETTE À FAIRE VALIDER PAR UN JURISTE avant la mise en ligne.
// Les champs surlignés proviennent de content/legal.ts : les compléter là-bas.

import type { Metadata } from "next";
import Link from "next/link";

import { Valeur } from "@/components/ACompleter";
import { EnTetePage } from "@/components/EnTetePage";
import { IDENTITE } from "@/content/legal";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/mentions-legales" } };

export default function PageMentionsLegales() {
  return (
    <>
      <EnTetePage titre="Mentions légales" />
      <article className="conteneur texte-riche max-w-3xl py-16">
        <h2>Éditeur du site</h2>
        <p>
          {IDENTITE.nomCommercial}, exploité par {IDENTITE.responsable}, {IDENTITE.statut}.
          <br />
          Dénomination : <Valeur texte={IDENTITE.mentionEI} />
          <br />
          SIRET : <Valeur texte={IDENTITE.siret} />
          <br />
          Immatriculation : <Valeur texte={IDENTITE.immatriculation} />
          <br />
          Adresse : <Valeur texte={IDENTITE.adresse} />
          <br />
          E-mail : <Valeur texte={IDENTITE.email} />
          <br />
          Téléphone : <Valeur texte={IDENTITE.telephone} />
        </p>
        <p>Directrice de la publication : {IDENTITE.directionPublication}.</p>

        <h2>Hébergement</h2>
        <p>
          Site : <Valeur texte={IDENTITE.hebergeurFront} />
          <br />
          Données et application : <Valeur texte={IDENTITE.hebergeurDonnees} />
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes, éléments graphiques et la structure du site sont la propriété de {IDENTITE.nomCommercial}, sauf
          mention contraire. Toute reproduction sans autorisation préalable est interdite.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Le traitement de vos données est décrit dans notre <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>

        <h2>Paiement</h2>
        <p>
          Les paiements en ligne sont traités par la société Stripe. Aucune donnée de carte bancaire n&apos;est conservée
          par {IDENTITE.nomCommercial}.
        </p>

        <p className="text-sm text-texte-doux">
          Dernière mise à jour : <Valeur texte={IDENTITE.dateMiseAJour} />
        </p>
      </article>
    </>
  );
}
