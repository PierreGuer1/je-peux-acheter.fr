// Source : MeilleurTaux (API baromètre national) — juillet 2026
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: 2.7, moyen: 3.2, haut: 3.33 },
  15: { bas: 2.9, moyen: 3.28, haut: 3.5 },
  20: { bas: 3.05, moyen: 3.4, haut: 3.6 },
  25: { bas: 3.2, moyen: 3.49, haut: 3.7 },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "juillet 2026";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
