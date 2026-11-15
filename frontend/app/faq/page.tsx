import type { Metadata } from "next";
import Link from "next/link";

import { EnTetePage } from "@/components/EnTetePage";
import { JsonLd } from "@/components/JsonLd";
import { getFaq } from "@/lib/api";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "Diagnostic gratuit, packs, paiement, engagement du cabinet : les réponses à vos questions.",
  alternates: { canonical: "/faq" },
};

export default async function PageFaq() {
  const questions = await getFaq();

  return (
    <>
      <EnTetePage surtitre="FAQ" titre="Questions fréquentes" />
      <section className="conteneur max-w-3xl py-16">
        {questions.length === 0 ? (
          <p className="carte">Les questions fréquentes seront bientôt disponibles.</p>
        ) : (
          <div className="space-y-4">
            {questions.map((q) => (
              <details key={q.id} className="carte group p-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg font-semibold text-nuit">
                  {q.question}
                  <span aria-hidden="true" className="text-2xl text-accent-fonce transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed whitespace-pre-line text-texte">{q.reponse}</p>
              </details>
            ))}
          </div>
        )}
        <p className="mt-12 text-center">
          Vous ne trouvez pas votre réponse ?{" "}
          <Link href="/contact" className="font-semibold text-nuit underline">
            Écrivez-nous
          </Link>
          .
        </p>
      </section>
      {questions.length > 0 && (
        <JsonLd
          donnees={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: questions.map((q) => ({
              "@type": "Question",
              name: q.question,
              acceptedAnswer: { "@type": "Answer", text: q.reponse },
            })),
          }}
        />
      )}
    </>
  );
}
