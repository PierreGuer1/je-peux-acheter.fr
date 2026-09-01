// Source : MeilleurTaux (API baromètre national) — septembre 2026
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: 2.77, moyen: 3.2, haut: 3.46 },
  15: { bas: 3, moyen: 3.4, haut: 3.58 },
  20: { bas: 3.1, moyen: 3.5, haut: 3.62 },
  25: { bas: 3.2, moyen: 3.6, haut: 3.74 },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "septembre 2026";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
