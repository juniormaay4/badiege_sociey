"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { NAVIGATION, SITE } from "@/content/site";

import { BoutonDiagnostic } from "./BoutonDiagnostic";

export function MenuMobile() {
  const [ouvert, setOuvert] = useState(false);
  const fermer = () => setOuvert(false);

  useEffect(() => {
    if (!ouvert) return;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    document.addEventListener("keydown", surTouche);
    return () => document.removeEventListener("keydown", surTouche);
  }, [ouvert]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-bordure text-nuit"
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        onClick={() => setOuvert((v) => !v)}
      >
        <span className="sr-only">{ouvert ? "Fermer le menu" : "Ouvrir le menu"}</span>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {ouvert ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {ouvert && (
        <nav
          id="menu-mobile"
          aria-label="Navigation principale (mobile)"
          className="absolute inset-x-0 top-full border-b border-bordure bg-white shadow-lg"
        >
          <ul className="conteneur flex flex-col py-4" onClick={fermer}>
            {NAVIGATION.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="block py-3 text-lg font-medium text-nuit">
                  {lien.libelle}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <BoutonDiagnostic libelle={SITE.ctaDiagnostic} className="w-full" />
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
