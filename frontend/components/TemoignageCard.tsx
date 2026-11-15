import { TEXTES_TEMOIGNAGES } from "@/content/site";
import type { Temoignage } from "@/lib/types";

export function TemoignageCard({ temoignage }: { temoignage: Temoignage }) {
  return (
    <figure className="carte flex h-full flex-col">
      {temoignage.est_exemple && (
        <p className="mb-4 self-start rounded-full border border-yellow-400 bg-yellow-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-900">
          {TEXTES_TEMOIGNAGES.badgeExemple}
        </p>
      )}
      <blockquote className="flex-1 text-lg leading-relaxed">« {temoignage.texte} »</blockquote>
      <figcaption className="mt-5 border-t border-bordure pt-4">
        <span className="font-semibold text-nuit">{temoignage.prenom}</span>
        <span className="text-texte-doux"> · {temoignage.contexte}</span>
      </figcaption>
    </figure>
  );
}
