import type { Metadata } from "next";

import { BoutonDiagnostic } from "@/components/BoutonDiagnostic";
import { EnTetePage } from "@/components/EnTetePage";
import { FormulaireContact } from "@/components/FormulaireContact";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Une question, une demande de devis pour un établissement ? Écrivez à Badiege Society.",
  alternates: { canonical: "/contact" },
};

export default async function PageContact({ searchParams }: { searchParams: Promise<{ sujet?: string | string[] }> }) {
  const { sujet } = await searchParams;
  const sujetInitial = (Array.isArray(sujet) ? sujet[0] : sujet)?.slice(0, 150) ?? "";

  return (
    <>
      <EnTetePage
        surtitre="Contact"
        titre="Parlons de votre projet"
        intro="Une question sur un accompagnement, une demande de devis pour un établissement ? Écrivez-nous."
      />
      <section className="conteneur grid gap-10 py-16 lg:grid-cols-[2fr_1fr]">
        <FormulaireContact sujetInitial={sujetInitial} />
        <aside className="carte self-start bg-accent-clair">
          <h2 className="text-xl font-bold">Envie d&apos;en parler de vive voix ?</h2>
          <p className="mt-3 text-texte-doux">
            Réservez un diagnostic gratuit de 30 minutes pour faire le point sur votre situation.
          </p>
          <BoutonDiagnostic libelle={SITE.ctaDiagnostic} className="mt-6 w-full" />
        </aside>
      </section>
    </>
  );
}
