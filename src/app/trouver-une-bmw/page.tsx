import type { Metadata } from "next";
import { VehicleSelector } from "@/components/VehicleSelector";
import { ModelCardGrid } from "@/components/ModelCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/Card";
import { getModels, getSeries, searchModels } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Identifier une BMW d’occasion",
  description:
    "Parcours guidé Volrix : série, génération, modèle et moteur pour ouvrir la bonne fiche.",
  path: "/trouver-une-bmw",
});

type Props = { searchParams: Promise<{ q?: string }> };

export default async function TrouverPage({ searchParams }: Props) {
  const params = await searchParams;
  const models = getModels();
  const series = getSeries();
  const results = params.q ? searchModels(params.q) : models;
  const preview = params.q ? results : results.slice(0, 10);

  return (
    <div className="container-page py-12">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Identifier" }]} />
      <SectionHeading
        eyebrow="Parcours · étape 1"
        title="Identifier la BMW"
        description="Sélecteur guidé d’abord. Recherche libre et aperçu catalogue juste en dessous."
      />

      <VehicleSelector models={models} series={series} />

      <form className="frame mt-10">
        <div className="frame-header">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Recherche
          </p>
          <h2 className="display mt-2 text-xl font-semibold">Recherche libre</h2>
        </div>
        <div className="frame-body">
          <label className="block text-[13px] text-[var(--muted)]" htmlFor="q">
            Mot-clé
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="q"
              name="q"
              defaultValue={params.q ?? ""}
              placeholder="Ex. E82 125i, N55, M140i…"
              className="field-input"
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--text)] px-5 py-3 text-[14px] font-semibold text-white"
              style={{ color: "#fff" }}
            >
              Rechercher
            </button>
          </div>
        </div>
      </form>

      <div className="mt-14">
        <h2 className="display text-2xl font-semibold tracking-tight">
          {params.q ? `Résultats pour « ${params.q} »` : "Aperçu du catalogue"}
        </h2>
        <p className="mb-5 mt-2 text-[14px] text-[var(--muted)]">
          {params.q
            ? `${results.length} configuration(s).`
            : `${preview.length} sur ${results.length} — affinez via le sélecteur.`}
        </p>
        <ModelCardGrid models={preview} />
      </div>
    </div>
  );
}
