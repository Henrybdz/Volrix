import Link from "next/link";
import {
  BadgeCheck,
  Check,
  ClipboardCheck,
  FileSearch,
  Lock,
  ShieldAlert,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { Badge } from "@/components/ui/Badge";
import { Disclaimer } from "@/components/Disclaimer";
import { formatUnlockPrice } from "@/lib/access";
import { formatEuro } from "@/lib/utils";
import type { VehicleModel } from "@/lib/types";

const INCLUDED = [
  {
    icon: ShieldAlert,
    title: "Points faibles prioritaires",
    text: "Gravité, symptômes et contrôles à faire avant de signer.",
  },
  {
    icon: Wallet,
    title: "Fourchettes de coûts",
    text: "Ordres de grandeur pour négocier avec des preuves.",
  },
  {
    icon: ClipboardCheck,
    title: "Checklist modèle",
    text: "Les points d’inspection adaptés à cette BMW.",
  },
  {
    icon: FileSearch,
    title: "Lecture d’achat",
    text: "Réserve budgétaire, fiabilité et axes de négociation.",
  },
] as const;

export function LockedModelPreview({
  model,
  unlockHref,
}: {
  model: VehicleModel;
  unlockHref: string;
}) {
  const price = formatUnlockPrice();

  return (
    <div className="mt-8 space-y-5">
      <section className="mk-panel overflow-hidden">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="border-b border-[var(--border)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge tone="accent">{model.serie}</Badge>
              <Badge>{model.generation_code}</Badge>
              <Badge tone="warning">Fiche verrouillée</Badge>
            </div>
            <h1 className="display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              BMW {model.generation_code} {model.modele}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)]">
              {model.resume_achat}
            </p>

            <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[#0e0e10] p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] text-[var(--muted)]">Aperçu flouté de la fiche</p>
                <Lock size={15} className="text-[var(--brand)]" />
              </div>
              <div className="relative mt-3 overflow-hidden rounded-[8px]">
                <div className="space-y-2 blur-[3.5px] select-none" aria-hidden>
                  <div className="h-3 w-[80%] rounded bg-white/15" />
                  <div className="h-3 w-full rounded bg-white/10" />
                  <div className="h-3 w-[60%] rounded bg-white/10" />
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="h-16 rounded bg-white/10" />
                    <div className="h-16 rounded bg-white/10" />
                    <div className="h-16 rounded bg-white/10" />
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0e10] via-transparent to-transparent" />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div className="flex flex-col items-center text-center">
              <ScoreGauge score={model.score_fiabilite_sur_10} label="Aperçu fiabilité" light />
              <p className="mt-3 text-[13px] text-[var(--muted)]">
                Réserve conseillée{" "}
                <span className="price-mark font-semibold">
                  {formatEuro(model.reserve_budget_conseillee_eur)}
                </span>
              </p>
            </div>

            <div className="mt-8 rounded-[12px] border border-[rgba(201,179,150,0.28)] bg-[#1a1814] p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-bright)]">
                Accès unique
              </p>
              <p className="price-mark display mt-2 text-4xl font-semibold">{price}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">
                Paiement une fois. Accès immédiat à la fiche complète de ce modèle.
              </p>
              <Button href={unlockHref} className="mt-5 w-full">
                <Lock size={16} />
                Débloquer la fiche — {price}
              </Button>
              <ul className="mt-4 space-y-2 text-[12px] text-white/70">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--brand)]" /> Sans abonnement
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--brand)]" /> Accès immédiat après paiement
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--brand)]" /> Données orientées décision d’achat
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {INCLUDED.map((item) => (
          <div key={item.title} className="mk-panel">
            <div className="mk-panel__intro">
              <span className="mk-icon">
                <item.icon size={20} strokeWidth={1.4} />
              </span>
              <div>
                <h2 className="mk-title mk-title--sm">{item.title}</h2>
                <p className="mk-desc">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="mk-panel">
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <span className="mk-icon">
              <BadgeCheck size={20} strokeWidth={1.4} />
            </span>
            <div>
              <p className="mk-kicker">Pourquoi débloquer</p>
              <h2 className="mk-title">Évitez une mauvaise affaire à {price}</h2>
              <p className="mk-desc max-w-xl">
                Une réparation imprévue coûte souvent bien plus. La fiche vous donne les points à
                contrôler et les montants pour négocier.
              </p>
            </div>
          </div>
          <Button href={unlockHref}>
            <Sparkles size={16} />
            Continuer vers le paiement
          </Button>
        </div>
        <div className="border-t border-[var(--border)] px-6 py-4 sm:px-7">
          <Disclaimer compact />
        </div>
      </section>

      <p className="text-center text-[13px] text-[var(--muted)]">
        Déjà prêt ?{" "}
        <Link href={unlockHref} className="link-brand">
          Ouvrir la page de paiement
        </Link>
      </p>
    </div>
  );
}
