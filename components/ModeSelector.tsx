import Link from "next/link";

const modes = [
  {
    href: "/peux-acheter",
    icon: "🏠",
    title: "Est-ce que je peux l'acheter ?",
    subtitle: "Je connais le bien, je veux savoir si c'est finançable",
  },
  {
    href: "/combien-acheter",
    icon: "💶",
    title: "Qu'est-ce que je peux emprunter ?",
    subtitle: "Je veux connaître mon budget maximum",
  },
];

export default function ModeSelector() {
  return (
    <div className="flex flex-col gap-4 w-full">
      {modes.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          className="bg-white border-[1.5px] border-card-border rounded-[14px] p-6 flex items-start gap-4 transition-colors hover:border-primary"
          style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
        >
          <span className="text-3xl leading-none mt-0.5">{m.icon}</span>
          <div>
            <h2 className="text-lg font-semibold text-text-main">{m.title}</h2>
            <p className="text-sm text-text-secondary mt-1">{m.subtitle}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
