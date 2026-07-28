import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer } from "@/components/Disclaimer";
import { FaultTable } from "@/components/FaultTable";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import {
  getEngineBySlug,
  getEngineSlug,
  getEngines,
  getFaultsForEngine,
  getModelPath,
  getModelsForEngine,
} from "@/lib/data";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ engine: string }> };

export async function generateStaticParams() {
  return getEngines().map((engine) => ({ engine: getEngineSlug(engine) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { engine: slug } = await params;
  const engine = getEngineBySlug(slug);
  if (!engine) return createMetadata({ title: "Moteur introuvable", description: "" });
  return createMetadata({
    title: `${engine.famille_moteur} fiabilité — points faibles et entretien`,
    description: engine.verdict,
    path: `/moteurs/${slug}`,
  });
}

export default async function EnginePage({ params }: Props) {
  const { engine: slug } = await params;
  const engine = getEngineBySlug(slug);
  if (!engine) notFound();

  const faults = getFaultsForEngine(engine);
  const models = getModelsForEngine(engine);

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Moteurs", href: "/trouver-une-bmw" },
          { label: engine.famille_moteur },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge tone="accent">{engine.carburant}</Badge>
            <Badge>{engine.periode}</Badge>
            {engine.validation_avant_publication.toLowerCase() === "oui" ? (
              <Badge tone="success">Validé</Badge>
            ) : (
              <Badge tone="warning">À vérifier</Badge>
            )}
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Moteur {engine.famille_moteur}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{engine.verdict}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="card-surface p-4">
              <dt className="text-xs text-[var(--muted)]">Architecture</dt>
              <dd className="mt-1 font-medium">{engine.architecture}</dd>
            </div>
            <div className="card-surface p-4">
              <dt className="text-xs text-[var(--muted)]">Injection</dt>
              <dd className="mt-1 font-medium">{engine.injection}</dd>
            </div>
            <div className="card-surface p-4 sm:col-span-2">
              <dt className="text-xs text-[var(--muted)]">Risques principaux</dt>
              <dd className="mt-1 font-medium">{engine.risques_principaux}</dd>
            </div>
          </dl>
        </div>
        <Card className="flex flex-col items-center justify-center">
          <ScoreGauge score={engine.score_fiabilite_sur_10} label="Fiabilité éditoriale" />
        </Card>
      </div>

      <div className="mt-8">
        <Disclaimer />
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold">Faiblesses associées</h2>
        <FaultTable faults={faults} />
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold">Modèles typiquement équipés</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((model) => (
            <Link
              key={model.slug_seo}
              href={getModelPath(model)}
              className="card-surface group p-5 transition hover:border-[var(--brand)]"
            >
              <p className="font-semibold text-white">
                {model.generation_code} {model.modele}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">{model.annees_approx}</p>
              <p className="mt-3 text-[12px] font-semibold text-[var(--brand-bright)] group-hover:underline">
                Voir / débloquer le rapport →
              </p>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Référence éditoriale : {engine.modeles_typiques}
        </p>
      </section>

      <Card className="mt-12">
        <h2 className="text-xl font-semibold">Source technique</h2>
        <a
          href={engine.source_technique}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-sm text-[var(--accent)]"
        >
          {engine.source_technique}
        </a>
      </Card>
    </div>
  );
}
