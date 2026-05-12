import ModeSelector from "@/components/ModeSelector";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[480px] flex flex-col items-center gap-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-main">
            Je peux acheter ?
          </h1>
          <p className="text-text-secondary mt-2">
            Enfin une réponse simple et rapide
          </p>
        </div>
        <ModeSelector />
      </div>
    </main>
  );
}
