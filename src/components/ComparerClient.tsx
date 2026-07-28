"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import type { VehicleModel } from "@/lib/types";
import { getModelPath, getUnlockPath } from "@/lib/client-paths";
import { formatUnlockPrice } from "@/lib/access";
import { formatEuro } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function ComparerClient({ models }: { models: VehicleModel[] }) {
  const [a, setA] = useState(models[0]?.slug_seo ?? "");
  const [b, setB] = useState(models[1]?.slug_seo ?? "");
  const [c, setC] = useState("");

  const selected = useMemo(() => {
    return [a, b, c]
      .filter(Boolean)
      .map((slug) => models.find((model) => model.slug_seo === slug))
      .filter(Boolean) as VehicleModel[];
  }, [a, b, c, models]);

  const rows = [
    { label: "Génération", get: (m: VehicleModel) => m.generation_code },
    { label: "Moteur", get: (m: VehicleModel) => m.famille_moteur },
    { label: "Carburant", get: (m: VehicleModel) => m.carburant },
    { label: "Puissance", get: (m: VehicleModel) => `${m.puissance_approx_ch} ch` },
    { label: "Transmission", get: (m: VehicleModel) => m.transmission },
    { label: "Boîtes", get: (m: VehicleModel) => m.boites_courantes },
    { label: "Années", get: (m: VehicleModel) => m.annees_approx },
    {
      label: "Fiabilité",
      get: (m: VehicleModel) => `${m.score_fiabilite_sur_10}/10`,
    },
    {
      label: "Réserve budget",
      get: (m: VehicleModel) => formatEuro(m.reserve_budget_conseillee_eur),
    },
  ];

  return (
    <div>
      <div className="frame">
        <div className="frame-header">
          <h2 className="display text-xl font-semibold">Sélection</h2>
          <p className="mt-1 text-[14px] text-[var(--muted)]">
            Comparez les bases. Le rapport détaillé (faiblesses, checklist, négociation) se
            débloque modèle par modèle — {formatUnlockPrice()}.
          </p>
        </div>
        <div className="frame-body grid gap-4 md:grid-cols-3">
          {[
            ["Modèle A", a, setA],
            ["Modèle B", b, setB],
            ["Modèle C (optionnel)", c, setC],
          ].map(([label, value, setter]) => (
            <label key={label as string} className="block text-sm">
              <span className="text-[var(--muted)]">{label as string}</span>
              <select
                value={value as string}
                onChange={(event) => (setter as (v: string) => void)(event.target.value)}
                className="field-input mt-2"
              >
                <option value="">—</option>
                {models.map((model) => (
                  <option key={model.slug_seo} value={model.slug_seo}>
                    {model.generation_code} {model.modele} · {model.famille_moteur}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      {selected.length >= 2 ? (
        <>
          <div className="mt-8 hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="px-4 py-3 font-medium text-[var(--muted)]">Critère</th>
                  {selected.map((model) => (
                    <th key={model.slug_seo} className="px-4 py-3">
                      <Link href={getModelPath(model)} className="hover:text-[var(--brand)]">
                        {model.generation_code} {model.modele}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-[var(--border)] align-top">
                    <td className="px-4 py-3 font-medium text-[var(--muted)]">{row.label}</td>
                    {selected.map((model) => (
                      <td key={`${row.label}-${model.slug_seo}`} className="px-4 py-3">
                        {row.get(model)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-[var(--border)] align-top">
                  <td className="px-4 py-3 font-medium text-[var(--muted)]">Rapport complet</td>
                  {selected.map((model) => (
                    <td key={`unlock-${model.slug_seo}`} className="px-4 py-3">
                      <Button href={getUnlockPath(model)} className="!px-3 !py-2 text-[13px]">
                        <Lock size={14} />
                        Débloquer {formatUnlockPrice()}
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="list-ios mt-6 md:hidden">
            {selected.map((model) => (
              <div key={model.slug_seo} className="px-5 py-4">
                <Link href={getModelPath(model)} className="text-lg font-semibold">
                  {model.generation_code} {model.modele}
                </Link>
                <dl className="mt-4 space-y-3 text-sm">
                  {rows.map((row) => (
                    <div key={row.label}>
                      <dt className="text-[var(--muted)]">{row.label}</dt>
                      <dd className="mt-1">{row.get(model)}</dd>
                    </div>
                  ))}
                </dl>
                <Button href={getUnlockPath(model)} className="mt-4 w-full">
                  <Lock size={14} />
                  Débloquer le rapport — {formatUnlockPrice()}
                </Button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-8 rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-4 py-8 text-center text-sm text-[var(--muted)]">
          Sélectionnez au moins deux modèles pour comparer.
        </p>
      )}
    </div>
  );
}
