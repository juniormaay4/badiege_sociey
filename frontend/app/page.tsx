import Image from "next/image";
import Link from "next/link";

import { BandeauDiagnostic } from "@/components/BandeauDiagnostic";
import { BoutonDiagnostic } from "@/components/BoutonDiagnostic";
import { OffreCard } from "@/components/OffreCard";
import { IMAGES } from "@/content/images";
import { POLES } from "@/content/poles";
import { PILIERS, SITE } from "@/content/site";
import { getFondatrice, getOffres, urlMedia } from "@/lib/api";

export default async function Accueil() {
  const [offres, fondatrice] = await Promise.all([getOffres(), getFondatrice()]);
  const offresEnAvant = offres.filter((o) => o.mise_en_avant);
  const portrait = fondatrice?.photo ? { ...IMAGES.fondatrice, src: urlMedia(fondatrice.photo) } : IMAGES.fondatrice;

  return (
    <>
      {/* Accroche */}
      <section className="relative overflow-hidden bg-nuit text-white">
        <Image
          src={IMAGES.hero.src}
          alt=""
          fill
          priority
          unoptimized
          className="object-cover opacity-60"
          sizes="100vw"
        />
        <div className="conteneur relative py-20 sm:py-28 lg:py-36">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Stage · Alternance · Premier emploi · Reprise d&apos;études
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-6xl">{SITE.accroche}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">{SITE.sousAccroche}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <BoutonDiagnostic />
            <Link href="/tarifs" className="btn-clair">
              Voir les tarifs
            </Link>
          </div>
        </div>
      </section>

      {/* Piliers */}
      <section aria-labelledby="titre-piliers" className="conteneur py-20">
        <p className="surtitre">Notre approche</p>
        <h2 id="titre-piliers" className="mt-2 text-3xl font-bold sm:text-4xl">
          Quatre piliers pour avancer avec confiance
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILIERS.map((pilier, i) => (
            <li key={pilier.titre} className="carte">
              <span aria-hidden="true" className="font-titre text-4xl font-extrabold text-accent">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold">{pilier.titre}</h3>
              <p className="mt-2 text-texte-doux">{pilier.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Pôles */}
      <section aria-labelledby="titre-poles" className="bg-white py-20">
        <div className="conteneur">
          <p className="surtitre">Nos accompagnements</p>
          <h2 id="titre-poles" className="mt-2 text-3xl font-bold sm:text-4xl">
            Trois pôles, selon votre situation
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POLES.map((pole) => (
              <article key={pole.pole} className="carte flex flex-col overflow-hidden p-0">
                <Image
                  src={pole.image.src}
                  alt={pole.image.alt}
                  width={pole.image.largeur}
                  height={pole.image.hauteur}
                  unoptimized
                  className="aspect-[3/2] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold">{pole.titre}</h3>
                  <p className="mt-2 flex-1 text-texte-doux">{pole.accroche}</p>
                  <Link
                    href={`/accompagnements#${pole.ancre}`}
                    className="mt-5 font-semibold text-nuit underline underline-offset-4"
                  >
                    Découvrir<span className="sr-only"> le pôle {pole.titre}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Packs mis en avant */}
      {offresEnAvant.length > 0 && (
        <section aria-labelledby="titre-packs" className="conteneur py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="surtitre">Formules</p>
              <h2 id="titre-packs" className="mt-2 text-3xl font-bold sm:text-4xl">
                Nos packs les plus complets
              </h2>
            </div>
            <Link href="/tarifs" className="btn-secondaire">
              Tous les tarifs
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {offresEnAvant.map((offre) => (
              <OffreCard key={offre.slug} offre={offre} />
            ))}
          </div>
        </section>
      )}

      <BandeauDiagnostic />

      {/* Fondatrice */}
      {fondatrice && (
        <section aria-labelledby="titre-fondatrice" className="conteneur grid items-center gap-10 py-20 md:grid-cols-[2fr_3fr]">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.largeur}
            height={portrait.hauteur}
            unoptimized
            className="aspect-[4/5] w-full max-w-sm rounded-carte object-cover"
          />
          <div>
            <p className="surtitre">La fondatrice</p>
            <h2 id="titre-fondatrice" className="mt-2 text-3xl font-bold sm:text-4xl">
              {fondatrice.nom}
            </h2>
            <p className="mt-1 text-texte-doux">{fondatrice.titre}</p>
            {fondatrice.citation && (
              <blockquote className="mt-6 border-l-4 border-accent pl-5 font-titre text-2xl text-nuit">
                « {fondatrice.citation} »
              </blockquote>
            )}
            <Link href="/fondatrice" className="btn-secondaire mt-8">
              Découvrir son parcours
            </Link>
          </div>
        </section>
      )}

      {/* Appel à l'action final */}
      <section className="bg-accent-clair">
        <div className="conteneur py-16 text-center">
          <h2 className="text-3xl font-bold">Prêt à faire le premier pas ?</h2>
          <p className="mx-auto mt-3 max-w-xl text-texte-doux">{SITE.engagement}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <BoutonDiagnostic />
            <Link href="/contact" className="btn-secondaire">
              Poser une question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
