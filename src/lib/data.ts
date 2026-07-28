import { readFileSync } from "fs";
import path from "path";
import type {
  BmwCheckDatabase,
  Engine,
  Fault,
  Generation,
  VehicleModel,
} from "./types";
import { parseGenerationCodes, slugify } from "./utils";

let cache: BmwCheckDatabase | null = null;

function loadDatabase(): BmwCheckDatabase {
  if (cache) return cache;
  const filePath = path.join(process.cwd(), "data", "bmw-check.json");
  cache = JSON.parse(readFileSync(filePath, "utf-8")) as BmwCheckDatabase;
  return cache;
}

export function getMeta() {
  return loadDatabase().meta;
}

export function getGenerations(): Generation[] {
  return loadDatabase().generations;
}

export function getEngines(): Engine[] {
  return loadDatabase().engines;
}

export function getModels(): VehicleModel[] {
  return loadDatabase().models;
}

export function getFaults(): Fault[] {
  return loadDatabase().faults;
}

export function getChecklist() {
  return loadDatabase().inspection_checklist;
}

export function getMaintenance() {
  return loadDatabase().maintenance;
}

export function getSources() {
  return loadDatabase().sources;
}

export function getSitePages() {
  return loadDatabase().site_pages;
}

export function getSeries(): string[] {
  return [...new Set(getModels().map((model) => model.serie))];
}

export function getModelsBySerie(serie: string): VehicleModel[] {
  return getModels().filter((model) => model.serie === serie);
}

export function getModelBySlug(slug: string): VehicleModel | undefined {
  return getModels().find((model) => model.slug_seo === slug);
}

export function getGenerationCodesFromModel(model: VehicleModel): string[] {
  return parseGenerationCodes(model.generation_code);
}

export function getGenerationsForModel(model: VehicleModel): Generation[] {
  const codes = getGenerationCodesFromModel(model);
  return getGenerations().filter((generation) =>
    codes.some(
      (code) =>
        generation.codes === code ||
        generation.codes.includes(code) ||
        code.includes(generation.codes),
    ),
  );
}

export function getEngineByFamily(family: string): Engine | undefined {
  const engines = getEngines();
  const exact = engines.find((engine) => engine.famille_moteur === family);
  if (exact) return exact;

  const tokens = family
    .split(/[\/,]|selon|ou/i)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2);

  return engines.find((engine) =>
    tokens.some(
      (token) =>
        engine.famille_moteur.includes(token) ||
        token.includes(engine.famille_moteur.split("/")[0].trim()),
    ),
  );
}

export function getEngineSlug(engine: Engine): string {
  return slugify(engine.famille_moteur);
}

export function getEngineBySlug(slug: string): Engine | undefined {
  return getEngines().find((engine) => getEngineSlug(engine) === slug);
}

export function getFaultSlug(fault: Fault, index: number): string {
  return `${slugify(fault.composant)}-${slugify(fault.faiblesse).slice(0, 48)}-${index}`;
}

export function getFaultBySlug(slug: string): (Fault & { slug: string; index: number }) | undefined {
  const faults = getFaults();
  for (let index = 0; index < faults.length; index += 1) {
    const fault = faults[index];
    const faultSlug = getFaultSlug(fault, index);
    if (faultSlug === slug) {
      return { ...fault, slug: faultSlug, index };
    }
  }
  return undefined;
}

function normalizeToken(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function textIncludesAny(haystack: string, needles: string[]): boolean {
  const normalized = normalizeToken(haystack);
  return needles.some((needle) => needle && normalized.includes(normalizeToken(needle)));
}

export function getFaultsForModel(model: VehicleModel): Array<Fault & { slug: string; index: number }> {
  const engineTokens = model.famille_moteur
    .split(/[\/,]|selon|ou/i)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2);

  const chassisTokens = getGenerationCodesFromModel(model);
  const serieToken = model.serie.replace("Série ", "Serie ");

  return getFaults()
    .map((fault, index) => ({ ...fault, slug: getFaultSlug(fault, index), index }))
    .filter((fault) => {
      const key = fault.famille_moteur_ou_chassis;
      if (textIncludesAny(key, engineTokens)) return true;
      if (textIncludesAny(key, chassisTokens)) return true;
      if (textIncludesAny(key, [serieToken, model.serie, model.modele])) return true;
      if (normalizeToken(key).includes("tous") || normalizeToken(key).includes("commun")) {
        return true;
      }
      return false;
    })
    .sort((a, b) => b.gravite_1_a_5 - a.gravite_1_a_5);
}

export function getFaultsForEngine(engine: Engine): Array<Fault & { slug: string; index: number }> {
  const tokens = engine.famille_moteur
    .split(/[\/,]/)
    .map((part) => part.trim())
    .filter(Boolean);

  return getFaults()
    .map((fault, index) => ({ ...fault, slug: getFaultSlug(fault, index), index }))
    .filter((fault) => textIncludesAny(fault.famille_moteur_ou_chassis, tokens))
    .sort((a, b) => b.gravite_1_a_5 - a.gravite_1_a_5);
}

export function getModelsForEngine(engine: Engine): VehicleModel[] {
  const tokens = engine.famille_moteur
    .split(/[\/,]/)
    .map((part) => part.trim())
    .filter(Boolean);

  return getModels().filter((model) => textIncludesAny(model.famille_moteur, tokens));
}

export function getMaintenanceForModel(model: VehicleModel) {
  const tokens = [
    ...getGenerationCodesFromModel(model),
    ...model.famille_moteur.split(/[\/,]/).map((part) => part.trim()),
    "Tous moteurs",
    "Tous",
  ];

  return getMaintenance().filter((item) => textIncludesAny(item.applications, tokens));
}

export function getPopularModels(limit = 6): VehicleModel[] {
  return [...getModels()]
    .filter((model) => model.validation_avant_publication.toLowerCase() === "oui")
    .sort((a, b) => b.score_fiabilite_sur_10 - a.score_fiabilite_sur_10)
    .slice(0, limit);
}

export function getComparableModels(model: VehicleModel, limit = 3): VehicleModel[] {
  return getModels()
    .filter(
      (candidate) =>
        candidate.slug_seo !== model.slug_seo &&
        (candidate.serie === model.serie ||
          candidate.carburant === model.carburant) &&
        Math.abs(candidate.score_fiabilite_sur_10 - model.score_fiabilite_sur_10) <= 2,
    )
    .slice(0, limit);
}

export function searchModels(query: string): VehicleModel[] {
  const q = normalizeToken(query);
  if (!q) return getModels();
  return getModels().filter((model) => {
    const blob = normalizeToken(
      [
        model.serie,
        model.generation_code,
        model.modele,
        model.famille_moteur,
        model.slug_seo,
        model.resume_achat,
      ].join(" "),
    );
    return blob.includes(q);
  });
}

export function getModelPath(model: VehicleModel): string {
  const generation = slugify(model.generation_code);
  const modelSlug = slugify(model.modele);
  return `/bmw/${generation}/${modelSlug}?slug=${model.slug_seo}`;
}

export function resolveModelFromParams(
  generation: string,
  modelSlug: string,
  explicitSlug?: string | null,
): VehicleModel | undefined {
  if (explicitSlug) {
    const bySlug = getModelBySlug(explicitSlug);
    if (bySlug) return bySlug;
  }

  return getModels().find((model) => {
    const generationMatch = slugify(model.generation_code) === generation;
    const modelMatch = slugify(model.modele) === modelSlug;
    return generationMatch && modelMatch;
  });
}

export function getStrengths(model: VehicleModel): string[] {
  const strengths: string[] = [];
  if (model.score_fiabilite_sur_10 >= 7.5) {
    strengths.push("Score de fiabilité éditorial au-dessus de la moyenne du segment.");
  }
  if (model.carburant.toLowerCase().includes("essence")) {
    strengths.push("Motorisation essence adaptée à un usage mixte ou plaisir.");
  }
  if (model.carburant.toLowerCase().includes("diesel")) {
    strengths.push("Motorisation diesel pertinente pour les kilométrages élevés.");
  }
  if (model.transmission.toLowerCase().includes("propulsion")) {
    strengths.push("Architecture propulsion, typique du caractère BMW.");
  }
  if (model.transmission.toLowerCase().includes("xdrive")) {
    strengths.push("Versions xDrive disponibles selon configuration.");
  }
  strengths.push(`Années approximatives couvertes : ${model.annees_approx}.`);
  strengths.push(`Contrôles prioritaires identifiés : ${model.controles_prioritaires}.`);
  return strengths.slice(0, 5);
}

export function aggregateRepairCost(faults: Fault[]): { min: number; max: number } {
  return faults.reduce(
    (acc, fault) => ({
      min: acc.min + (fault.cout_min_eur ?? 0),
      max: acc.max + (fault.cout_max_eur ?? 0),
    }),
    { min: 0, max: 0 },
  );
}
