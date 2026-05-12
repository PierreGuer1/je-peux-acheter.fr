#!/usr/bin/env node
// Récupère les taux immobiliers depuis l'API MeilleurTaux et met à jour lib/tauxMarche.ts

import { writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TAUX_FILE = resolve(__dirname, "../lib/tauxMarche.ts");

const API_URL =
  "https://www.meilleurtaux.com/ajax_requete/ajax_barometre.php?z=national";

const MOIS_FR = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

const DUREES = [10, 15, 20, 25];

async function fetchTaux() {
  const res = await fetch(API_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Referer:
        "https://www.meilleurtaux.com/credit-immobilier/barometre-des-taux.html",
      "X-Requested-With": "XMLHttpRequest",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data.res || !data.res[0]) throw new Error("Réponse API vide ou invalide");
  return data.res[0];
}

function extractTaux(apiData) {
  const taux = {};
  for (const duree of DUREES) {
    taux[duree] = {
      bas: parseFloat(apiData[`e${duree}f`]),
      moyen: parseFloat(apiData[`b${duree}f`]),
      haut: parseFloat(apiData[`m${duree}f`]),
    };
  }
  return taux;
}

function validate(taux) {
  const errors = [];
  for (const duree of DUREES) {
    const t = taux[duree];
    for (const [niveau, val] of Object.entries(t)) {
      if (isNaN(val)) errors.push(`${niveau} ${duree} ans: valeur non numérique`);
      else if (val < 1 || val > 8) errors.push(`${niveau} ${duree} ans hors limites: ${val}%`);
    }
    if (t.bas > t.moyen || t.moyen > t.haut) {
      errors.push(`Ordre incohérent ${duree} ans: ${t.bas} / ${t.moyen} / ${t.haut}`);
    }
  }
  return errors;
}

function generateFile(taux, moisMaj) {
  return `// Source : MeilleurTaux (API baromètre national) — ${moisMaj}
// Mis à jour automatiquement par scripts/update-taux.mjs
export type NiveauTaux = "bas" | "moyen" | "haut";

export const TAUX_MARCHE: Record<number, Record<NiveauTaux, number>> = {
  10: { bas: ${taux[10].bas}, moyen: ${taux[10].moyen}, haut: ${taux[10].haut} },
  15: { bas: ${taux[15].bas}, moyen: ${taux[15].moyen}, haut: ${taux[15].haut} },
  20: { bas: ${taux[20].bas}, moyen: ${taux[20].moyen}, haut: ${taux[20].haut} },
  25: { bas: ${taux[25].bas}, moyen: ${taux[25].moyen}, haut: ${taux[25].haut} },
};

export const NIVEAU_LABELS: Record<NiveauTaux, string> = {
  bas: "Excellent profil",
  moyen: "Taux moyen",
  haut: "Taux élevé",
};

export const MOIS_MAJ = "${moisMaj}";

export function getTauxMarche(dureeAns: number, niveau: NiveauTaux): number {
  return TAUX_MARCHE[dureeAns]?.[niveau] ?? TAUX_MARCHE[20][niveau];
}
`;
}

async function main() {
  console.log("Récupération des taux depuis MeilleurTaux...");

  const apiData = await fetchTaux();
  console.log(`Date des données: ${apiData.date}`);

  const taux = extractTaux(apiData);
  console.log("Taux extraits:", JSON.stringify(taux, null, 2));

  const errors = validate(taux);
  if (errors.length > 0) {
    console.error("Validation échouée:");
    errors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }

  const now = new Date();
  const moisMaj = `${MOIS_FR[now.getMonth()]} ${now.getFullYear()}`;

  writeFileSync(TAUX_FILE, generateFile(taux, moisMaj), "utf-8");
  console.log(`Fichier mis à jour: ${TAUX_FILE}`);
  console.log(`Mois: ${moisMaj}`);
}

main().catch((err) => {
  console.error("Erreur:", err.message);
  process.exit(1);
});
