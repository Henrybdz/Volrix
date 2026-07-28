export type Meta = {
  project: string;
  version_date: string;
  scope: string;
  warning: string;
};

export type Generation = {
  serie: string;
  codes: string;
  carrosserie: string;
  debut: number;
  fin: number | null;
  architecture: string;
  generation: string;
  positionnement: string;
  note: string;
  source: string;
};

export type Engine = {
  famille_moteur: string;
  carburant: string;
  architecture: string;
  injection: string;
  periode: string;
  modeles_typiques: string;
  verdict: string;
  score_fiabilite_sur_10: number;
  risques_principaux: string;
  source_technique: string;
  validation_avant_publication: string;
};

export type VehicleModel = {
  serie: string;
  generation_code: string;
  modele: string;
  annees_approx: string;
  famille_moteur: string;
  carburant: string;
  puissance_approx_ch: string;
  transmission: string;
  boites_courantes: string;
  score_fiabilite_sur_10: number;
  reserve_budget_conseillee_eur: number;
  resume_achat: string;
  controles_prioritaires: string;
  slug_seo: string;
  source_generation: string;
  validation_avant_publication: string;
};

export type Fault = {
  famille_moteur_ou_chassis: string;
  systeme: string;
  composant: string;
  faiblesse: string;
  kilometrage_min_km: number | null;
  kilometrage_max_km: number | null;
  symptomes: string;
  controle_achat: string;
  gravite_1_a_5: number;
  cout_min_eur: number | null;
  cout_max_eur: number | null;
  argument_negociation: string;
  prevention_entretien: string;
  niveau_confiance: string;
  applications: string;
  source: string;
  validation_avant_publication: string;
};

export type ChecklistItem = {
  category: string;
  item: string;
  weight: number;
  method: string;
  red_flag: string;
  level: string;
};

export type MaintenanceItem = {
  operation: string;
  applications: string;
  intervalle_recommande: string;
  note: string;
  cout_min_eur: number | null;
  cout_max_eur: number | null;
  validation_avant_publication: string;
};

export type SitePage = {
  page: string;
  route: string;
  objectif: string;
  exigences_seo_ux: string;
  indexation: string;
};

export type Source = {
  id: string;
  usage: string;
  url: string;
  type: string;
};

export type BmwCheckDatabase = {
  meta: Meta;
  generations: Generation[];
  engines: Engine[];
  models: VehicleModel[];
  faults: Fault[];
  inspection_checklist: ChecklistItem[];
  maintenance: MaintenanceItem[];
  site_pages: SitePage[];
  sources: Source[];
};

export type ScoreCriterion = {
  id: string;
  label: string;
  weight: number;
  description: string;
};

export type BlockingFlag = {
  id: string;
  label: string;
};
