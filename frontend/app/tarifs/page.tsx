import type { Metadata } from "next";

import { EnTetePage } from "@/components/EnTetePage";
import { OffreCard } from "@/components/OffreCard";
import { SITE, TEXTES_TARIFS } from "@/content/site";
import { getOffres } from "@/lib/api";
import { FRANCHISE_TVA, MENTION_TVA } from "@/lib/config";
import type { Categorie, Offre } from "@/lib/types";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Packs d'accompagnement, prestations individuelles (CV, lettre, LinkedIn, entretien) et offres pour les " +
    "établissements. Souscription et paiement en ligne sécurisé.",
  alternates: { canonical: "/tarifs" },
};

const SECTIONS: { categorie: Categorie; titre: string; intro: string }[] = [
  {
    categorie: "pack",
    titre: "Les packs",
    intro: "Un accompagnement complet autour d'un objectif, avec ou sans séances de suivi.",
  },
  {
    categorie: "prestation",
    titre: "Les prestations individuelles",
    intro: "Pour un besoin précis, à la carte.",
  },
  {
    categorie: "partenaire",
    titre: "Établissements et partenaires",
    intro: "Ateliers collectifs et interventions construits avec vous, sur devis.",
  },
];

export default async function PageTarifs() {
  const offres = await getOffres();
  const parCategorie = (c: Categorie): Offre[] => offres.filter((o) => o.categorie === c);

  return (
    <>
      <EnTetePage surtitre="Tarifs" titre="Des formules claires, adaptées à chaque étape" intro={TEXTES_TARIFS.intro} />

      <div className="conteneur py-12">
        <p className="text-sm text-texte-doux">
          {TEXTES_TARIFS.mentionLancement}
          {FRANCHISE_TVA && ` ${MENTION_TVA}.`}
        </p>

        {offres.length === 0 && (
          <p role="status" className="carte mt-8">
            Les tarifs sont momentanément indisponibles. Merci de réessayer dans quelques instants ou de nous contacter.
          </p>
        )}

        {SECTIONS.map((section) => {
          const liste = parCategorie(section.categorie);
          if (liste.length === 0) return null;
          return (
            <section key={section.categorie} aria-labelledby={`titre-${section.categorie}`} className="mt-14">
              <h2 id={`titre-${section.categorie}`} className="text-3xl font-bold">
                {section.titre}
              </h2>
              <p className="mt-2 text-texte-doux">{section.intro}</p>
              <div
                className={`mt-8 grid gap-6 ${
                  section.categorie === "pack" ? "md:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {liste.map((offre) => (
                  <OffreCard key={offre.slug} offre={offre} />
                ))}
              </div>
            </section>
          );
        })}

        <p className="carte mt-16 text-center text-texte-doux">{SITE.engagement}</p>
      </div>
    </>
  );
}
