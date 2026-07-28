import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { ChecklistClient } from "@/components/ChecklistClient";
import { Disclaimer } from "@/components/Disclaimer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { isModelUnlocked } from "@/lib/access-server";
import { formatUnlockPrice } from "@/lib/access";
import { getChecklist, getModelBySlug, getModelPath, getModels } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ vehicle: string }> };

export async function generateStaticParams() {
  return [{ vehicle: "generique" }, ...getModels().map((model) => ({ vehicle: model.slug_seo }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { vehicle } = await params;
  const model = getModelBySlug(vehicle);
  const label = model
    ? `BMW ${model.generation_code} ${model.modele}`
    : vehicle === "generique"
      ? "Checklist générique"
      : vehicle;
  return createMetadata({
    title: `Checklist avant achat — ${label}`,
    description: "Checklist interactive et imprimable pour inspecter une BMW d’occasion.",
    path: `/checklist/${vehicle}`,
  });
}

export default async function ChecklistPage({ params }: Props) {
  const { vehicle } = await params;
  const model = getModelBySlug(vehicle);
  if (!model && vehicle !== "generique") notFound();

  const label = model
    ? `BMW ${model.generation_code} ${model.modele}`
    : "Checklist générique BMW";
  const items = getChecklist();
  const unlocked = model ? await isModelUnlocked(model.slug_seo) : true;
  const unlockHref = model
    ? `/debloquer?slug=${encodeURIComponent(model.slug_seo)}&return=${encodeURIComponent(getModelPath(model))}`
    : null;

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Checklist" },
          { label },
        ]}
      />
      <h1 className="text-4xl font-semibold tracking-tight">Checklist avant achat</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">
        Cochez chaque point pendant la visite. Les items « Bloquant » peuvent invalider un score
        d’achat favorable.
      </p>

      {model && !unlocked && unlockHref ? (
        <div className="mk-panel mt-6">
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mk-kicker">Rapport modèle</p>
              <h2 className="mk-title mk-title--sm">
                Contrôles prioritaires de cette BMW verrouillés
              </h2>
              <p className="mk-desc">
                La checklist générique reste disponible. Les points spécifiques au modèle sont
                inclus dans le rapport à {formatUnlockPrice()}.
              </p>
            </div>
            <Button href={unlockHref}>
              <Lock size={15} />
              Débloquer — {formatUnlockPrice()}
            </Button>
          </div>
        </div>
      ) : null}

      {model && unlocked ? (
        <p className="mt-2 text-sm text-[var(--muted)]">
          Contrôles prioritaires modèle : {model.controles_prioritaires}
        </p>
      ) : null}

      <div className="mt-6">
        <Disclaimer compact />
      </div>
      <div className="mt-10">
        <ChecklistClient vehicleLabel={label} items={items} />
      </div>
    </div>
  );
}
