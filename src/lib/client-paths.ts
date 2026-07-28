import type { VehicleModel } from "@/lib/types";

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Version client-safe du chemin modèle (sans fs). */
export function getModelPath(model: Pick<VehicleModel, "generation_code" | "modele" | "slug_seo">): string {
  const generation = slugify(model.generation_code);
  const modelSlug = slugify(model.modele);
  return `/bmw/${generation}/${modelSlug}?slug=${model.slug_seo}`;
}

export function getUnlockPath(
  model: Pick<VehicleModel, "generation_code" | "modele" | "slug_seo">,
): string {
  const returnPath = getModelPath(model);
  return `/debloquer?slug=${encodeURIComponent(model.slug_seo)}&return=${encodeURIComponent(returnPath)}`;
}

export function getEnginePath(family: string): string {
  return `/moteurs/${slugify(family)}`;
}
