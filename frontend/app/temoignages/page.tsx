import type { Metadata } from "next";

import { BandeauDiagnostic } from "@/components/BandeauDiagnostic";
import { EnTetePage } from "@/components/EnTetePage";
import { TemoignageCard } from "@/components/TemoignageCard";
import { TEXTES_TEMOIGNAGES } from "@/content/site";
import { getTemoignages } from "@/lib/api";

export const metadata: Metadata = {
  title: "Témoignages",
  description: "Les témoignages des jeunes accompagnés par Badiege Society, publiés avec leur accord.",
  alternates: { canonical: "/temoignages" },
};

export default async function PageTemoignages() {
  const temoignages = await getTemoignages();
  const contientExemples = temoignages.some((t) => t.est_exemple);

  return (
    <>
      <EnTetePage surtitre="Témoignages" titre={TEXTES_TEMOIGNAGES.titre} intro={TEXTES_TEMOIGNAGES.intro} />
      <section className="conteneur py-16">
        {contientExemples && (
          <p className="mb-8 rounded-xl border border-yellow-300 bg-yellow-50 px-5 py-4 text-yellow-900">
            {TEXTES_TEMOIGNAGES.avertissementExemples}
          </p>
        )}
        {temoignages.length === 0 ? (
          <p className="carte text-center text-texte-doux">{TEXTES_TEMOIGNAGES.aucun}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {temoignages.map((t) => (
              <TemoignageCard key={t.id} temoignage={t} />
            ))}
          </div>
        )}
      </section>
      <BandeauDiagnostic />
    </>
  );
}
