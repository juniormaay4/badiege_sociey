import Link from "next/link";

import { FRANCHISE_TVA, MENTION_TVA } from "@/lib/config";
import { formaterPrixOffre } from "@/lib/format";
import type { Offre } from "@/lib/types";

import { BoutonDiagnostic } from "./BoutonDiagnostic";
import { SouscrireDialog } from "./SouscrireDialog";

function ActionOffre({ offre }: { offre: Offre }) {
  if (offre.est_gratuite) {
    return <BoutonDiagnostic libelle="Réserver" variante="secondaire" className="w-full" />;
  }
  if (offre.achetable_en_ligne) {
    return <SouscrireDialog offreSlug={offre.slug} offreNom={offre.nom} prix={formaterPrixOffre(offre)} />;
  }
  const sujet = encodeURIComponent(`Demande de devis : ${offre.nom}`);
  return (
    <Link href={`/contact?sujet=${sujet}`} className="btn-secondaire w-full">
      Demander un devis<span className="sr-only"> pour « {offre.nom} »</span>
    </Link>
  );
}

export function OffreCard({ offre, avecAction = true }: { offre: Offre; avecAction?: boolean }) {
  const enAvant = offre.mise_en_avant;
  return (
    <article
      className={`carte relative flex h-full flex-col ${enAvant ? "border-2 border-accent shadow-md" : ""}`}
      aria-labelledby={`offre-${offre.slug}`}
    >
      {enAvant && (
        <p className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-nuit">
          Recommandé
        </p>
      )}
      <h3 id={`offre-${offre.slug}`} className="text-xl font-bold">
        {offre.nom}
      </h3>
      <p className="mt-3">
        <span className="font-titre text-3xl font-extrabold text-nuit">{formaterPrixOffre(offre)}</span>
        {offre.categorie === "partenaire" && <span className="ml-2 text-sm text-texte-doux">sur devis</span>}
      </p>
      {FRANCHISE_TVA && !offre.est_gratuite && <p className="mt-1 text-xs text-texte-doux">{MENTION_TVA}</p>}
      {offre.description_courte && <p className="mt-4 text-texte-doux">{offre.description_courte}</p>}
      {offre.inclus.length > 0 && (
        <ul className="mt-5 space-y-2" aria-label="Ce qui est inclus">
          {offre.inclus.map((element) => (
            <li key={element} className="flex gap-2">
              <svg aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-accent-fonce" viewBox="0 0 20 20" fill="currentColor">
                <path d="M7.6 13.6 4 10l-1.4 1.4 5 5 10-10L16.2 5z" />
              </svg>
              <span>{element}</span>
            </li>
          ))}
        </ul>
      )}
      {avecAction && (
        <div className="mt-auto pt-6">
          <ActionOffre offre={offre} />
        </div>
      )}
    </article>
  );
}
