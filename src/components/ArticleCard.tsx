import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { formatArticleDate, type Article } from "@/lib/articles";
import { cn } from "@/lib/utils";

const CATEGORY_STYLE: Record<
  string,
  { accent: string; soft: string; label: string }
> = {
  "Points faibles": {
    accent: "#ef4444",
    soft: "rgba(239, 68, 68, 0.16)",
    label: "Risques",
  },
  Checklist: {
    accent: "#c9b396",
    soft: "rgba(201, 179, 150, 0.16)",
    label: "Contrôle",
  },
  Méthode: {
    accent: "#a89888",
    soft: "rgba(168, 152, 136, 0.16)",
    label: "Méthode",
  },
  Coûts: {
    accent: "#8fbc8f",
    soft: "rgba(143, 188, 143, 0.16)",
    label: "Budget",
  },
  Conseils: {
    accent: "#9db4a0",
    soft: "rgba(157, 180, 160, 0.16)",
    label: "Conseil",
  },
  Négociation: {
    accent: "#d4a574",
    soft: "rgba(212, 165, 116, 0.16)",
    label: "Négociation",
  },
};

function styleFor(category: string) {
  return (
    CATEGORY_STYLE[category] ?? {
      accent: "#c9b396",
      soft: "rgba(201, 179, 150, 0.16)",
      label: category,
    }
  );
}

export function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  const tone = styleFor(article.category);

  return (
    <Link
      href={`/actualites/${article.slug}`}
      className={cn("news-card group", featured && "news-card--featured")}
      style={
        {
          "--news-accent": tone.accent,
          "--news-soft": tone.soft,
        } as CSSProperties
      }
    >
      <div className="news-card__media" aria-hidden>
        <span className="news-card__orb" />
        <span className="news-card__orb news-card__orb--2" />
        <span className="news-card__tag">{tone.label}</span>
      </div>

      <div className="news-card__body">
        <p className="news-card__meta">
          <span>{formatArticleDate(article.date)}</span>
          <span className="inline-flex items-center gap-1">
            <Clock3 size={12} />
            {article.readMinutes} min
          </span>
        </p>
        <h3 className="news-card__title">{article.title}</h3>
        <p className="news-card__excerpt">{article.excerpt}</p>
        <span className="news-card__cta">
          Lire l’article
          <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
