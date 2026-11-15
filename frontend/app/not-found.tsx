import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false } };

export default function PageIntrouvable() {
  return (
    <section className="conteneur flex flex-col items-start py-24">
      <p className="surtitre">Erreur 404</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Cette page n&apos;existe pas (ou plus).</h1>
      <p className="mt-5 max-w-xl text-lg text-texte-doux">
        Aucun parcours n&apos;est définitif, et celui-ci non plus : reprenons depuis l&apos;accueil ou découvrez nos
        accompagnements.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-principal">
          Retour à l&apos;accueil
        </Link>
        <Link href="/accompagnements" className="btn-secondaire">
          Nos accompagnements
        </Link>
      </div>
    </section>
  );
}
