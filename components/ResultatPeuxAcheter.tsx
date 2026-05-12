import { ResultatPeuxAcheter } from "@/lib/calcul";
import { formatEuro, formatPct } from "@/lib/format";
import DetailTable from "./DetailTable";

export default function ResultatPeuxAcheterView({
  resultat,
}: {
  resultat: ResultatPeuxAcheter;
}) {
  const { peutAcheter } = resultat;

  return (
    <div className="flex flex-col gap-4">
      <div
        className="bg-white border-[1.5px] border-card-border rounded-[14px] p-6 text-center"
        style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
      >
        <p
          className={`text-5xl font-bold ${
            peutAcheter ? "text-success" : "text-error"
          }`}
        >
          {peutAcheter ? "Oui ✓" : "Non ✗"}
        </p>
        <p className="text-sm text-text-secondary mt-3">
          {peutAcheter
            ? `Taux d'endettement : ${formatPct(resultat.tauxEndettement)}`
            : `Il vous manque ${formatEuro(resultat.manque)}`}
        </p>
      </div>

      <DetailTable
        rows={[
          {
            label: "Prix du bien",
            value: formatEuro(resultat.prixBien),
          },
          {
            label: "Frais de notaire (8 %)",
            value: formatEuro(resultat.fraisNotaire),
          },
          {
            label: "Frais de garantie (1 %)",
            value: formatEuro(resultat.fraisGarantie),
          },
          {
            label: "Frais de dossier",
            value: formatEuro(resultat.fraisDossier),
          },
          ...(resultat.fraisCourtage > 0
            ? [
                {
                  label: "Frais de courtage",
                  value: formatEuro(resultat.fraisCourtage),
                },
              ]
            : []),
          {
            label: "Total du projet",
            value: formatEuro(resultat.totalProjet),
            bold: true,
          },
          ...(resultat.apport > 0
            ? [
                {
                  label: "Apport personnel",
                  value: `- ${formatEuro(resultat.apport)}`,
                },
                {
                  label: "Reste à emprunter",
                  value: formatEuro(resultat.capitalNecessaire),
                  bold: true,
                },
              ]
            : []),
          {
            label: "Mensualité",
            value: formatEuro(resultat.mensualite),
          },
          {
            label: "Taux d'endettement",
            value: formatPct(resultat.tauxEndettement),
          },
          {
            label: "Intérêts sur la durée",
            value: formatEuro(resultat.interets),
            muted: true,
          },
          {
            label: "Coût total de l'opération",
            value: formatEuro(resultat.coutTotal),
            muted: true,
          },
        ]}
      />
    </div>
  );
}
