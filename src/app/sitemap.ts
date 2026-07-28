import { getEngines, getEngineSlug, getFaults, getFaultSlug, getModels, getModelPath } from "@/lib/data";
import { getArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/trouver-une-bmw",
    "/score-achat",
    "/comparer",
    "/cout-entretien",
    "/methodologie",
    "/checklist/generique",
    "/actualites",
    ...getArticles().map((article) => `/actualites/${article.slug}`),
  ];

  const modelRoutes = getModels().map((model) => getModelPath(model).split("?")[0]);
  const engineRoutes = getEngines().map((engine) => `/moteurs/${getEngineSlug(engine)}`);
  const faultRoutes = getFaults().map((fault, index) => `/problemes/${getFaultSlug(fault, index)}`);

  return [...staticRoutes, ...modelRoutes, ...engineRoutes, ...faultRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));
}
