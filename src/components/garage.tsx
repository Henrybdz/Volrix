"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "bmw-check-garage";

export type GarageVehicle = {
  id: string;
  label: string;
  slug: string;
  path: string;
  mileage?: number;
  notes?: string;
  savedAt: string;
};

export function loadGarage(): GarageVehicle[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GarageVehicle[]) : [];
  } catch {
    return [];
  }
}

export function saveGarage(items: GarageVehicle[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("bmw-check-garage-updated"));
}

export function SaveToGarageButton({
  label,
  slug,
  path,
}: {
  label: string;
  slug: string;
  path: string;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(loadGarage().some((item) => item.slug === slug));
  }, [slug]);

  return (
    <Button
      variant={saved ? "secondary" : "primary"}
      onClick={() => {
        const current = loadGarage();
        if (current.some((item) => item.slug === slug)) {
          saveGarage(current.filter((item) => item.slug !== slug));
          setSaved(false);
          return;
        }
        saveGarage([
          {
            id: crypto.randomUUID(),
            label,
            slug,
            path,
            savedAt: new Date().toISOString(),
          },
          ...current,
        ]);
        setSaved(true);
      }}
    >
      {saved ? "Retiré du garage" : "Sauver dans le garage"}
    </Button>
  );
}
