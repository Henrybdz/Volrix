import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer } from "@/components/Disclaimer";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { getFaultBySlug, getFaults, getFaultSlug } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { confidenceTone, formatEuro, formatKm, severityLabel } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getFaults().map((fault, index) => ({ slug: getFaultSlug(fault, index) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const fault = getFaultBySlug(slug);
  if (!fault) return createMetadata({ title: "Problème introuvable", description: "" });
  return createMetadata({
    title: `${fault.composant} — ${fault.faiblesse}`,
    description: `${fault.symptomes} Contrôle : ${fault.controle_achat}`,
    path: `/problemes/${slug}`,
  });
}

export default async function FaultPage({ params }: Props) {
  const { slug } = await params;
  const fault = getFaultBySlug(slug);
  if (!fault) notFound();

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Problèmes", href: "/trouver-une-bmw" },
          { label: fault.composant },
        ]}
      />

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge tone="accent">{fault.systeme}</Badge>
        <Badge tone={fault.gravite_1_a_5 >= 4 ? "danger" : "warning"}>
          Gravité {fault.gravite_1_a_5}/5 · {severityLabel(fault.gravite_1_a_5)}
        </Badge>
        <Badge tone={confidenceTone(fault.niveau_confiance)}>{fault.niveau_confiance}</Badge>
      </div>

      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight">{fault.faiblesse}</h1>
      <p className="mt-3 text-[var(--muted)]">
        {fault.famille_moteur_ou_chassis} · {fault.composant}
      </p>

      <div className="mt-8">
        <Disclaimer />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Kilométrage observé", `${formatKm(fault.kilometrage_min_km)} – ${formatKm(fault.kilometrage_max_km)}`],
          ["Coût estimé", `${formatEuro(fault.cout_min_eur)} – ${formatEuro(fault.cout_max_eur)}`],
          ["Applications", fault.applications],
          ["Validation", fault.validation_avant_publication],
        ].map(([label, value]) => (
          <Card key={label as string}>
            <p className="text-xs text-[var(--muted)]">{label}</p>
            <p className="mt-2 font-medium">{value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold">Symptômes</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{fault.symptomes}</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Contrôle avant achat</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{fault.controle_achat}</p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Argument de négociation</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {fault.argument_negociation}
          </p>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Prévention / entretien</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {fault.prevention_entretien}
          </p>
        </Card>
      </div>

      <Card className="mt-8">
        <h2 className="text-xl font-semibold">Source</h2>
        <a href={fault.source} target="_blank" rel="noreferrer" className="mt-3 text-sm text-[var(--accent)]">
          {fault.source}
        </a>
        <p className="mt-4 text-sm text-[var(--muted)]">
          Retour catalogue : <Link href="/trouver-une-bmw">trouver une BMW</Link>
        </p>
      </Card>
    </div>
  );
}
