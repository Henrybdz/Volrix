"use client";

import { useMemo, useState } from "react";
import type {
  Engine,
  Fault,
  Generation,
  VehicleModel,
} from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

type Props = {
  generations: Generation[];
  engines: Engine[];
  models: VehicleModel[];
  faults: Fault[];
};

type Tab = "models" | "engines" | "faults" | "generations" | "import";

export function AdminClient({
  generations,
  engines,
  models,
  faults,
}: Props) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("models");
  const [query, setQuery] = useState("");
  const [log, setLog] = useState<string[]>([]);

  const filteredModels = useMemo(() => {
    const q = query.toLowerCase();
    return models.filter((model) =>
      `${model.serie} ${model.generation_code} ${model.modele} ${model.famille_moteur}`
        .toLowerCase()
        .includes(q),
    );
  }, [models, query]);

  const filteredEngines = useMemo(() => {
    const q = query.toLowerCase();
    return engines.filter((engine) => engine.famille_moteur.toLowerCase().includes(q));
  }, [engines, query]);

  const filteredFaults = useMemo(() => {
    const q = query.toLowerCase();
    return faults.filter((fault) =>
      `${fault.composant} ${fault.faiblesse} ${fault.famille_moteur_ou_chassis}`
        .toLowerCase()
        .includes(q),
    );
  }, [faults, query]);

  const unpublished = [
    ...models.filter((m) => m.validation_avant_publication.toLowerCase() !== "oui"),
    ...engines.filter((e) => e.validation_avant_publication.toLowerCase() !== "oui"),
    ...faults.filter((f) => f.validation_avant_publication.toLowerCase() !== "oui"),
  ];

  if (!authed) {
    return (
      <Card className="mx-auto max-w-md">
        <h1 className="text-2xl font-semibold">Administration</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Accès protégé. Mot de passe défini via ADMIN_PASSWORD.
        </p>
        <form
          className="mt-6 space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            setError("");
            try {
              const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password }),
              });
              if (!response.ok) {
                setError("Mot de passe incorrect");
                return;
              }
              setAuthed(true);
              setLog((prev) => [`${new Date().toISOString()} — connexion admin`, ...prev]);
            } catch {
              setError("Impossible de vérifier le mot de passe");
            } finally {
              setLoading(false);
            }
          }}
        >
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] px-4 py-3"
            placeholder="Mot de passe"
            autoComplete="current-password"
          />
          {error ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}
          <Button type="submit">{loading ? "Vérification…" : "Se connecter"}</Button>
        </form>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ["models", "Modèles"],
            ["engines", "Moteurs"],
            ["faults", "Faiblesses"],
            ["generations", "Générations"],
            ["import", "Import / export"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-2xl px-4 py-2 text-sm ${
              tab === id ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <Stat label="Modèles" value={models.length} />
        <Stat label="Moteurs" value={engines.length} />
        <Stat label="Faiblesses" value={faults.length} />
        <Stat label="À vérifier" value={unpublished.length} />
      </div>

      {tab !== "import" && tab !== "generations" ? (
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filtrer…"
          className="mb-6 w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3"
        />
      ) : null}

      {tab === "models" ? (
        <div className="space-y-3">
          {filteredModels.map((model) => (
            <Card key={model.slug_seo} className="p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium">
                  {model.generation_code} {model.modele}
                </p>
                <Badge
                  tone={
                    model.validation_avant_publication.toLowerCase() === "oui"
                      ? "success"
                      : "warning"
                  }
                >
                  {model.validation_avant_publication}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {model.famille_moteur} · score {model.score_fiabilite_sur_10}/10 · slug{" "}
                {model.slug_seo}
              </p>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "engines" ? (
        <div className="space-y-3">
          {filteredEngines.map((engine) => (
            <Card key={engine.famille_moteur} className="p-4">
              <p className="font-medium">{engine.famille_moteur}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{engine.verdict}</p>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "faults" ? (
        <div className="space-y-3">
          {filteredFaults.map((fault, index) => (
            <Card key={`${fault.composant}-${index}`} className="p-4">
              <p className="font-medium">
                {fault.composant} — {fault.faiblesse}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {fault.famille_moteur_ou_chassis} · gravité {fault.gravite_1_a_5}/5 ·{" "}
                {fault.niveau_confiance}
              </p>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "generations" ? (
        <div className="space-y-3">
          {generations.map((generation) => (
            <Card key={`${generation.codes}-${generation.carrosserie}`} className="p-4">
              <p className="font-medium">
                {generation.serie} {generation.codes} · {generation.carrosserie}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {generation.debut}–{generation.fin ?? "…"} · {generation.architecture}
              </p>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "import" ? (
        <Card>
          <h2 className="text-xl font-semibold">Import / export</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            La V1 lit `data/bmw-check.json`. Remplacez ce fichier puis redémarrez pour publier une
            nouvelle base. Conservez l’Excel éditorial pour les corrections humaines.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                window.location.href = "/api/admin/export";
                setLog((prev) => [`${new Date().toISOString()} — export JSON demandé`, ...prev]);
              }}
            >
              Exporter JSON
            </Button>
            <Button href="/methodologie" variant="ghost">
              Voir la méthodologie
            </Button>
          </div>
          <div className="mt-8">
            <h3 className="font-medium">Journal de session</h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
              {log.length === 0 ? <li>Aucune action encore.</li> : null}
              {log.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
        </Card>
      ) : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <Card className="p-4">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </Card>
  );
}
