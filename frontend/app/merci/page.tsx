import type { Metadata } from "next";
import Link from "next/link";

import { StatutCommande } from "@/components/StatutCommande";

export const metadata: Metadata = { title: "Merci", robots: { index: false, follow: false } };

export default async function PageMerci({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id: sessionId } = await searchParams;

  return (
    <section className="conteneur max-w-3xl py-20">
      {sessionId ? (
        <StatutCommande sessionId={sessionId} />
      ) : (
        <div className="carte">
          <h1 className="text-3xl font-bold">Merci !</h1>
          <p className="mt-4 text-lg">
            Si vous venez de régler une commande, vous recevrez un e-mail de confirmation dès que le paiement sera validé.
          </p>
          <Link href="/" className="btn-principal mt-8">
            Retour à l&apos;accueil
          </Link>
        </div>
      )}
    </section>
  );
}
