"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadGarage, saveGarage, type GarageVehicle } from "@/components/garage";
import { Button } from "@/components/ui/Button";

export function GarageClient() {
  const [items, setItems] = useState<GarageVehicle[]>([]);

  useEffect(() => {
    const refresh = () => setItems(loadGarage());
    refresh();
    window.addEventListener("bmw-check-garage-updated", refresh);
    return () => window.removeEventListener("bmw-check-garage-updated", refresh);
  }, []);

  if (items.length === 0) {
    return (
      <div className="frame">
        <div className="frame-body">
          <p className="text-[var(--muted)]">Aucun véhicule sauvegardé pour le moment.</p>
          <Button href="/trouver-une-bmw" className="mt-4">
            Parcourir le catalogue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="list-ios">
      {items.map((item) => (
        <div key={item.id} className="px-5 py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <Link href={item.path} className="text-lg font-semibold hover:text-[var(--brand)]">
                {item.label}
              </Link>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Sauvé le {new Date(item.savedAt).toLocaleDateString("fr-FR")}
              </p>
              <label className="mt-3 block text-sm">
                <span className="text-[var(--muted)]">Km</span>
                <input
                  type="number"
                  className="field-input mt-2 max-w-[10rem]"
                  value={item.mileage ?? ""}
                  onChange={(event) => {
                    const mileage = Number(event.target.value) || undefined;
                    const next = items.map((entry) =>
                      entry.id === item.id ? { ...entry, mileage } : entry,
                    );
                    setItems(next);
                    saveGarage(next);
                  }}
                />
              </label>
              <textarea
                className="field-input mt-3 max-w-xl"
                rows={2}
                placeholder="Notes / travaux prévus…"
                value={item.notes ?? ""}
                onChange={(event) => {
                  const notes = event.target.value;
                  const next = items.map((entry) =>
                    entry.id === item.id ? { ...entry, notes } : entry,
                  );
                  setItems(next);
                  saveGarage(next);
                }}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button href={`/checklist/${item.slug}`} variant="secondary">
                Checklist
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  const next = items.filter((entry) => entry.id !== item.id);
                  setItems(next);
                  saveGarage(next);
                }}
              >
                Retirer
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
