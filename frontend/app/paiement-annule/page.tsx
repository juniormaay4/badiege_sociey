import type { Metadata } from "next";
import Link from "next/link";

import { BoutonDiagnostic } from "@/components/BoutonDiagnostic";

export const metadata: Metadata = { title: "Paiement annulé", robots: { index: false, follow: false } };

export default function PagePaiementAnnule() {
  return (
    <section className="conteneur max-w-3xl py-20">
      <div className="carte">
        <h1 className="text-3xl font-bold">Paiement annulé</h1>
        <p className="mt-4 text-lg leading-relaxed">
          Votre paiement n&apos;a pas été effectué et aucun montant n&apos;a été débité. Vous pouvez reprendre votre
          souscription quand vous le souhaitez, ou réserver d&apos;abord un diagnostic gratuit pour choisir la formule
          adaptée.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/tarifs" className="btn-principal">
            Revenir aux tarifs
          </Link>
          <BoutonDiagnostic variante="secondaire" />
        </div>
      </div>
    </section>
  );
}
