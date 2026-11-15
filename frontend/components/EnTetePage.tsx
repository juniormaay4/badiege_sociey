/** Bandeau de titre commun aux pages intérieures. */
export function EnTetePage({ surtitre, titre, intro }: { surtitre?: string; titre: string; intro?: string }) {
  return (
    <section className="border-b border-bordure bg-white">
      <div className="conteneur py-12 sm:py-16">
        {surtitre && <p className="surtitre">{surtitre}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold sm:text-5xl">{titre}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-texte-doux">{intro}</p>}
      </div>
    </section>
  );
}
