// Source : MeilleurTaux (API baromètre national) — octobre 2026
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: 2.95, moyen: 3.35, haut: 3.45 },
  15: { bas: 3.11, moyen: 3.45, haut: 3.58 },
  20: { bas: 3.21, moyen: 3.6, haut: 3.64 },
  25: { bas: 3.31, moyen: 3.68, haut: 3.73 },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "octobre 2026";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
