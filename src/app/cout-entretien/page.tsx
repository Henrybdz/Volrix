import type { Metadata } from "next";
import { CoutEntretienClient } from "@/components/CoutEntretienClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getMaintenance, getModels } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Coût d’entretien BMW",
  description:
    "Estimez le budget d’entretien BMW sur 1, 2 ou 5 ans selon un scénario prudent, normal ou optimiste.",
  path: "/cout-entretien",
});

type Props = { searchParams: Promise<{ model?: string }> };

export default async function CoutEntretienPage({ searchParams }: Props) {
  const { model } = await searchParams;

  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Coût d’entretien" }]} />
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
        Budget
      </p>
      <h1 className="display text-4xl font-semibold tracking-tight">Coût d’entretien</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
        Projection éditoriale à partir des opérations de maintenance et de la réserve modèle.
      </p>
      <div className="mt-10">
        <CoutEntretienClient
          models={getModels()}
          maintenance={getMaintenance()}
          initialSlug={model}
        />
      </div>
    </div>
  );
}
