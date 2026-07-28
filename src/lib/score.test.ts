import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { computePurchaseScore } from "./score";
import { computeMaxAdvisedPrice } from "./pricing";

const allScores = Object.fromEntries(
  [
    "historique",
    "demarrage",
    "diagnostic",
    "fuites",
    "transmission",
    "chassis",
    "freins",
    "carrosserie",
    "electronique",
    "prix",
  ].map((id) => [id, 90]),
);

describe("computePurchaseScore", () => {
  it("returns recommended verdict for high scores", () => {
    const result = computePurchaseScore({ scores: allScores, blockingFlags: [] });
    assert.equal(result.total, 90);
    assert.match(result.verdict, /recommandé/i);
  });

  it("forces red verdict when a blocking flag is present", () => {
    const result = computePurchaseScore({
      scores: Object.fromEntries(Object.keys(allScores).map((id) => [id, 95])),
      blockingFlags: ["surchauffe"],
    });
    assert.equal(result.blocked, true);
    assert.ok(result.total < 50);
  });
});

describe("computeMaxAdvisedPrice", () => {
  it("subtracts repairs and risk margin", () => {
    const result = computeMaxAdvisedPrice({
      listedPrice: 10000,
      identifiedRepairs: 1000,
      incompleteHistory: true,
      criticalEngineFault: false,
      modifiedVehicle: false,
      noDiagnostic: false,
      inconsistentMileage: false,
      incompatibleParts: false,
      documentaryDefects: 200,
    });
    assert.ok(result.maxPrice < 9000);
    assert.ok(result.riskMargin > 0);
  });
});
