import Link from "next/link";
import SimulateurForm from "@/components/SimulateurForm";

export const metadata = {
  title: "Qu'est-ce que je peux emprunter ? — je peux acheter",
  description:
    "Découvrez votre budget immobilier maximum en 30 secondes, en fonction de vos revenus et de votre situation.",
};

export default function CombienAcheterPage() {
  return (
    <main className="min-h-[calc(100vh-80px)] flex justify-center px-4 py-8">
      <div className="w-full max-w-[480px] flex flex-col gap-6">
        <div>
          <Link
            href="/"
            className="text-sm text-text-secondary hover:text-primary transition-colors"
          >
            ← Retour
          </Link>
          <h1 className="text-2xl font-bold text-text-main mt-2">
            💶 Qu&apos;est-ce que je peux emprunter ?
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Entrez vos revenus pour connaître votre budget maximum.
          </p>
        </div>
        <SimulateurForm mode="combien-acheter" />
      </div>
    </main>
  );
}
