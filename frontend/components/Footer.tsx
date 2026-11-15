import Link from "next/link";

import { LIENS_LEGAUX, NAVIGATION, RESEAUX_SOCIAUX, SITE } from "@/content/site";

import { Logo } from "./Logo";

export function Footer() {
  const reseaux = RESEAUX_SOCIAUX.filter((r) => r.url);
  return (
    <footer className="bg-nuit text-white">
      <div className="conteneur grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo clair />
          <p className="mt-4 max-w-xs text-white/80">{SITE.accroche}.</p>
          <p className="mt-2 text-sm text-white/70">Écouter · Orienter · Préparer · Connecter</p>
        </div>
        <nav aria-label="Plan du site">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-accent">Le cabinet</h2>
          <ul className="mt-4 space-y-2">
            {NAVIGATION.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="text-white/85 hover:text-white hover:underline">
                  {lien.libelle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-accent">Informations</h2>
          <ul className="mt-4 space-y-2">
            {LIENS_LEGAUX.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="text-white/85 hover:text-white hover:underline">
                  {lien.libelle}
                </Link>
              </li>
            ))}
          </ul>
          {reseaux.length > 0 && (
            <ul className="mt-6 flex gap-4" aria-label="Réseaux sociaux">
              {reseaux.map((r) => (
                <li key={r.nom}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white hover:underline">
                    {r.nom}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="conteneur py-5 text-sm text-white/70">
          © {new Date().getFullYear()} {SITE.nom}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
