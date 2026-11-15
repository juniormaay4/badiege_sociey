import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { FAVICON, IMAGE_OG } from "@/content/images";
import { IDENTITE } from "@/content/legal";
import { SITE } from "@/content/site";
import { SITE_URL } from "@/lib/config";

import "./globals.css";

const policeTexte = DM_Sans({ subsets: ["latin"], variable: "--font-texte", display: "swap" });
const policeTitres = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-titres", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE.nom} : accompagnement des jeunes vers l'emploi et les études`, template: `%s | ${SITE.nom}` },
  description: SITE.description,
  icons: { icon: FAVICON },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.nom,
    images: [{ url: IMAGE_OG, width: 1200, height: 630, alt: SITE.nom }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1b2a4a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${policeTexte.variable} ${policeTitres.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-nuit"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd
          donnees={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.nom,
            url: SITE_URL,
            logo: `${SITE_URL}${FAVICON}`,
            description: SITE.description,
            founder: { "@type": "Person", name: IDENTITE.responsable },
          }}
        />
      </body>
    </html>
  );
}
