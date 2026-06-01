// Source : MeilleurTaux (API baromètre national) — juin 2026
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: 2.7, moyen: 3.18, haut: 3.31 },
  15: { bas: 2.9, moyen: 3.24, haut: 3.52 },
  20: { bas: 3.05, moyen: 3.39, haut: 3.59 },
  25: { bas: 3.2, moyen: 3.44, haut: 3.7 },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "juin 2026";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
