export const UNLOCK_PRICE_EUR = 5.99;
export const UNLOCK_COOKIE = "volrix_unlocks";
export const UNLOCK_STORAGE_KEY = "volrix-unlocks";

export function formatUnlockPrice(): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(UNLOCK_PRICE_EUR);
}

export function parseUnlockCookie(value?: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function serializeUnlocks(slugs: string[]): string {
  return JSON.stringify([...new Set(slugs)]);
}
