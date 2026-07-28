"use client";

import { useState } from "react";
import {
  BadgeCheck,
  Check,
  ClipboardCheck,
  CreditCard,
  Lock,
  Shield,
  ShieldAlert,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatUnlockPrice } from "@/lib/access";

const BENEFITS = [
  {
    icon: ShieldAlert,
    title: "Faiblesses & gravité",
    text: "Les points critiques du modèle, avec symptômes et contrôles.",
  },
  {
    icon: Wallet,
    title: "Coûts estimés",
    text: "Fourchettes utiles pour construire une offre solide.",
  },
  {
    icon: ClipboardCheck,
    title: "Checklist d’inspection",
    text: "Une liste actionnable avant et pendant l’essai.",
  },
  {
    icon: BadgeCheck,
    title: "Aide à la négociation",
    text: "Réserve budgétaire et lecture d’achat pour trancher.",
  },
] as const;

export function UnlockCheckout({
  slug,
  label,
  returnPath,
  canceled = false,
}: {
  slug: string;
  label: string;
  returnPath: string;
  canceled?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const price = formatUnlockPrice();

  async function pay() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, returnPath }),
      });
      const data = (await response.json()) as { checkoutUrl?: string; error?: string };
      if (!response.ok || !data.checkoutUrl) {
        setError(data.error || "Impossible de démarrer le paiement");
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Erreur réseau");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 max-w-2xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
          Paiement sécurisé
        </p>
        <h1 className="display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Débloquez la fiche complète
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
          Accès immédiat à <span className="font-semibold text-white">{label}</span> — points
          faibles, coûts, checklist et lecture d’achat.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="mk-panel">
          <div className="border-b border-[var(--border)] px-6 py-5">
            <p className="mk-kicker">Inclus dans votre accès</p>
            <h2 className="mk-title">Tout ce qu’il faut pour décider</h2>
          </div>
          <ul className="grid gap-0 sm:grid-cols-2">
            {BENEFITS.map((item) => (
              <li
                key={item.title}
                className="flex gap-3 border-b border-[var(--border)] p-5 sm:odd:border-r"
              >
                <span className="mk-icon !h-10 !w-10">
                  <item.icon size={18} strokeWidth={1.45} />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="space-y-2.5 px-6 py-5 text-[13px] text-white/75">
            <p className="flex items-center gap-2">
              <Check size={15} className="text-[var(--brand)]" /> Paiement unique, sans abonnement
            </p>
            <p className="flex items-center gap-2">
              <Check size={15} className="text-[var(--brand)]" /> Accès rattaché à ce modèle
            </p>
            <p className="flex items-center gap-2">
              <Check size={15} className="text-[var(--brand)]" /> Idéal avant un essai ou une offre
            </p>
          </div>
        </section>

        <aside className="mk-panel mk-panel--accent h-fit lg:sticky lg:top-24">
          <div className="p-6">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[11px] bg-[var(--brand-soft)] text-[var(--brand-bright)]">
              <Lock size={20} strokeWidth={1.5} />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-bright)]">
              Offre fiche
            </p>
            <p className="price-mark display mt-2 text-5xl font-semibold tracking-tight">{price}</p>
            <p className="mt-2 text-[13px] text-[var(--muted)]">TTC · paiement en une fois</p>

            <div className="mt-5 rounded-[10px] border border-[var(--border)] bg-[#0e0e10] px-4 py-3">
              <p className="text-[13px] font-medium text-white">{label}</p>
              <p className="mt-1 text-[12px] text-[var(--muted)]">Fiche modèle complète</p>
            </div>

            {canceled ? (
              <p className="mt-4 rounded-[8px] border border-[rgba(245,158,11,0.35)] bg-[rgba(245,158,11,0.1)] px-3 py-2 text-[13px] text-[var(--warning)]">
                Paiement annulé. Vous pouvez réessayer quand vous voulez.
              </p>
            ) : null}
            {error ? (
              <p className="mt-4 text-[14px] text-[var(--danger)]">{error}</p>
            ) : null}

            <Button className="mt-6 w-full" onClick={pay}>
              <CreditCard size={16} />
              {loading ? "Redirection…" : `Payer ${price} et débloquer`}
            </Button>

            <ul className="mt-5 space-y-2.5 text-[12px] text-white/65">
              <li className="flex items-center gap-2">
                <Shield size={14} className="text-[var(--brand-bright)]" /> Paiement sécurisé
              </li>
              <li className="flex items-center gap-2">
                <Sparkles size={14} className="text-[var(--brand-bright)]" /> Accès immédiat après validation
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck size={14} className="text-[var(--brand-bright)]" /> Sans engagement
              </li>
            </ul>

            <p className="mt-5 text-[11px] leading-relaxed text-white/40">
              Sans clé Stripe configurée, le parcours bascule en mode démo local pour les tests.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
