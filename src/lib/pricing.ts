export type MaxPriceInput = {
  listedPrice: number;
  identifiedRepairs: number;
  incompleteHistory: boolean;
  criticalEngineFault: boolean;
  modifiedVehicle: boolean;
  noDiagnostic: boolean;
  inconsistentMileage: boolean;
  incompatibleParts: boolean;
  documentaryDefects: number;
};

export type MaxPriceResult = {
  maxPrice: number;
  riskMargin: number;
  documentaryDiscount: number;
  explanation: string[];
};

export function computeMaxAdvisedPrice(input: MaxPriceInput): MaxPriceResult {
  const explanation: string[] = [];
  let riskRatio = 0.05;

  if (input.incompleteHistory) {
    riskRatio += 0.04;
    explanation.push("Historique incomplet → marge de risque +4 %");
  }
  if (input.criticalEngineFault) {
    riskRatio += 0.06;
    explanation.push("Défaut moteur critique connu → marge de risque +6 %");
  }
  if (input.modifiedVehicle) {
    riskRatio += 0.03;
    explanation.push("Véhicule modifié → marge de risque +3 %");
  }
  if (input.noDiagnostic) {
    riskRatio += 0.04;
    explanation.push("Diagnostic non effectué → marge de risque +4 %");
  }
  if (input.inconsistentMileage) {
    riskRatio += 0.05;
    explanation.push("Kilométrage incohérent → marge de risque +5 %");
  }
  if (input.incompatibleParts) {
    riskRatio += 0.03;
    explanation.push("Éléments incompatibles (pneus/transmission) → marge de risque +3 %");
  }

  const riskMargin = Math.round(input.listedPrice * riskRatio);
  const documentaryDiscount = Math.max(0, Math.round(input.documentaryDefects));
  const maxPrice = Math.max(
    0,
    Math.round(
      input.listedPrice -
        input.identifiedRepairs -
        riskMargin -
        documentaryDiscount,
    ),
  );

  explanation.unshift(
    `Prix affiché ${input.listedPrice.toLocaleString("fr-FR")} € − réparations ${input.identifiedRepairs.toLocaleString("fr-FR")} € − marge de risque ${riskMargin.toLocaleString("fr-FR")} € − décote documentaire ${documentaryDiscount.toLocaleString("fr-FR")} €`,
  );
  explanation.push(
    "Estimation éditoriale, pas une cote officielle. Le diagnostic réel dépend du véhicule et du réparateur.",
  );

  return { maxPrice, riskMargin, documentaryDiscount, explanation };
}

export function estimateTwoYearBudget(params: {
  reserve: number;
  maintenanceMin: number;
  maintenanceMax: number;
  likelyRepairs: number;
}): { low: number; mid: number; high: number } {
  const annualMaintMid = (params.maintenanceMin + params.maintenanceMax) / 2;
  return {
    low: Math.round(params.reserve + params.maintenanceMin * 2),
    mid: Math.round(params.reserve + annualMaintMid * 2 + params.likelyRepairs * 0.5),
    high: Math.round(params.reserve + params.maintenanceMax * 2 + params.likelyRepairs),
  };
}
