import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleCard } from "@/components/ArticleCard";
import { Button } from "@/components/ui/Button";
import { getArticles } from "@/lib/articles";
import { createMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = createMetadata({
  title: "Actualités BMW occasion",
  description:
    "Guides et analyses Volrix : points faibles, checklist, score d’achat, budget entretien et négociation.",
  path: "/actualites",
});

export default function ActualitesPage() {
  const articles = getArticles().sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="container-page py-12">
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Actualités" }]} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
            Actualités
          </p>
          <h1 className="display mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Guides et analyses pour acheter mieux
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">
            Points faibles, checklist, coûts et méthode — des articles concrets, sans blabla.
          </p>
        </div>
        <Button href="/trouver-une-bmw" variant="secondary">
          Analyser une BMW
          <ArrowRight size={14} />
        </Button>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article, index) => (
          <ArticleCard key={article.slug} article={article} featured={index < 2} />
        ))}
      </div>
    </div>
  );
}
