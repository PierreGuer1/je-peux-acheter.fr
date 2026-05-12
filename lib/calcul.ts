export const FRAIS_DOSSIER = 900;
export const TAUX_NOTAIRE = 0.08;
export const TAUX_GARANTIE = 0.01;
export const TAUX_ENDETTEMENT_MAX = 0.35;
export const TAUX_REVENU_LOCATIF = 0.7;

export type ResultatPeuxAcheter = {
  peutAcheter: boolean;
  prixBien: number;
  mensualite: number;
  tauxEndettement: number;
  capitalNecessaire: number;
  capitalEmpruntable: number;
  apport: number;
  manque: number;
  fraisNotaire: number;
  fraisGarantie: number;
  fraisDossier: number;
  fraisCourtage: number;
  totalProjet: number;
  coutTotal: number;
  interets: number;
};

export type ResultatCombienAcheter = {
  budgetAchatMax: number;
  capitalEmpruntable: number;
  apport: number;
  mensualite: number;
  fraisNotaire: number;
  fraisGarantie: number;
  fraisDossier: number;
  fraisTotal: number;
  coutTotal: number;
  interets: number;
};

// Mensualité d'un prêt amortissable : M = C × t / (1 - (1+t)^-n)
export function calculMensualite(
  capital: number,
  tauxAnnuel: number,
  dureeAns: number
): number {
  if (capital <= 0 || dureeAns <= 0) return 0;
  if (tauxAnnuel <= 0) return capital / (dureeAns * 12);
  const t = tauxAnnuel / 100 / 12;
  const n = dureeAns * 12;
  return (capital * t) / (1 - Math.pow(1 + t, -n));
}

// Capital maximum empruntable pour une mensualité donnée (formule inverse)
export function capitalMax(
  mensualiteMax: number,
  tauxAnnuel: number,
  dureeAns: number
): number {
  if (mensualiteMax <= 0 || dureeAns <= 0) return 0;
  if (tauxAnnuel <= 0) return mensualiteMax * dureeAns * 12;
  const t = tauxAnnuel / 100 / 12;
  const n = dureeAns * 12;
  return (mensualiteMax * (1 - Math.pow(1 + t, -n))) / t;
}

export function simulerPeuxAcheter(params: {
  prixBien: number;
  revenuMensuel: number;
  tauxAnnuel: number;
  dureeAns: number;
  chargesEnCours: number;
  apport?: number;
  fraisCourtage?: number;
}): ResultatPeuxAcheter {
  const {
    prixBien,
    revenuMensuel,
    tauxAnnuel,
    dureeAns,
    chargesEnCours,
    apport = 0,
    fraisCourtage = 0,
  } = params;

  const fraisNotaire = prixBien * TAUX_NOTAIRE;
  const fraisGarantie = prixBien * TAUX_GARANTIE;
  const fraisDossier = FRAIS_DOSSIER;
  const totalProjet = prixBien + fraisNotaire + fraisGarantie + fraisDossier + fraisCourtage;

  const mensualiteMax = revenuMensuel * TAUX_ENDETTEMENT_MAX - chargesEnCours;
  const capitalEmpruntable = capitalMax(mensualiteMax, tauxAnnuel, dureeAns);

  const capitalNecessaire = Math.max(0, totalProjet - apport);
  const mensualite = calculMensualite(capitalNecessaire, tauxAnnuel, dureeAns);
  const tauxEndettement =
    revenuMensuel > 0 ? ((mensualite + chargesEnCours) / revenuMensuel) * 100 : 0;

  const peutAcheter = capitalEmpruntable >= capitalNecessaire;
  const manque = peutAcheter ? 0 : capitalNecessaire - capitalEmpruntable;

  const coutTotal = mensualite * dureeAns * 12;
  const interets = coutTotal - capitalNecessaire;

  return {
    peutAcheter,
    prixBien,
    mensualite,
    tauxEndettement,
    capitalNecessaire,
    capitalEmpruntable,
    apport,
    manque,
    fraisNotaire,
    fraisGarantie,
    fraisDossier,
    fraisCourtage,
    totalProjet,
    coutTotal,
    interets,
  };
}

export function simulerCombienAcheter(params: {
  revenuMensuel: number;
  tauxAnnuel: number;
  dureeAns: number;
  chargesEnCours: number;
  apport?: number;
}): ResultatCombienAcheter {
  const { revenuMensuel, tauxAnnuel, dureeAns, chargesEnCours, apport = 0 } = params;

  const mensualiteMax = revenuMensuel * TAUX_ENDETTEMENT_MAX - chargesEnCours;
  const mensualite = Math.max(0, mensualiteMax);
  const capitalEmpruntable = capitalMax(mensualite, tauxAnnuel, dureeAns);

  // prix = (capital + apport - frais_dossier) / (1 + taux_notaire + taux_garantie)
  const budgetAchatMax = Math.max(0, (capitalEmpruntable + apport - FRAIS_DOSSIER) / (1 + TAUX_NOTAIRE + TAUX_GARANTIE));
  const fraisNotaire = budgetAchatMax * TAUX_NOTAIRE;
  const fraisGarantie = budgetAchatMax * TAUX_GARANTIE;
  const fraisDossier = FRAIS_DOSSIER;
  const fraisTotal = fraisNotaire + fraisGarantie + fraisDossier;

  const coutTotal = mensualite * dureeAns * 12;
  const interets = coutTotal - capitalEmpruntable;

  return {
    budgetAchatMax,
    capitalEmpruntable,
    apport,
    mensualite,
    fraisNotaire,
    fraisGarantie,
    fraisDossier,
    fraisTotal,
    coutTotal,
    interets,
  };
}
