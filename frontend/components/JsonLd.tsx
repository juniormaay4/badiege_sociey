/** Données structurées schema.org. N'y mettre que des informations réelles. */
export function JsonLd({ donnees }: { donnees: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON sérialisé par nos soins ; on neutralise « < » pour éviter toute fermeture de balise.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }}
    />
  );
}
