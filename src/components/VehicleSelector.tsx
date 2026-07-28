"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { VehicleModel } from "@/lib/types";
import { getModelPath } from "@/lib/client-paths";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

type Props = {
  models: VehicleModel[];
  series: string[];
  compact?: boolean;
  embedded?: boolean;
};

const STEPS = [
  { id: "serie", label: "Série" },
  { id: "generation", label: "Châssis" },
  { id: "modele", label: "Modèle" },
  { id: "moteur", label: "Moteur" },
  { id: "details", label: "Précisions" },
] as const;

export function VehicleSelector({ models, series, compact = false, embedded = false }: Props) {
  const [step, setStep] = useState(0);
  const [serie, setSerie] = useState("");
  const [generation, setGeneration] = useState("");
  const [modele, setModele] = useState("");
  const [moteur, setMoteur] = useState("");
  const [boite, setBoite] = useState("");
  const [transmission, setTransmission] = useState("");

  const filtered = useMemo(() => {
    return models.filter((model) => {
      if (serie && model.serie !== serie) return false;
      if (generation && model.generation_code !== generation) return false;
      if (modele && model.modele !== modele) return false;
      if (moteur && model.famille_moteur !== moteur) return false;
      if (boite && !model.boites_courantes.toLowerCase().includes(boite.toLowerCase())) {
        return false;
      }
      if (
        transmission &&
        !model.transmission.toLowerCase().includes(transmission.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [models, serie, generation, modele, moteur, boite, transmission]);

  const generations = useMemo(
    () =>
      [...new Set(models.filter((m) => !serie || m.serie === serie).map((m) => m.generation_code))],
    [models, serie],
  );

  const modelNames = useMemo(
    () =>
      [
        ...new Set(
          models
            .filter(
              (m) =>
                (!serie || m.serie === serie) &&
                (!generation || m.generation_code === generation),
            )
            .map((m) => m.modele),
        ),
      ],
    [models, serie, generation],
  );

  const engines = useMemo(
    () =>
      [
        ...new Set(
          models
            .filter(
              (m) =>
                (!serie || m.serie === serie) &&
                (!generation || m.generation_code === generation) &&
                (!modele || m.modele === modele),
            )
            .map((m) => m.famille_moteur),
        ),
      ],
    [models, serie, generation, modele],
  );

  const selected = filtered.length === 1 ? filtered[0] : filtered[0];
  const canContinue =
    (step === 0 && serie) ||
    (step === 1 && generation) ||
    (step === 2 && modele) ||
    (step === 3 && moteur) ||
    step === 4;

  function resetFrom(level: number) {
    if (level <= 0) {
      setGeneration("");
      setModele("");
      setMoteur("");
      setBoite("");
      setTransmission("");
    } else if (level === 1) {
      setModele("");
      setMoteur("");
      setBoite("");
      setTransmission("");
    } else if (level === 2) {
      setMoteur("");
      setBoite("");
      setTransmission("");
    } else if (level === 3) {
      setBoite("");
      setTransmission("");
    }
  }

  const body = (
    <>
      <div className="step-rail mb-6" aria-label="Progression du sélecteur">
        {STEPS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="step-chip"
            data-active={step === index}
            data-done={index < step}
            onClick={() => setStep(index)}
          >
            <span>{index + 1}</span>
            {item.label}
          </button>
        ))}
      </div>

      {step === 0 ? (
        <ChoiceGrid
          label="Quelle série ?"
          options={series}
          value={serie}
          onChange={(value) => {
            setSerie(value);
            resetFrom(0);
            setStep(1);
          }}
        />
      ) : null}

      {step === 1 ? (
        <ChoiceGrid
          label="Quel code châssis / génération ?"
          options={generations}
          value={generation}
          onChange={(value) => {
            setGeneration(value);
            resetFrom(1);
            setStep(2);
          }}
        />
      ) : null}

      {step === 2 ? (
        <ChoiceGrid
          label="Quel modèle commercial ?"
          options={modelNames}
          value={modele}
          onChange={(value) => {
            setModele(value);
            resetFrom(2);
            setStep(3);
          }}
        />
      ) : null}

      {step === 3 ? (
        <ChoiceGrid
          label="Quelle famille moteur ?"
          options={engines}
          value={moteur}
          onChange={(value) => {
            setMoteur(value);
            resetFrom(3);
            setStep(4);
          }}
        />
      ) : null}

      {step === 4 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label="Boîte (optionnel)" value={boite} onChange={setBoite} options={["BVM", "BVA"]} />
          <SelectField
            label="Transmission (optionnel)"
            value={transmission}
            onChange={setTransmission}
            options={["Propulsion", "xDrive", "Traction"]}
          />
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
        <Badge tone="accent">{filtered.length} résultat(s)</Badge>
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep((value) => Math.max(0, value - 1))}>
            Retour
          </Button>
        ) : null}
        {step < 4 && canContinue ? (
          <Button variant="secondary" onClick={() => setStep((value) => value + 1)}>
            Continuer
          </Button>
        ) : null}
        {filtered.length === 1 ? (
          <Button href={getModelPath(filtered[0])}>Débloquer la fiche</Button>
        ) : selected && serie ? (
          <Button href={getModelPath(selected)} variant="secondary">
            Voir / débloquer le match
          </Button>
        ) : (
          <Button variant="secondary" href="/trouver-une-bmw">
            Parcourir le catalogue
          </Button>
        )}
        <button
          type="button"
          className="text-[13px] text-[var(--muted)] underline-offset-2 hover:underline"
          onClick={() => {
            setSerie("");
            setGeneration("");
            setModele("");
            setMoteur("");
            setBoite("");
            setTransmission("");
            setStep(0);
          }}
        >
          Recommencer
        </button>
      </div>

      {filtered.length > 0 && filtered.length <= 6 ? (
        <div className="catalog-grid mt-5 !gap-2.5 sm:!grid-cols-2 lg:!grid-cols-3">
          {filtered.map((model) => (
            <Link
              key={model.slug_seo}
              href={getModelPath(model)}
              className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-white/[0.03] px-3.5 py-3 transition hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]"
            >
              <p className="text-[14px] font-semibold text-white">
                {model.serie} {model.modele}
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted)]">
                {model.generation_code} · {model.famille_moteur}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-[var(--brand-bright)]">Débloquer le rapport →</p>
            </Link>
          ))}
        </div>
      ) : null}
    </>
  );

  if (embedded) {
    return <div className="p-2 sm:p-3">{body}</div>;
  }

  return (
    <div className="frame">
      <div className="frame-header ink">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em]">
          Étape {step + 1} / 5
        </p>
        <h2 className="display mt-2 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          {compact ? "Affiner votre BMW" : "Identifiez la voiture de l’annonce"}
        </h2>
        <p className="muted mt-2 text-[14px]">
          Une question à la fois. Boîte et transmission restent optionnelles.
        </p>
      </div>
      <div className="frame-body">{body}</div>
    </div>
  );
}

function ChoiceGrid({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-[13px] text-[var(--muted)]">{label}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className="choice-tile"
            data-selected={value === option}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block text-sm">
      <span className="mb-2 block text-[var(--muted)]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field-input"
      >
        <option value="">Peu importe</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
