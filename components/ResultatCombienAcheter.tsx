import { ResultatCombienAcheter } from "@/lib/calcul";
import { formatEuro } from "@/lib/format";
import DetailTable from "./DetailTable";

export default function ResultatCombienAcheterView({
  resultat,
}: {
  resultat: ResultatCombienAcheter;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div
        className="bg-white border-[1.5px] border-card-border rounded-[14px] p-6 text-center"
        style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
      >
        <p className="text-5xl font-bold text-primary">
          {formatEuro(resultat.budgetAchatMax)}
        </p>
        <p className="text-sm text-text-secondary mt-3">
          Prix du bien · frais inclus séparément
        </p>
      </div>

      <DetailTable
        rows={[
          ...(resultat.apport > 0
            ? [
                {
                  label: "Apport personnel",
                  value: formatEuro(resultat.apport),
                },
                {
                  label: "Capital emprunté",
                  value: formatEuro(resultat.capitalEmpruntable),
                },
              ]
            : []),
          {
            label: "Mensualité maximale",
            value: formatEuro(resultat.mensualite),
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
          {
            label: "Total des frais",
            value: formatEuro(resultat.fraisTotal),
            bold: true,
          },
          {
            label: "Intérêts sur la durée",
            value: formatEuro(resultat.interets),
            muted: true,
          },
          {
            label: "Coût total",
            value: formatEuro(resultat.coutTotal),
            muted: true,
          },
        ]}
      />
    </div>
  );
}
