export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: "chaine-de-distribution-n47-ce-quil-faut-verifier",
    title: "Chaîne de distribution N47 : ce qu’il faut vraiment vérifier",
    excerpt:
      "Bruit au démarrage, historique d’entretien et devis : comment cadrer le risque sur les diesels BMW concernés.",
    category: "Points faibles",
    date: "2026-07-12",
    readMinutes: 6,
    body: [
      "Sur plusieurs BMW diesel des années 2000–2010, la famille N47 concentre une part importante des alertes acheteurs. Le symptôme le plus cité reste un bruit de chaînes au démarrage à froid, mais l’absence de bruit ne suffit pas à conclure.",
      "Avant l’essai, demandez les factures liées à la distribution, la pompe à huile haute pression et les galets. Un carnet incomplet n’est pas un refus automatique, mais il doit faire baisser le prix ou augmenter votre réserve de budget.",
      "Pendant l’essai, privilégiez un démarrage à froid réel. Écoutez les premières secondes, puis le ralenti. Un bruit qui disparaît trop vite peut masquer une usure déjà avancée.",
      "Côté négociation, isolez un devis de remplacement (pièces + main-d’œuvre) et soustrayez-le du prix affiché. C’est exactement le type d’arbitrage que Volrix aide à objectiver dans chaque fiche modèle.",
    ],
  },
  {
    slug: "checklist-avant-achat-bmw-occasion",
    title: "Checklist avant achat : les 12 contrôles qui changent tout",
    excerpt:
      "De la carrosserie au diagnostic OBD, une méthode courte pour inspecter une BMW d’occasion sans improviser.",
    category: "Checklist",
    date: "2026-07-08",
    readMinutes: 5,
    body: [
      "Une bonne checklist ne remplace pas un professionnel, mais elle structure l’essai et évite les oublis coûteux. Commencez par l’extérieur : alignement des panneaux, traces de reprise peinture, état des pneumatiques et usure irrégulière.",
      "Sous le capot, regardez les fuites, l’état des durites, le niveau et la couleur de l’huile, puis les fluides. Sur BMW, l’historique d’entretien vaut souvent plus qu’un discours vendeur.",
      "Sur la route, validez les montées en température, les à-coups boîte, les bruits de trains et le comportement du freinage. Notez tout immédiatement : la mémoire sélective arrange toujours le vendeur.",
      "Terminez par un diagnostic OBD et une lecture des options. Une voiture “propre” en apparence peut cacher des défauts intermittents déjà mémorisés.",
    ],
  },
  {
    slug: "comprendre-le-score-achat-volrix",
    title: "Comprendre le score d’achat Volrix avant de signer",
    excerpt:
      "Fiabilité, budget, historique et drapeaux rouges : comment lire le score pour décider plus vite.",
    category: "Méthode",
    date: "2026-07-02",
    readMinutes: 4,
    body: [
      "Le score d’achat n’est pas une note esthétique. Il synthétise des critères opérationnels : fiabilité mécanique connue, réserve de budget, état documentaire et signaux bloquants.",
      "Un score élevé avec une réserve importante reste un signal d’alerte : la voiture peut être “bonne”, mais chère à sécuriser. À l’inverse, un score moyen avec un prix déjà décoté peut rester intéressant.",
      "Utilisez le score comme filtre, pas comme verdict. Croisez-le avec la checklist et les points faibles du moteur / châssis avant de proposer une offre.",
      "Sur Volrix, chaque fiche débloque aussi le détail des coûts et des contrôles associés pour transformer le score en plan d’action concret.",
    ],
  },
  {
    slug: "budget-entretien-bmw-sur-deux-ans",
    title: "Budget entretien BMW : estimer 24 mois sans se tromper",
    excerpt:
      "Révisions, usure et imprévus mécaniques : une méthode simple pour cadrer le vrai coût de possession.",
    category: "Coûts",
    date: "2026-06-24",
    readMinutes: 5,
    body: [
      "Le prix d’achat n’est que la partie visible. Sur 24 mois, ajoutez révisions constructeur (ou équivalent qualité), freins, pneumatiques, et une provision pour les faiblesses connues du modèle.",
      "Travaillez en trois scénarios : prudent, normal, optimiste. Le scénario prudent n’est pas du pessimisme ; c’est votre marge de négociation et de sécurité.",
      "Les BMW d’occasion “bon marché” deviennent chères quand l’acheteur sous-estime la réserve. Mieux vaut acheter un peu plus cher une voiture documentée qu’économiser 800 € pour en perdre 2 500 ensuite.",
      "Le calculateur Volrix aide à visualiser ce budget selon le modèle, pour décider avec des chiffres plutôt qu’au feeling.",
    ],
  },
  {
    slug: "xdrive-ou-propulsion-que-choisir",
    title: "xDrive ou propulsion : que choisir en occasion ?",
    excerpt:
      "Motricité, entretien, usages urbains et budget : les vrais critères pour trancher sans dogmatisme.",
    category: "Conseils",
    date: "2026-06-18",
    readMinutes: 5,
    body: [
      "La propulsion reste souvent plus légère et plus simple. Le xDrive apporte de la motricité, utile en montagne ou sur routes dégradées, mais peut impliquer plus de complexité mécanique.",
      "En ville, l’écart d’usage est parfois faible. Sur autoroute humide ou routes de montagne, le xDrive change réellement le feeling et la confiance.",
      "Côté occasion, regardez l’entretien spécifique (boîte de transfert, cardans, différentiels) et le kilométrage. Un xDrive négligé coûte plus cher à rattraper.",
      "Le bon choix dépend de votre usage réel, pas du prestige de la transmission. Volrix vous aide à croiser modèle, moteur et budget pour trancher.",
    ],
  },
  {
    slug: "negocier-le-prix-dune-bmw-avec-des-preuves",
    title: "Négocier le prix d’une BMW avec des preuves, pas des émotions",
    excerpt:
      "Devis, points faibles et réserve : une méthode de négociation claire pour obtenir une vraie décote.",
    category: "Négociation",
    date: "2026-06-10",
    readMinutes: 6,
    body: [
      "Une négociation efficace s’appuie sur des faits observables : défauts constatés, entretien manquant, devis de remise en état, et prix de marché du modèle.",
      "Préparez une liste courte (3 à 5 points maximum). Trop d’arguments diluent le message. Chaque point doit avoir une preuve ou un ordre de grandeur de coût.",
      "Annoncez une offre globale, pas une ristourne floue. Exemple : “Je propose X € en l’état, car Y et Z restent à traiter.” Cela cadre la discussion.",
      "Si le vendeur refuse toute discussion sur des points objectifs, c’est aussi une information : passez à l’annonce suivante. Il y a toujours une autre BMW.",
    ],
  },
];

export function getArticles(): Article[] {
  return ARTICLES;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getLatestArticles(limit = 2): Article[] {
  return [...ARTICLES]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, limit);
}

export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}
