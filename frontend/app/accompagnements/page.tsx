import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BandeauDiagnostic } from "@/components/BandeauDiagnostic";
import { EnTetePage } from "@/components/EnTetePage";
import { POLES } from "@/content/poles";
import { SITE } from "@/content/site";
import { getOffres } from "@/lib/api";
import { formaterPrixOffre } from "@/lib/format";

export const metadata: Metadata = {
  title: "Accompagnements",
  description:
    "Stage, alternance et apprentissage ; premier emploi ; reprise d'études et formation : trois pôles " +
    "d'accompagnement personnalisé pour les jeunes.",
  alternates: { canonical: "/accompagnements" },
};

export default async function PageAccompagnements() {
  const offres = await getOffres();

  return (
    <>
      <EnTetePage
        surtitre="Accompagnements"
        titre="Un accompagnement adapté à votre étape"
        intro="Chaque pôle part de votre situation. Le diagnostic gratuit permet de choisir ensemble le bon point de départ."
      />

      {POLES.map((pole, index) => {
        const offresDuPole = offres.filter((o) => o.pole === pole.pole && o.categorie !== "partenaire");
        return (
          <section
            key={pole.pole}
            id={pole.ancre}
            aria-labelledby={`titre-${pole.ancre}`}
            className={`scroll-mt-24 py-16 ${index % 2 === 1 ? "bg-white" : ""}`}
          >
            <div className="conteneur grid items-start gap-10 lg:grid-cols-2">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="surtitre">Pôle {index + 1}</p>
                <h2 id={`titre-${pole.ancre}`} className="mt-2 text-3xl font-bold">
                  {pole.titre}
                </h2>
                <p className="mt-3 text-lg">{pole.accroche}</p>
                <p className="mt-4">
                  <strong className="text-nuit">Pour qui ?</strong> {pole.pourQui}
                </p>
                <h3 className="mt-6 text-lg font-semibold">Ce que nous travaillons ensemble</h3>
                <ul className="mt-3 list-disc space-y-1 pl-6">
                  {pole.travaille.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {offresDuPole.length > 0 && (
                  <>
                    <h3 className="mt-8 text-lg font-semibold">Formules associées</h3>
                    <ul className="mt-3 divide-y divide-bordure rounded-carte border border-bordure bg-white">
                      {offresDuPole.map((o) => (
                        <li key={o.slug} className="flex items-center justify-between gap-4 px-5 py-3">
                          <span>{o.nom}</span>
                          <span className="font-semibold text-nuit whitespace-nowrap">{formaterPrixOffre(o)}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/tarifs" className="btn-secondaire mt-6">
                      Voir les tarifs et souscrire
                    </Link>
                  </>
                )}
              </div>
              <Image
                src={pole.image.src}
                alt={pole.image.alt}
                width={pole.image.largeur}
                height={pole.image.hauteur}
                unoptimized
                className="aspect-[3/2] w-full rounded-carte object-cover"
              />
            </div>
          </section>
        );
      })}

      <section className="conteneur py-12">
        <p className="carte text-center text-texte-doux">{SITE.engagement}</p>
      </section>
      <BandeauDiagnostic />
    </>
  );
}
