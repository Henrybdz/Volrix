"use client";

import { useMemo, useState } from "react";
import { Disclaimer } from "@/components/Disclaimer";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { BLOCKING_FLAGS, SCORE_CRITERIA, computePurchaseScore } from "@/lib/score";
import { computeMaxAdvisedPrice } from "@/lib/pricing";
import { formatEuro } from "@/lib/utils";

export function ScoreAchatClient({ modelLabel }: { modelLabel?: string }) {
  const [scores, setScores] = useState<Record<string, number>>(() =>
    Object.fromEntries(SCORE_CRITERIA.map((c) => [c.id, 70])),
  );
  const [flags, setFlags] = useState<string[]>([]);
  const [listedPrice, setListedPrice] = useState(12000);
  const [repairs, setRepairs] = useState(1500);
  const [documentary, setDocumentary] = useState(300);
  const [riskFlags, setRiskFlags] = useState({
    incompleteHistory: false,
    criticalEngineFault: false,
    modifiedVehicle: false,
    noDiagnostic: true,
    inconsistentMileage: false,
    incompatibleParts: false,
  });

  const result = useMemo(
    () => computePurchaseScore({ scores, blockingFlags: flags }),
    [scores, flags],
  );

  const maxPrice = useMemo(
    () =>
      computeMaxAdvisedPrice({
        listedPrice,
        identifiedRepairs: repairs,
        documentaryDefects: documentary,
        ...riskFlags,
      }),
    [listedPrice, repairs, documentary, riskFlags],
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-6">
        {modelLabel ? <Badge tone="accent">{modelLabel}</Badge> : null}
        <Card>
          <h2 className="text-xl font-semibold">Critères pondérés</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Ajustez chaque note de 0 à 100. Les poids sont transparents.
          </p>
          <div className="mt-6 space-y-5">
            {SCORE_CRITERIA.map((criterion) => (
              <label key={criterion.id} className="block">
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium">
                    {criterion.label}{" "}
                    <span className="text-[var(--muted)]">({criterion.weight} %)</span>
                  </span>
                  <span>{scores[criterion.id]}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={scores[criterion.id]}
                  onChange={(event) =>
                    setScores((prev) => ({
                      ...prev,
                      [criterion.id]: Number(event.target.value),
                    }))
                  }
                  className="w-full"
                  aria-label={criterion.label}
                />
                <p className="mt-1 text-xs text-[var(--muted)]">{criterion.description}</p>
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Signaux bloquants</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Un seul signal force un verdict rouge, quel que soit le score.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {BLOCKING_FLAGS.map((flag) => (
              <label
                key={flag.id}
                className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--border)] px-4 py-3 text-sm"
              >
                <input
                  type="checkbox"
                  checked={flags.includes(flag.id)}
                  onChange={(event) => {
                    setFlags((prev) =>
                      event.target.checked
                        ? [...prev, flag.id]
                        : prev.filter((id) => id !== flag.id),
                    );
                  }}
                />
                {flag.label}
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Prix maximal conseillé</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <NumberField label="Prix affiché (€)" value={listedPrice} onChange={setListedPrice} />
            <NumberField label="Réparations (€)" value={repairs} onChange={setRepairs} />
            <NumberField label="Décote documentaire (€)" value={documentary} onChange={setDocumentary} />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(
              [
                ["incompleteHistory", "Historique incomplet"],
                ["criticalEngineFault", "Défaut moteur critique"],
                ["modifiedVehicle", "Véhicule modifié"],
                ["noDiagnostic", "Pas de diagnostic"],
                ["inconsistentMileage", "Km incohérent"],
                ["incompatibleParts", "Pièces incompatibles"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={riskFlags[key]}
                  onChange={(event) =>
                    setRiskFlags((prev) => ({ ...prev, [key]: event.target.checked }))
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <Card className="flex flex-col items-center text-center">
          <ScoreGauge score={result.total} max={100} label="Score d’achat" size={160} />
          <Badge
            className="mt-4"
            tone={
              result.tone === "success"
                ? "success"
                : result.tone === "warning"
                  ? "warning"
                  : "danger"
            }
          >
            {result.verdict}
          </Badge>
          {result.blocked ? (
            <ul className="mt-4 space-y-1 text-sm text-[var(--danger)]">
              {result.blockingLabels.map((label) => (
                <li key={label}>• {label}</li>
              ))}
            </ul>
          ) : null}
        </Card>

        <Card>
          <p className="text-xs text-[var(--muted)]">Prix maximal conseillé</p>
          <p className="price-mark mt-2 text-3xl font-semibold">{formatEuro(maxPrice.maxPrice)}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Marge de risque {formatEuro(maxPrice.riskMargin)} · décote documentaire{" "}
            {formatEuro(maxPrice.documentaryDiscount)}
          </p>
          <ul className="mt-4 space-y-2 text-left text-sm text-[var(--muted)]">
            {maxPrice.explanation.map((line) => (
              <li key={line}>• {line}</li>
            ))}
          </ul>
        </Card>

        <Card>
          <h3 className="font-semibold">Détail des contributions</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {result.breakdown.map((item) => (
              <li key={item.id} className="flex justify-between gap-3 border-b border-[var(--border)] py-2">
                <span>{item.label}</span>
                <span className="text-[var(--muted)]">
                  {item.score} × {item.weight}% = {item.contribution.toFixed(1)}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Disclaimer compact />
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
        className="field-input mt-2"
      />
    </label>
  );
}
