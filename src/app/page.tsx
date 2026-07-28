import { LandingHome } from "@/components/LandingHome";
import { formatUnlockPrice } from "@/lib/access";
import { getLatestArticles } from "@/lib/articles";
import {
  getChecklist,
  getFaultsForModel,
  getModels,
  getPopularModels,
  getSeries,
} from "@/lib/data";

export default function HomePage() {
  const popular = getPopularModels(6);
  const featured = popular[0];
  const faults = featured ? getFaultsForModel(featured).slice(0, 4) : [];
  const checklist = getChecklist().slice(0, 5);

  return (
    <LandingHome
      models={getModels()}
      series={getSeries()}
      popular={popular}
      featured={featured}
      faults={faults}
      checklist={checklist}
      unlockPrice={formatUnlockPrice()}
      articles={getLatestArticles(2)}
    />
  );
}
