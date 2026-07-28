import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatEuro(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return "À vérifier";
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatKm(value: number | null | undefined): string {
  if (value == null) return "n/c";
  return `${new Intl.NumberFormat("fr-FR").format(value)} km`;
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function parseGenerationCodes(code: string): string[] {
  return code
    .split(/[\/,&]| et /i)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function confidenceTone(level: string): "success" | "warning" | "danger" | "neutral" {
  const normalized = level.toLowerCase();
  if (normalized.includes("élev") || normalized.includes("eleve") || normalized.includes("haut")) {
    return "success";
  }
  if (normalized.includes("moyen") || normalized.includes("modér")) {
    return "warning";
  }
  if (normalized.includes("faible") || normalized.includes("bas")) {
    return "danger";
  }
  return "neutral";
}

export function severityLabel(severity: number): string {
  if (severity >= 5) return "Critique";
  if (severity >= 4) return "Élevé";
  if (severity >= 3) return "Modéré";
  if (severity >= 2) return "Faible";
  return "Mineur";
}
