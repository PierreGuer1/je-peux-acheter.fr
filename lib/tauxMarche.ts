// Source : MeilleurTaux (API baromètre national) — novembre 2026
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: 3.1, moyen: 3.48, haut: 3.71 },
  15: { bas: 3.35, moyen: 3.59, haut: 3.8 },
  20: { bas: 3.55, moyen: 3.7, haut: 3.87 },
  25: { bas: 3.55, moyen: 3.84, haut: 4.01 },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "novembre 2026";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
