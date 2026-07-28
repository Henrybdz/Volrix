import type { Metadata } from "next";
import { UnlockCheckout } from "@/components/UnlockCheckout";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getModelBySlug, getModelPath } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const metadata: Metadata = createMetadata({
  title: "Débloquer une fiche",
  description: "Accès payant à la fiche véhicule Volrix — 5,99 €.",
  path: "/debloquer",
  noIndex: true,
});

type Props = {
  searchParams: Promise<{ slug?: string; return?: string; canceled?: string }>;
};

export default async function DebloquerPage({ searchParams }: Props) {
  const params = await searchParams;
  const slug = params.slug;
  if (!slug) notFound();
  const model = getModelBySlug(slug);
  if (!model) notFound();

  const label = `BMW ${model.generation_code} ${model.modele}`;
  const returnPath = params.return || getModelPath(model);

  return (
    <div className="container-page py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Débloquer" },
          { label },
        ]}
      />
      <div className="mt-8">
        <UnlockCheckout
          slug={slug}
          label={label}
          returnPath={returnPath}
          canceled={params.canceled === "1"}
        />
      </div>
    </div>
  );
}
