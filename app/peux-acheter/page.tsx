import Link from "next/link";
import SimulateurForm from "@/components/SimulateurForm";

export const metadata = {
  title: "Est-ce que je peux l'acheter ? — je peux acheter",
  description:
    "Entrez le prix du bien et vos revenus : découvrez en 30 secondes si votre projet immobilier est finançable.",
};

export default function PeuxAcheterPage() {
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
            🏠 Est-ce que je peux l&apos;acheter ?
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Entrez les informations du bien et vos revenus.
          </p>
        </div>
        <SimulateurForm mode="peux-acheter" />
      </div>
    </main>
  );
}
