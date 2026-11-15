import Link from "next/link";

import { NAVIGATION, SITE } from "@/content/site";

import { BoutonDiagnostic } from "./BoutonDiagnostic";
import { Logo } from "./Logo";
import { MenuMobile } from "./MenuMobile";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-bordure bg-white/95 backdrop-blur">
      <div className="conteneur flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" aria-label={`${SITE.nom}, retour à l'accueil`}>
          <Logo />
        </Link>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAVIGATION.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="font-medium text-texte hover:text-nuit hover:underline">
                  {lien.libelle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <BoutonDiagnostic libelle={SITE.ctaDiagnosticCourt} className="hidden sm:inline-flex" />
          <MenuMobile />
        </div>
      </div>
    </header>
  );
}
