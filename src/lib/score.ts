import type { BlockingFlag, ScoreCriterion } from "./types";

export const SCORE_CRITERIA: ScoreCriterion[] = [
  {
    id: "historique",
    label: "Historique et factures",
    weight: 15,
    description: "Carnet d’entretien, factures, cohérence kilométrique.",
  },
  {
    id: "demarrage",
    label: "Démarrage à froid",
    weight: 15,
    description: "Bruits, fumée, rattling, stabilité du ralenti.",
  },
  {
    id: "diagnostic",
    label: "Diagnostic électronique",
    weight: 15,
    description: "Lecture OBD / ISTA, codes actifs et historiques.",
  },
  {
    id: "fuites",
    label: "Fuites et refroidissement",
    weight: 10,
    description: "Huile, liquide de refroidissement, vase d’expansion.",
  },
  {
    id: "transmission",
    label: "Transmission",
    weight: 10,
    description: "Embrayage, convertisseur, différentiel, xDrive.",
  },
  {
    id: "chassis",
    label: "Châssis et corrosion",
    weight: 10,
    description: "Silentblocs, bras, longerons, passages de roue.",
  },
  {
    id: "freins",
    label: "Freins, pneus et trains",
    weight: 8,
    description: "Usure homogène, géométrie, bruits anormaux.",
  },
  {
    id: "carrosserie",
    label: "Carrosserie et accidents",
    weight: 7,
    description: "Épaisseur peinture, alignements, airbags.",
  },
  {
    id: "electronique",
    label: "Électronique et confort",
    weight: 5,
    description: "iDrive, capteurs, clim, modules confort.",
  },
  {
    id: "prix",
    label: "Cohérence du prix",
    weight: 5,
    description: "Prix marché vs état, équipements et historique.",
  },
];

export const BLOCKING_FLAGS: BlockingFlag[] = [
  { id: "vin", label: "VIN incohérent" },
  { id: "surchauffe", label: "Surchauffe" },
  { id: "distribution", label: "Bruit de distribution" },
  { id: "huile", label: "Défaut de pression d’huile" },
  { id: "corrosion", label: "Corrosion structurelle" },
  { id: "chassis", label: "Fissure du châssis" },
  { id: "boite", label: "Boîte qui patine" },
  { id: "airbags", label: "Airbags / structure accidentée mal réparée" },
];

export type ScoreInput = {
  scores: Record<string, number>;
  blockingFlags: string[];
};

export type ScoreResult = {
  total: number;
  weightedSum: number;
  maxWeight: number;
  verdict: string;
  tone: "success" | "warning" | "danger" | "neutral";
  blocked: boolean;
  blockingLabels: string[];
  breakdown: Array<{
    id: string;
    label: string;
    weight: number;
    score: number;
    contribution: number;
  }>;
};

export function computePurchaseScore(input: ScoreInput): ScoreResult {
  const breakdown = SCORE_CRITERIA.map((criterion) => {
    const raw = Math.min(100, Math.max(0, input.scores[criterion.id] ?? 0));
    return {
      id: criterion.id,
      label: criterion.label,
      weight: criterion.weight,
      score: raw,
      contribution: (raw * criterion.weight) / 100,
    };
  });

  const weightedSum = breakdown.reduce((sum, item) => sum + item.contribution, 0);
  const maxWeight = SCORE_CRITERIA.reduce((sum, item) => sum + item.weight, 0);
  const total = Math.round((weightedSum / maxWeight) * 100);

  const blockingLabels = BLOCKING_FLAGS.filter((flag) =>
    input.blockingFlags.includes(flag.id),
  ).map((flag) => flag.label);

  const blocked = blockingLabels.length > 0;

  let verdict: string;
  let tone: ScoreResult["tone"];

  if (blocked) {
    verdict = "Véhicule à éviter — signal bloquant détecté";
    tone = "danger";
  } else if (total >= 80) {
    verdict = "Achat recommandé sous réserve des contrôles";
    tone = "success";
  } else if (total >= 65) {
    verdict = "Achat possible avec négociation";
    tone = "warning";
  } else if (total >= 50) {
    verdict = "Risque élevé, expertise recommandée";
    tone = "danger";
  } else {
    verdict = "Véhicule à éviter";
    tone = "danger";
  }

  return {
    total: blocked ? Math.min(total, 49) : total,
    weightedSum,
    maxWeight,
    verdict,
    tone,
    blocked,
    blockingLabels,
    breakdown,
  };
}
