import type { Metadata } from "next";
import { ScoreAchatClient } from "@/components/ScoreAchatClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getModelBySlug } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Score d’achat BMW",
  description:
    "Calculez un score d’achat transparent après inspection, avec signaux bloquants et prix maximal conseillé.",
  path: "/score-achat",
});

type Props = { searchParams: Promise<{ model?: string }> };

export default async function ScoreAchatPage({ searchParams }: Props) {
  const { model: slug } = await searchParams;
  const model = slug ? getModelBySlug(slug) : undefined;
  const label = model ? `BMW ${model.generation_code} ${model.modele}` : undefined;

  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Score d’achat" }]} />
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
        Décider
      </p>
      <h1 className="display text-4xl font-semibold tracking-tight">Score d’achat</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
        Notez ce que vous avez vu, cochez les signaux bloquants, puis lisez le verdict et le prix
        maximal conseillé.
      </p>
      <div className="mt-10">
        <ScoreAchatClient modelLabel={label} />
      </div>
    </div>
  );
}
