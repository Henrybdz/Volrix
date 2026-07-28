import type { Metadata } from "next";
import { ComparerClient } from "@/components/ComparerClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getModels } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Comparer des BMW",
  description: "Comparez jusqu’à trois configurations BMW : fiabilité, réserve, moteur et transmission.",
  path: "/comparer",
});

export default function ComparerPage() {
  const models = getModels();

  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Comparer" }]} />
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
        Comparer
      </p>
      <h1 className="display text-4xl font-semibold tracking-tight">Comparateur</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
        Mettez côte à côte 2 ou 3 configurations avant une visite.
      </p>
      <div className="mt-10">
        <ComparerClient models={models} />
      </div>
    </div>
  );
}
