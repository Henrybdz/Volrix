"use client";

import { useMemo, useState } from "react";
import type { ChecklistItem } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

type Props = {
  vehicleLabel: string;
  items: ChecklistItem[];
};

export function ChecklistClient({ vehicleLabel, items }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const progress = useMemo(() => {
    const total = items.length;
    const done = items.filter((item) => checked[`${item.category}-${item.item}`]).length;
    return { total, done, ratio: total ? Math.round((done / total) * 100) : 0 };
  }, [checked, items]);

  const categories = [...new Set(items.map((item) => item.category))];

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <Badge tone="accent">{progress.ratio}% complété</Badge>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {progress.done}/{progress.total} points · {vehicleLabel}
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => window.print()}
        >
          Imprimer / PDF
        </Button>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-black/[0.06] no-print">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
          style={{ width: `${progress.ratio}%` }}
        />
      </div>

      <div className="space-y-8">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="mb-4 text-xl font-semibold">{category}</h2>
            <div className="space-y-3">
              {items
                .filter((item) => item.category === category)
                .map((item) => {
                  const key = `${item.category}-${item.item}`;
                  return (
                    <Card key={key} className="p-4 sm:p-5">
                      <label className="flex cursor-pointer gap-4">
                        <input
                          type="checkbox"
                          className="mt-1 h-5 w-5 rounded border-[var(--border)]"
                          checked={Boolean(checked[key])}
                          onChange={(event) =>
                            setChecked((prev) => ({ ...prev, [key]: event.target.checked }))
                          }
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-medium">{item.item}</p>
                            <Badge tone={item.level === "Bloquant" ? "danger" : "neutral"}>
                              {item.level}
                            </Badge>
                            <Badge>Poids {item.weight}</Badge>
                          </div>
                          <p className="mt-2 text-sm text-[var(--muted)]">{item.method}</p>
                          <p className="mt-2 text-sm text-[var(--danger)]">
                            Signal d’alerte : {item.red_flag}
                          </p>
                          <textarea
                            className="mt-3 w-full rounded-2xl border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)] no-print"
                            rows={2}
                            placeholder="Notes d’inspection…"
                            value={notes[key] ?? ""}
                            onChange={(event) =>
                              setNotes((prev) => ({ ...prev, [key]: event.target.value }))
                            }
                          />
                        </div>
                      </label>
                    </Card>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
