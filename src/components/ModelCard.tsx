import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import type { VehicleModel } from "@/lib/types";
import { getModelPath } from "@/lib/client-paths";
import { formatEuro, cn } from "@/lib/utils";
import { formatUnlockPrice } from "@/lib/access";

export function ModelCard({
  model,
  featured = false,
}: {
  model: VehicleModel;
  featured?: boolean;
}) {
  return (
    <Link
      href={getModelPath(model)}
      className={cn("catalog-tile group", featured && "featured")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide",
              featured
                ? "bg-white/12 text-white/85"
                : "bg-[var(--brand-soft)] text-[var(--brand)]",
            )}
          >
            {model.serie}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold",
              featured ? "bg-white/10 text-white/75" : "bg-white/5 text-[var(--brand-bright)]",
            )}
          >
            <Lock size={11} />
            Rapport {formatUnlockPrice()}
          </span>
        </div>
        <ArrowUpRight
          size={18}
          className={cn(
            "shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            featured ? "text-white/50" : "text-[var(--muted)]",
          )}
        />
      </div>

      <div className="mt-auto pt-8">
        <p className="display text-[1.35rem] font-semibold leading-tight tracking-tight sm:text-[1.45rem]">
          {model.generation_code} {model.modele}
        </p>
        <p className={cn("mt-2 text-[13px]", featured ? "text-white/60" : "text-[var(--muted)]")}>
          {model.famille_moteur}
          <span className="mx-1.5 opacity-40">·</span>
          {model.annees_approx}
        </p>
      </div>

      <div
        className={cn(
          "mt-5 flex items-end justify-between gap-3 border-t pt-4",
          featured ? "border-white/12" : "border-[var(--border)]",
        )}
      >
        <div>
          <p className={cn("text-[11px]", featured ? "text-white/45" : "text-[var(--muted)]")}>
            Fiabilité
          </p>
          <p className="mt-0.5 text-[1.35rem] font-semibold tabular-nums leading-none">
            {model.score_fiabilite_sur_10}
            <span
              className={cn(
                "text-[13px] font-medium",
                featured ? "text-white/40" : "text-[var(--muted)]",
              )}
            >
              /10
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className={cn("text-[11px]", featured ? "text-white/45" : "text-[var(--muted)]")}>
            Réserve
          </p>
          <p
            className={cn(
              "mt-0.5 text-[15px] font-semibold tabular-nums",
              featured ? "text-[#7dd3c7]" : "price-mark",
            )}
          >
            {formatEuro(model.reserve_budget_conseillee_eur)}
          </p>
          <p
            className={cn(
              "mt-1 text-[11px] font-medium",
              featured ? "text-white/55" : "text-[var(--brand-bright)]",
            )}
          >
            Débloquer la fiche →
          </p>
        </div>
      </div>
    </Link>
  );
}

export function ModelCardGrid({
  models,
  featuredFirst = false,
}: {
  models: VehicleModel[];
  featuredFirst?: boolean;
}) {
  return (
    <div className={cn("catalog-grid", featuredFirst && "featured-first")}>
      {models.map((model, index) => (
        <ModelCard
          key={model.slug_seo}
          model={model}
          featured={featuredFirst && index === 0}
        />
      ))}
    </div>
  );
}
