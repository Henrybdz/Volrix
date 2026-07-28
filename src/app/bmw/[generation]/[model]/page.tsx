import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/Accordion";
import { Disclaimer } from "@/components/Disclaimer";
import { FaultTable } from "@/components/FaultTable";
import { LockedModelPreview } from "@/components/LockedModelPreview";
import { SaveToGarageButton } from "@/components/garage";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { isModelUnlocked } from "@/lib/access-server";
import {
  aggregateRepairCost,
  getComparableModels,
  getEngineByFamily,
  getEngineSlug,
  getFaultsForModel,
  getMaintenanceForModel,
  getMeta,
  getModelPath,
  getStrengths,
  resolveModelFromParams,
} from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { formatEuro } from "@/lib/utils";
import { estimateTwoYearBudget } from "@/lib/pricing";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ generation: string; model: string }>;
  searchParams: Promise<{ slug?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { generation, model: modelSlug } = await params;
  const { slug } = await searchParams;
  const model = resolveModelFromParams(generation, modelSlug, slug);
  if (!model) return createMetadata({ title: "Modèle introuvable", description: "" });

  return createMetadata({
    title: `Points faibles BMW ${model.generation_code} ${model.modele}`,
    description: `${model.resume_achat} Contrôles, coûts estimés et checklist avant achat.`,
    path: getModelPath(model),
  });
}

export default async function ModelPage({ params, searchParams }: Props) {
  const { generation, model: modelSlug } = await params;
  const { slug } = await searchParams;
  const model = resolveModelFromParams(generation, modelSlug, slug);
  if (!model) notFound();

  const path = getModelPath(model);
  const unlocked = await isModelUnlocked(model.slug_seo);
  const unlockHref = `/debloquer?slug=${encodeURIComponent(model.slug_seo)}&return=${encodeURIComponent(path)}`;

  if (!unlocked) {
    return (
      <div className="container-page py-10">
        <Breadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Catalogue", href: "/trouver-une-bmw" },
            { label: `${model.generation_code} ${model.modele}` },
          ]}
        />
        <LockedModelPreview model={model} unlockHref={unlockHref} />
      </div>
    );
  }

  const meta = getMeta();
  const faults = getFaultsForModel(model);
  const maintenance = getMaintenanceForModel(model);
  const engine = getEngineByFamily(model.famille_moteur);
  const strengths = getStrengths(model);
  const comparables = getComparableModels(model);
  const repairCosts = aggregateRepairCost(faults.slice(0, 5));
  const twoYear = estimateTwoYearBudget({
    reserve: model.reserve_budget_conseillee_eur,
    maintenanceMin: maintenance.reduce((s, i) => s + (i.cout_min_eur ?? 0), 0),
    maintenanceMax: maintenance.reduce((s, i) => s + (i.cout_max_eur ?? 0), 0),
    likelyRepairs: Math.round((repairCosts.min + repairCosts.max) / 4),
  });
  const topFaults = faults.filter((f) => f.gravite_1_a_5 >= 4).slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `BMW ${model.generation_code} ${model.modele}`,
    brand: "BMW",
    model: model.modele,
    vehicleModelDate: model.annees_approx,
    description: model.resume_achat,
  };

  return (
    <div className="container-page py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Catalogue", href: "/trouver-une-bmw" },
          { label: `${model.generation_code} ${model.modele}` },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge tone="accent">{model.serie}</Badge>
            <Badge>{model.generation_code}</Badge>
            <Badge>{model.transmission}</Badge>
            <Badge tone="success">Accès débloqué</Badge>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            BMW {model.generation_code} {model.modele}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{model.resume_achat}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <SaveToGarageButton
              label={`BMW ${model.generation_code} ${model.modele}`}
              slug={model.slug_seo}
              path={path}
            />
            <Button href={`/checklist/${model.slug_seo}`} variant="secondary">
              Checklist interactive
            </Button>
            <Button href={`/score-achat?model=${model.slug_seo}`} variant="ghost">
              Score d’achat
            </Button>
          </div>
        </div>

        <div className="frame">
          <div className="frame-body flex flex-col items-center justify-center gap-4">
            <ScoreGauge
              score={model.score_fiabilite_sur_10}
              label="Score de fiabilité éditorial"
            />
            <p className="text-center text-sm text-[var(--muted)]">{model.resume_achat}</p>
            <div className="w-full border-t border-[var(--border)] pt-4 text-center">
              <p className="text-xs text-[var(--muted)]">Budget de réserve recommandé</p>
              <p className="price-mark mt-1 text-2xl font-semibold">
                {formatEuro(model.reserve_budget_conseillee_eur)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <nav className="page-anchor-nav no-print mt-8" aria-label="Parcours de la fiche">
        <a href="#verdict">Verdict</a>
        <a href="#forces">Forces & risques</a>
        <a href="#problemes">Problèmes</a>
        <a href="#budget">Budget</a>
        <a href="#avant-achat">Avant achat</a>
        <a href="#sources">Sources</a>
      </nav>

      <div className="mt-2" id="verdict">
        <Disclaimer />
      </div>

      <section id="forces" className="frame mt-12 scroll-mt-36">
        <div className="frame-header">
          <h2 className="display text-xl font-semibold">Forces & risques</h2>
        </div>
        <div className="grid lg:grid-cols-2">
          <div className="p-6 lg:border-r lg:border-[var(--border)]">
            <h3 className="text-[15px] font-semibold">Points forts</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
              {strengths.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="border-t border-[var(--border)] p-6 lg:border-t-0">
            <h3 className="text-[15px] font-semibold">Faiblesses prioritaires</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              {topFaults.length > 0 ? (
                topFaults.map((fault) => (
                  <li key={fault.slug}>
                    <Link
                      href={`/problemes/${fault.slug}`}
                      className="font-medium hover:text-[var(--brand)]"
                    >
                      {fault.composant} — {fault.faiblesse}
                    </Link>
                    <p className="text-[var(--muted)]">Gravité {fault.gravite_1_a_5}/5</p>
                  </li>
                ))
              ) : (
                <li className="text-[var(--muted)]">
                  Aucune faiblesse critique listée — donnée à vérifier.
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section id="problemes" className="mt-12 scroll-mt-36">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Tableau des problèmes</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {faults.length} faiblesse(s) associées · sources et confiance affichées
            </p>
          </div>
          {engine ? (
            <Link
              href={`/moteurs/${getEngineSlug(engine)}`}
              className="link-brand text-sm"
            >
              Fiche moteur {engine.famille_moteur} →
            </Link>
          ) : null}
        </div>
        <FaultTable faults={faults} />
      </section>

      <section id="budget" className="mt-12 grid scroll-mt-36 gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold">Entretien recommandé</h2>
          <ul className="mt-4 space-y-4">
            {maintenance.slice(0, 8).map((item) => (
              <li key={item.operation} className="border-b border-[var(--border)] pb-4 last:border-0">
                <p className="font-medium">{item.operation}</p>
                <p className="text-sm text-[var(--muted)]">{item.intervalle_recommande}</p>
                <p className="mt-1 text-sm">
                  {formatEuro(item.cout_min_eur)} – {formatEuro(item.cout_max_eur)}
                </p>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Budget conseillé sur 2 ans</h2>
          <div className="stat-grid mt-6">
            {[
              ["Prudent", twoYear.low],
              ["Médian", twoYear.mid],
              ["Élevé", twoYear.high],
            ].map(([label, value]) => (
              <div key={label as string}>
                <p className="text-xs text-[var(--muted)]">{label}</p>
                <p className="price-mark mt-2 text-lg font-semibold">{formatEuro(value as number)}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--muted)]">
            Inclut réserve + entretien + part des réparations probables. Pas une cote officielle.
          </p>
          <Button href={`/cout-entretien?model=${model.slug_seo}`} variant="secondary" className="mt-6">
            Ouvrir le calculateur
          </Button>
        </Card>
      </section>

      <section id="avant-achat" className="mt-12 scroll-mt-36">
        <h2 className="mb-2 text-2xl font-semibold tracking-tight">Avant achat</h2>
        <p className="mb-4 text-sm text-[var(--muted)]">
          Ouvrez une section à la fois pendant la visite ou l’appel au vendeur.
        </p>
        <Accordion
          items={[
            {
              title: "Checklist prioritaire",
              content: (
                <div>
                  <p>{model.controles_prioritaires}</p>
                  <Link
                    href={`/checklist/${model.slug_seo}`}
                    className="link-brand mt-3 inline-block"
                  >
                    Ouvrir la checklist interactive →
                  </Link>
                </div>
              ),
            },
            {
              title: "Questions au vendeur",
              content: (
                <ul className="space-y-2">
                  <li>• Avez-vous toutes les factures d’entretien et le carnet tamponné ?</li>
                  <li>• Quel est le code moteur exact (ex. N52B30) et l’historique de distribution ?</li>
                  <li>• Y a-t-il eu surchauffe, fuite d’huile ou remplacement de turbocompresseur ?</li>
                  <li>• La boîte a-t-elle déjà fait l’objet d’une vidange / réparation ?</li>
                  <li>• Le véhicule a-t-il subi un accident structurel ou un reprogrammation ?</li>
                </ul>
              ),
            },
            {
              title: "Arguments de négociation",
              content: (
                <ul className="space-y-2">
                  {faults.slice(0, 4).map((fault) => (
                    <li key={fault.slug}>
                      • {fault.argument_negociation} (
                      {formatEuro(fault.cout_min_eur)} – {formatEuro(fault.cout_max_eur)})
                    </li>
                  ))}
                </ul>
              ),
            },
          ]}
        />
      </section>

      {comparables.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">Alternatives comparables</h2>
          <div className="list-ios">
            {comparables.map((item) => (
              <Link key={item.slug_seo} href={getModelPath(item)} className="list-row">
                <div>
                  <p className="font-semibold">
                    {item.generation_code} {item.modele}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.famille_moteur}</p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{item.score_fiabilite_sur_10}/10</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section id="sources" className="mt-12 scroll-mt-36">
        <Card>
          <h2 className="text-xl font-semibold">Sources et mise à jour</h2>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Base {meta.version_date}. Source génération :{" "}
            <a href={model.source_generation} className="link-brand" target="_blank" rel="noreferrer">
              {model.source_generation}
            </a>
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">{meta.warning}</p>
        </Card>
      </section>
    </div>
  );
}
