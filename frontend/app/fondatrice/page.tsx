import type { Metadata } from "next";
import Image from "next/image";

import { BandeauDiagnostic } from "@/components/BandeauDiagnostic";
import { EnTetePage } from "@/components/EnTetePage";
import { IMAGES } from "@/content/images";
import { getFondatrice, urlMedia } from "@/lib/api";

export const metadata: Metadata = {
  title: "La fondatrice",
  description: "Gracia Ballossath, diplômée en Ressources Humaines, a fondé Badiege Society pour accompagner les jeunes.",
  alternates: { canonical: "/fondatrice" },
};

export default async function PageFondatrice() {
  const fondatrice = await getFondatrice();

  if (!fondatrice) {
    return <EnTetePage surtitre="La fondatrice" titre="Présentation à venir" />;
  }

  const portrait = fondatrice.photo ? { ...IMAGES.fondatrice, src: urlMedia(fondatrice.photo) } : IMAGES.fondatrice;

  return (
    <>
      <EnTetePage surtitre="La fondatrice" titre={fondatrice.nom} intro={fondatrice.titre} />
      <section className="conteneur grid gap-12 py-16 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.largeur}
            height={portrait.hauteur}
            unoptimized
            priority
            className="aspect-[4/5] w-full max-w-sm rounded-carte object-cover"
          />
          {fondatrice.citation && (
            <blockquote className="mt-8 border-l-4 border-accent pl-5 font-titre text-2xl leading-snug text-nuit">
              « {fondatrice.citation} »
            </blockquote>
          )}
        </div>
        {/* HTML produit par Django à partir du Markdown, avec le HTML saisi échappé au préalable. */}
        <div className="texte-riche" dangerouslySetInnerHTML={{ __html: fondatrice.texte_html }} />
      </section>
      <BandeauDiagnostic />
    </>
  );
}
