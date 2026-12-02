// Source : MeilleurTaux (API baromètre national) — décembre 2026
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: 3.1, moyen: 3.52, haut: 3.7 },
  15: { bas: 3.35, moyen: 3.65, haut: 3.85 },
  20: { bas: 3.45, moyen: 3.79, haut: 3.95 },
  25: { bas: 3.55, moyen: 3.89, haut: 4.07 },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "décembre 2026";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
