import { SITE, TEXTES_DIAGNOSTIC } from "@/content/site";

import { BoutonDiagnostic } from "./BoutonDiagnostic";

export function BandeauDiagnostic() {
  return (
    <section aria-labelledby="bandeau-diagnostic" className="bg-nuit text-white">
      <div className="conteneur flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{TEXTES_DIAGNOSTIC.surtitre}</p>
          <h2 id="bandeau-diagnostic" className="mt-2 text-3xl font-bold text-white">
            {TEXTES_DIAGNOSTIC.titre}
          </h2>
          <p className="mt-3 text-white/85">{TEXTES_DIAGNOSTIC.texte}</p>
        </div>
        <BoutonDiagnostic libelle={SITE.ctaDiagnostic} />
      </div>
    </section>
  );
}
