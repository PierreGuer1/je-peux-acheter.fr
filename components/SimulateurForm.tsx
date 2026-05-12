"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  simulerPeuxAcheter,
  simulerCombienAcheter,
  ResultatPeuxAcheter,
  ResultatCombienAcheter,
} from "@/lib/calcul";
import { NiveauTaux, TAUX_MARCHE, NIVEAU_LABELS, MOIS_MAJ, getTauxMarche } from "@/lib/tauxMarche";
import ResultatPeuxAcheterView from "./ResultatPeuxAcheter";
import ResultatCombienAcheterView from "./ResultatCombienAcheter";

type Mode = "peux-acheter" | "combien-acheter";

type Revenu = {
  id: number;
  montant: string;
  locatif: boolean;
};

function formatNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function parseNumber(formatted: string): number {
  return parseFloat(formatted.replace(/[\s ]/g, "")) || 0;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[12px] uppercase tracking-[0.07em] text-text-secondary font-medium mb-1.5">
      {children}
    </label>
  );
}

function NumericInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const ref = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/[\s ]/g, "");
    if (raw !== "" && !/^\d*$/.test(raw)) return;
    const cursor = e.target.selectionStart ?? 0;
    const prevLen = e.target.value.length;
    const formatted = formatNumber(raw);
    onChange(formatted);
    requestAnimationFrame(() => {
      if (ref.current) {
        const diff = formatted.length - prevLen;
        ref.current.setSelectionRange(cursor + diff, cursor + diff);
      }
    });
  }

  return (
    <input
      ref={ref}
      type="text"
      inputMode="numeric"
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      className="w-full bg-input-bg border border-card-border rounded-lg px-4 py-3 text-text-main placeholder:text-text-disabled focus:outline-none focus:border-primary transition-colors"
    />
  );
}

function DecimalInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <input
      type="text"
      inputMode="decimal"
      value={value}
      onChange={(e) => {
        const v = e.target.value.replace(",", ".");
        if (v !== "" && !/^\d*\.?\d*$/.test(v)) return;
        onChange(v);
      }}
      placeholder={placeholder}
      className="w-full bg-input-bg border border-card-border rounded-lg px-4 py-3 text-text-main placeholder:text-text-disabled focus:outline-none focus:border-primary transition-colors"
    />
  );
}

let nextId = 1;

export default function SimulateurForm({ mode }: { mode: Mode }) {
  const [revenus, setRevenus] = useState<Revenu[]>([
    { id: 0, montant: "", locatif: false },
  ]);
  const [niveau, setNiveau] = useState<NiveauTaux | "personnalise">("moyen");
  const [taux, setTaux] = useState(() => getTauxMarche(20, "moyen").toString());
  const [duree, setDuree] = useState("20");
  const [charges, setCharges] = useState("");
  const [prix, setPrix] = useState("");
  const [apport, setApport] = useState("");
  const [courtage, setCourtage] = useState("");

  const [resultatPeux, setResultatPeux] =
    useState<ResultatPeuxAcheter | null>(null);
  const [resultatCombien, setResultatCombien] =
    useState<ResultatCombienAcheter | null>(null);

  function addRevenu() {
    setRevenus((prev) => [
      ...prev,
      { id: nextId++, montant: "", locatif: false },
    ]);
  }

  function removeRevenu(id: number) {
    setRevenus((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  }

  function updateRevenu(id: number, field: Partial<Revenu>) {
    setRevenus((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...field } : r))
    );
  }

  const revenuTotal = revenus.reduce((sum, r) => {
    const montant = parseNumber(r.montant);
    return sum + (r.locatif ? montant * 0.7 : montant);
  }, 0);

  const compute = useCallback(() => {
    const tauxN = parseFloat(taux) || 0;
    const dureeN = parseInt(duree) || 20;
    const chargesN = parseNumber(charges);

    if (revenuTotal <= 0 || tauxN <= 0) {
      setResultatPeux(null);
      setResultatCombien(null);
      return;
    }

    if (mode === "peux-acheter") {
      const prixN = parseNumber(prix);
      if (prixN <= 0) {
        setResultatPeux(null);
        return;
      }
      setResultatPeux(
        simulerPeuxAcheter({
          prixBien: prixN,
          revenuMensuel: revenuTotal,
          tauxAnnuel: tauxN,
          dureeAns: dureeN,
          chargesEnCours: chargesN,
          apport: parseNumber(apport),
          fraisCourtage: parseNumber(courtage),
        })
      );
    } else {
      setResultatCombien(
        simulerCombienAcheter({
          revenuMensuel: revenuTotal,
          tauxAnnuel: tauxN,
          dureeAns: dureeN,
          chargesEnCours: chargesN,
          apport: parseNumber(apport),
        })
      );
    }
  }, [revenuTotal, taux, duree, charges, prix, apport, courtage, mode]);

  useEffect(() => {
    if (niveau !== "personnalise") {
      setTaux(getTauxMarche(parseInt(duree) || 20, niveau).toString());
    }
  }, [niveau, duree]);

  useEffect(() => {
    compute();
  }, [compute]);

  return (
    <div className="flex flex-col gap-6">
      <div
        className="bg-white border-[1.5px] border-card-border rounded-[14px] p-5 flex flex-col gap-4"
        style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
      >
        {mode === "peux-acheter" && (
          <div>
            <Label>Prix du bien (€)</Label>
            <NumericInput
              value={prix}
              onChange={setPrix}
              placeholder="ex. 280 000"
            />
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="flex items-center gap-1.5 text-[12px] uppercase tracking-[0.07em] text-text-secondary font-medium">
              Revenus mensuels nets imposables (€)
              <span className="relative group">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-text-disabled text-text-disabled text-[10px] font-medium cursor-help leading-none normal-case tracking-normal">i</span>
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1.5 bg-text-main text-white text-[11px] rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity normal-case tracking-normal">
                  Disponible sur votre bulletin de salaire
                </span>
              </span>
            </label>
            <button
              type="button"
              onClick={addRevenu}
              className="flex items-center gap-1 text-[12px] text-primary font-medium hover:underline shrink-0"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="shrink-0"
              >
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 5v6M5 8h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Ajouter
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {revenus.map((r, i) => (
              <div key={r.id}>
                <div className="flex items-center gap-2">
                  <NumericInput
                    value={r.montant}
                    onChange={(v) => updateRevenu(r.id, { montant: v })}
                    placeholder={i === 0 ? "ex. 4 500" : "Montant"}
                  />
                  <label className="flex items-center gap-1.5 cursor-pointer select-none shrink-0">
                    <input
                      type="checkbox"
                      checked={r.locatif}
                      onChange={(e) =>
                        updateRevenu(r.id, { locatif: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-card-border text-primary focus:ring-primary accent-primary"
                    />
                    <span className="text-[11px] text-text-secondary whitespace-nowrap">
                      Locatif
                      {r.locatif && <span className="text-text-disabled"> (70 %)</span>}
                    </span>
                  </label>
                  {revenus.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRevenu(r.id)}
                      className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-text-disabled hover:text-error hover:bg-red-50 transition-colors"
                      aria-label="Supprimer ce revenu"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {revenus.length > 1 && (
            <p className="text-[12px] text-text-secondary mt-2">
              Revenu total retenu :{" "}
              <span className="font-medium text-text-main">
                {formatNumber(Math.round(revenuTotal).toString())} €
              </span>
            </p>
          )}
        </div>

        <div>
          <Label>Durée du prêt</Label>
          <select
            value={duree}
            onChange={(e) => setDuree(e.target.value)}
            className="w-full bg-input-bg border border-card-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary transition-colors"
          >
            <option value="10">10 ans</option>
            <option value="15">15 ans</option>
            <option value="20">20 ans</option>
            <option value="25">25 ans</option>
          </select>
        </div>

        <div>
          <Label>Taux du prêt (%) · hors assurance</Label>
          <div className="flex gap-1.5 mb-2">
            {(["bas", "moyen", "haut"] as NiveauTaux[]).map((n) => {
              const dureeN = parseInt(duree) || 20;
              const t = TAUX_MARCHE[dureeN]?.[n] ?? TAUX_MARCHE[20][n];
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNiveau(n)}
                  className={`flex-1 rounded-lg py-2 px-1 text-center border transition-colors ${
                    niveau === n
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-card-border bg-input-bg text-text-secondary hover:border-primary/40"
                  }`}
                >
                  <span className="block text-[11px] font-medium leading-tight">{NIVEAU_LABELS[n]}</span>
                  <span className="block text-[13px] font-semibold mt-0.5">{t.toFixed(2)} %</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setNiveau(niveau === "personnalise" ? "moyen" : "personnalise")}
              className={`w-10 shrink-0 rounded-lg py-2 flex items-center justify-center border transition-colors ${
                niveau === "personnalise"
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-dashed border-card-border bg-transparent text-text-disabled hover:border-primary/40 hover:text-text-secondary"
              }`}
              title="Taux personnalisé"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M11.5 1.5l3 3-9 9H2.5v-3l9-9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          {niveau === "personnalise" ? (
            <DecimalInput
              value={taux}
              onChange={setTaux}
              placeholder="ex. 3.10"
            />
          ) : (
            <p className="text-[12px] text-text-secondary">
              Taux du marché · {MOIS_MAJ} · source : Meilleurtaux
            </p>
          )}
        </div>

        <div>
          <Label>Charges prêts en cours (€/mois)</Label>
          <NumericInput
            value={charges}
            onChange={setCharges}
            placeholder="0 si aucun"
          />
        </div>

        <div>
          <Label>Apport personnel (€) · optionnel</Label>
          <NumericInput
            value={apport}
            onChange={setApport}
            placeholder="0 si aucun"
          />
        </div>

        {mode === "peux-acheter" && (
          <div>
            <Label>Frais de courtage (€) · optionnel</Label>
            <NumericInput
              value={courtage}
              onChange={setCourtage}
              placeholder="Optionnel"
            />
          </div>
        )}
      </div>

      {mode === "peux-acheter" && resultatPeux && (
        <ResultatPeuxAcheterView resultat={resultatPeux} />
      )}
      {mode === "combien-acheter" && resultatCombien && (
        <ResultatCombienAcheterView resultat={resultatCombien} />
      )}
    </div>
  );
}
