import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Je peux acheter — Simulateur crédit immobilier",
  description:
    "Répondez en 30 secondes : est-ce que je peux acheter ce bien ? Combien puis-je emprunter ? Simulation gratuite, sans inscription.",
  openGraph: {
    title: "Je peux acheter — Simulateur crédit immobilier",
    description:
      "Répondez en 30 secondes : est-ce que je peux acheter ce bien ? Combien puis-je emprunter ? Simulation gratuite, sans inscription.",
    siteName: "je-peux-acheter.fr",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${figtree.className} antialiased`}>
        {children}
        <footer className="py-6 text-center text-[11px] text-text-disabled leading-relaxed">
          Simulation indicative · Règle des 35% (Banque de France) · Hors
          assurance emprunteur
          <br />
          Ne constitue pas un accord de prêt
        </footer>
      </body>
    </html>
  );
}
