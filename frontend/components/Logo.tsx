// Logo PROVISOIRE (logotype texte). À remplacer par un SVG quand l'identité sera finalisée.

export function Logo({ clair = false }: { clair?: boolean }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 leading-none ${clair ? "text-white" : "text-nuit"}`}>
      <span className="font-titre text-2xl font-extrabold tracking-[0.08em]">BADIEGE</span>
      <span className={`font-sans text-lg font-light ${clair ? "text-accent" : "text-accent-fonce"}`}>society</span>
    </span>
  );
}
