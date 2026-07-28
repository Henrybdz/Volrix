import type { Metadata } from "next";
import { GarageClient } from "@/components/GarageClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Garage personnel",
  description: "Véhicules BMW sauvegardés localement avec kilométrage et notes.",
  path: "/garage",
  noIndex: true,
});

export default function GaragePage() {
  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Garage" }]} />
      <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
        Personnel
      </p>
      <h1 className="display text-4xl font-semibold tracking-tight">Garage</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
        Sauvegarde locale dans votre navigateur (pas de compte requis pour cette version).
      </p>
      <div className="mt-10">
        <GarageClient />
      </div>
    </div>
  );
}
