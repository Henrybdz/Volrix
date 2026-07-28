import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  formatArticleDate,
  getArticleBySlug,
  getArticles,
} from "@/lib/articles";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return createMetadata({ title: "Article introuvable", description: "" });
  return createMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/actualites/${article.slug}`,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <div className="container-page py-12">
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Actualités", href: "/actualites" },
          { label: article.title },
        ]}
      />

      <article className="mx-auto mt-8 max-w-3xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
          {article.category}
        </p>
        <h1 className="display mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-[14px] text-[var(--muted)]">
          {formatArticleDate(article.date)} · {article.readMinutes} min de lecture
        </p>
        <p className="mt-6 text-[16px] leading-relaxed text-white/80">{article.excerpt}</p>

        <div className="mt-8 space-y-5 border-t border-[var(--border)] pt-8">
          {article.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-[15px] leading-relaxed text-[var(--muted)]">
              {paragraph}
            </p>
          ))}
        </div>

        <Link
          href="/actualites"
          className="mt-10 inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--brand-bright)] hover:text-white"
        >
          <ArrowLeft size={15} />
          Toutes les actualités
        </Link>
      </article>
    </div>
  );
}
