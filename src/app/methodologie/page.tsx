import type { Metadata } from "next";
import Link from "next/link";
import { Disclaimer } from "@/components/Disclaimer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getMeta, getSources } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Méthodologie et sources",
  description:
    "Comment Volrix construit ses fiches, ses scores et ses estimations — avec limites et sources.",
  path: "/methodologie",
});

export default function MethodologiePage() {
  const meta = getMeta();
  const sources = getSources();

  return (
    <div className="container-page py-12">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Méthodologie" }]} />
      <div className="mt-2 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
            Transparence
          </p>
          <h1 className="display text-4xl font-semibold tracking-tight">Méthodologie</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">
            Volrix transforme une base éditoriale en outil décisionnel. Les données restent
            indicatives et datées.
          </p>
        </div>
        <div className="ink-band">
          <Disclaimer compact />
          <p className="mt-4 text-[13px] text-white/50">Base {meta.version_date}</p>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <article className="journey-card md:col-span-2 !min-h-0">
          <span className="giant" aria-hidden>
            01
          </span>
          <p className="text-[12px] font-semibold tracking-wide text-[var(--brand)]">Périmètre</p>
          <p className="relative mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--muted)]">
            {meta.scope}
          </p>
        </article>
        <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow)]">
          <p className="text-[12px] font-semibold tracking-wide text-[var(--brand)]">Limites</p>
          <h2 className="mt-2 text-[1.15rem] font-semibold">Ce que nous ne faisons pas</h2>
          <ul className="mt-4 space-y-2 text-[14px] text-[var(--muted)]">
            <li>• Inventer une donnée manquante</li>
            <li>• Présenter un km comme une échéance certaine</li>
            <li>• Publier une cote officielle</li>
            <li>• Conseiller la suppression d’antipollution</li>
          </ul>
        </article>
        <article className="ink-band !py-6">
          <p className="text-[12px] font-semibold tracking-wide text-[#7dd3c7]">Score</p>
          <h2 className="mt-2 text-[1.15rem] font-semibold">Score d’achat</h2>
          <p className="mt-3 text-[14px] leading-relaxed">
            Dix critères pondérés. Un signal bloquant force un verdict rouge.
          </p>
        </article>
        <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow)] md:col-span-2">
          <p className="text-[12px] font-semibold tracking-wide text-[var(--brand)]">Validation</p>
          <h2 className="mt-2 text-[1.15rem] font-semibold">Confiance</h2>
          <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-[var(--muted)]">
            Chaque faiblesse porte un niveau de confiance et un statut de validation. Les lignes
            non validées s’affichent comme « donnée à vérifier ».
          </p>
        </article>
      </div>

      <section className="mt-14">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h2 className="display text-2xl font-semibold">Sources</h2>
          <p className="text-[13px] text-[var(--muted)]">{sources.length} références</p>
        </div>
        <div className="catalog-grid sm:!grid-cols-2 lg:!grid-cols-3">
          {sources.map((source) => (
            <a
              key={source.id}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="catalog-tile !min-h-0"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--brand)]">
                {source.type}
              </p>
              <p className="mt-3 text-[15px] font-semibold">{source.id}</p>
              <p className="mt-2 text-[13px] text-[var(--muted)]">{source.usage}</p>
              <p className="link-brand mt-auto pt-5 text-[12px]">Ouvrir →</p>
            </a>
          ))}
        </div>
      </section>

      <p className="mt-12 text-[14px] text-[var(--muted)]">
        Pour identifier une config :{" "}
        <Link href="/trouver-une-bmw" className="link-brand">
          ouvrir le sélecteur
        </Link>
        .
      </p>
    </div>
  );
}
