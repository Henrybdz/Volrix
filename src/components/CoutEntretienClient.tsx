"use client";

import { useMemo, useState } from "react";
import type { MaintenanceItem, VehicleModel } from "@/lib/types";
import { estimateTwoYearBudget } from "@/lib/pricing";
import { formatEuro } from "@/lib/utils";
import { Disclaimer } from "@/components/Disclaimer";

export function CoutEntretienClient({
  models,
  maintenance,
  initialSlug,
}: {
  models: VehicleModel[];
  maintenance: MaintenanceItem[];
  initialSlug?: string;
}) {
  const [slug, setSlug] = useState(initialSlug || models[0]?.slug_seo || "");
  const [years, setYears] = useState(2);
  const [scenario, setScenario] = useState<"prudent" | "normal" | "optimiste">("normal");

  const model = models.find((item) => item.slug_seo === slug) ?? models[0];

  const relevant = useMemo(() => {
    if (!model) return maintenance;
    const tokens = [
      model.generation_code,
      ...model.famille_moteur.split(/[\/,]/).map((p) => p.trim()),
      "Tous",
    ].map((t) => t.toLowerCase());
    return maintenance.filter((item) =>
      tokens.some((token) => item.applications.toLowerCase().includes(token)),
    );
  }, [maintenance, model]);

  const annualMin = relevant.reduce((sum, item) => sum + (item.cout_min_eur ?? 0), 0);
  const annualMax = relevant.reduce((sum, item) => sum + (item.cout_max_eur ?? 0), 0);
  const twoYear = model
    ? estimateTwoYearBudget({
        reserve: model.reserve_budget_conseillee_eur,
        maintenanceMin: Math.round((annualMin / Math.max(relevant.length, 1)) * 4),
        maintenanceMax: Math.round((annualMax / Math.max(relevant.length, 1)) * 4),
        likelyRepairs: Math.round(model.reserve_budget_conseillee_eur * 0.8),
      })
    : { low: 0, mid: 0, high: 0 };

  const base =
    scenario === "prudent" ? twoYear.high : scenario === "optimiste" ? twoYear.low : twoYear.mid;
  const projected = Math.round((base / 2) * years);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="frame h-fit">
        <div className="frame-header">
          <h2 className="display text-xl font-semibold">Paramètres</h2>
        </div>
        <div className="frame-body">
          <label className="block text-sm">
            <span className="text-[var(--muted)]">Configuration</span>
            <select
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              className="field-input mt-2"
            >
              {models.map((item) => (
                <option key={item.slug_seo} value={item.slug_seo}>
                  {item.generation_code} {item.modele}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 block text-sm">
            <span className="text-[var(--muted)]">Horizon</span>
            <select
              value={years}
              onChange={(event) => setYears(Number(event.target.value))}
              className="field-input mt-2"
            >
              <option value={1}>1 an</option>
              <option value={2}>2 ans</option>
              <option value={5}>5 ans</option>
            </select>
          </label>

          <fieldset className="mt-4">
            <legend className="text-sm text-[var(--muted)]">Scénario</legend>
            <div className="segmented mt-2">
              {(
                [
                  ["optimiste", "Optimiste"],
                  ["normal", "Normal"],
                  ["prudent", "Prudent"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  data-active={scenario === value}
                  onClick={() => setScenario(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="text-xs text-[var(--muted)]">Estimation {years} an(s)</p>
            <p className="price-mark mt-2 text-3xl font-semibold">{formatEuro(projected)}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Réserve modèle : {formatEuro(model?.reserve_budget_conseillee_eur ?? 0)}
            </p>
          </div>
          <div className="mt-4">
            <Disclaimer compact />
          </div>
        </div>
      </div>

      <div>
        <h2 className="display text-xl font-semibold">Opérations d’entretien</h2>
        <div className="list-ios mt-4">
          {relevant.map((item) => (
            <div key={item.operation} className="px-5 py-4">
              <p className="font-medium">{item.operation}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{item.intervalle_recommande}</p>
              <p className="price-mark mt-2 text-sm font-semibold">
                {formatEuro(item.cout_min_eur)} – {formatEuro(item.cout_max_eur)}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
