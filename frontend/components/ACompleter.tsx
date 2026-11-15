/** Met en évidence une information légale manquante. Aucune ne doit rester visible à la mise en ligne. */
export function ACompleter({ children }: { children: React.ReactNode }) {
  return <mark className="a-completer">{children}</mark>;
}

/** Affiche une valeur de content/legal.ts, surlignée si elle est encore « [… À COMPLÉTER] ». */
export function Valeur({ texte }: { texte: string }) {
  return texte.includes("COMPLÉTER") ? <ACompleter>{texte}</ACompleter> : <>{texte}</>;
}
