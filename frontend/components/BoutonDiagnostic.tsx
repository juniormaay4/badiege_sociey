import Link from "next/link";

import { SITE } from "@/content/site";
import { RESERVATION_EXTERNE, URL_RESERVATION } from "@/lib/config";

type Variante = "principal" | "secondaire" | "clair";

/** Mène à l'agenda externe (NEXT_PUBLIC_BOOKING_URL) ou, à défaut, au formulaire de contact. */
export function BoutonDiagnostic({
  libelle = SITE.ctaDiagnostic,
  variante = "principal",
  className = "",
}: {
  libelle?: string;
  variante?: Variante;
  className?: string;
}) {
  const classes = `btn-${variante} ${className}`;
  if (RESERVATION_EXTERNE) {
    return (
      <a href={URL_RESERVATION} target="_blank" rel="noopener noreferrer" className={classes}>
        {libelle}
        <span className="sr-only"> (ouvre l&apos;agenda dans un nouvel onglet)</span>
      </a>
    );
  }
  return (
    <Link href={URL_RESERVATION} className={classes}>
      {libelle}
    </Link>
  );
}
