"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  Calculator,
  CarFront,
  Check,
  ChevronDown,
  Circle,
  CircleDollarSign,
  ClipboardCheck,
  Cog,
  FileSearch,
  Fuel,
  Gauge,
  HeartHandshake,
  ListChecks,
  Newspaper,
  Play,
  ScanSearch,
  Search,
  Settings2,
  ShieldAlert,
  Sparkles,
  Warehouse,
} from "lucide-react";
import { VehicleSelector } from "@/components/VehicleSelector";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard } from "@/components/ArticleCard";
import { Button } from "@/components/ui/Button";
import { getModelPath } from "@/lib/client-paths";
import { type Article } from "@/lib/articles";
import { formatEuro, severityLabel } from "@/lib/utils";
import type { ChecklistItem, Fault, VehicleModel } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  models: VehicleModel[];
  series: string[];
  popular: VehicleModel[];
  featured?: VehicleModel;
  faults: Array<Fault & { slug: string }>;
  checklist: ChecklistItem[];
  unlockPrice: string;
  articles: Article[];
};

const METHOD_STEPS = [
  {
    index: "01",
    title: "Identifier",
    text: "Série, châssis, moteur : trouvez exactement la BMW de l’annonce.",
    tone: "home-step--a",
    icon: Search,
  },
  {
    index: "02",
    title: "Inspecter",
    text: "Points faibles, checklist et coûts pour cadrer l’essai sans improviser.",
    tone: "home-step--b",
    icon: ListChecks,
  },
  {
    index: "03",
    title: "Décider",
    text: "Score, réserve et négociation : une lecture claire avant de signer.",
    tone: "home-step--c",
    icon: BadgeCheck,
  },
] as const;

const VALUES = [
  {
    icon: BookOpenCheck,
    title: "Données d’experts",
    text: "Faiblesses, contrôles et sources pour décider sans improvisation.",
  },
  {
    icon: Calculator,
    title: "Outils puissants",
    text: "Score, calculateur et checklist pour cadrer l’achat.",
  },
  {
    icon: CircleDollarSign,
    title: "Économisez",
    text: "Repérez les coûts cachés avant de signer.",
  },
  {
    icon: HeartHandshake,
    title: "Passion BMW",
    text: "Un parcours pensé pour l’occasion, pas une fiche générique.",
  },
] as const;

function HeroMotion() {
  return (
    <div className="mk-motion" aria-hidden>
      <div className="mk-motion__base" />
      <div className="mk-orb mk-orb--a" />
      <div className="mk-orb mk-orb--b" />
      <div className="mk-orb mk-orb--c" />
      <div className="mk-orb mk-orb--d" />

      <div className="mk-beams">
        <span className="mk-beam mk-beam--1" />
        <span className="mk-beam mk-beam--2" />
        <span className="mk-beam mk-beam--3" />
      </div>

      <div className="mk-particles">
        {Array.from({ length: 12 }).map((_, index) => (
          <span key={index} className="mk-particle" style={{ "--i": index } as CSSProperties} />
        ))}
      </div>

      <svg className="mk-orbit mk-orbit--main" viewBox="0 0 800 800">
        <circle className="mk-orbit-ring mk-orbit-ring--1" cx="400" cy="400" r="210" />
        <circle className="mk-orbit-ring mk-orbit-ring--2" cx="400" cy="400" r="290" />
        <circle className="mk-orbit-ring mk-orbit-ring--3" cx="400" cy="400" r="360" />
        <circle className="mk-orbit-dot" cx="610" cy="400" r="5" />
        <circle className="mk-orbit-dot mk-orbit-dot--soft" cx="400" cy="110" r="3.5" />
        <circle className="mk-orbit-dot mk-orbit-dot--soft" cx="190" cy="400" r="3.5" />
        <circle className="mk-orbit-dot" cx="510" cy="620" r="3" />
      </svg>

      <svg className="mk-orbit mk-orbit--soft" viewBox="0 0 800 800">
        <circle className="mk-orbit-ring mk-orbit-ring--soft" cx="400" cy="400" r="250" />
        <circle className="mk-orbit-ring mk-orbit-ring--hair" cx="400" cy="400" r="330" />
        <circle className="mk-orbit-dot mk-orbit-dot--soft" cx="650" cy="400" r="2.5" />
      </svg>
    </div>
  );
}

function PanelIcon({ icon: Icon, size = 22 }: { icon: LucideIcon; size?: number }) {
  return (
    <span className="mk-icon">
      <Icon size={size} strokeWidth={1.35} />
    </span>
  );
}

export function LandingHome({
  models,
  series,
  featured,
  faults,
  checklist,
  unlockPrice,
  articles,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".mk-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });

      gsap.to(".mk-orb--a", {
        x: 90,
        y: 55,
        scale: 1.12,
        duration: 7,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".mk-orb--b", {
        x: -110,
        y: -65,
        scale: 1.18,
        duration: 9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".mk-orb--c", {
        x: 55,
        y: -85,
        scale: 1.15,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".mk-orb--d", {
        x: -60,
        y: 40,
        scale: 1.2,
        opacity: 0.55,
        duration: 6.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".mk-orbit--main", {
        rotation: 360,
        duration: 28,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
      gsap.to(".mk-orbit--soft", {
        rotation: -360,
        duration: 38,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
      gsap.to(".mk-orbit-ring--2", {
        rotation: -360,
        duration: 22,
        ease: "none",
        repeat: -1,
        svgOrigin: "400 400",
      });
      gsap.to(".mk-orbit-ring--1", {
        rotation: 360,
        duration: 18,
        ease: "none",
        repeat: -1,
        svgOrigin: "400 400",
      });

      gsap.to(".mk-beam--1", {
        yPercent: 28,
        opacity: 0.38,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".mk-beam--2", {
        yPercent: -32,
        opacity: 0.32,
        duration: 7.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".mk-beam--3", {
        yPercent: 22,
        opacity: 0.26,
        duration: 5.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.utils.toArray<HTMLElement>(".mk-particle").forEach((particle, index) => {
        gsap.to(particle, {
          y: gsap.utils.random(-70, -140),
          x: gsap.utils.random(-30, 30),
          opacity: gsap.utils.random(0.12, 0.55),
          duration: gsap.utils.random(3.5, 7),
          delay: index * 0.18,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      gsap.to(".mk-scroll-cue__icon", {
        y: 6,
        duration: 1.1,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const purchaseScore = featured
    ? Math.round(Math.min(100, featured.score_fiabilite_sur_10 * 10))
    : 82;

  const featuredPath = featured ? getModelPath(featured) : "/trouver-une-bmw";

  const metrics = featured
    ? [
        { icon: Cog, label: "Moteur", value: featured.famille_moteur },
        { icon: Gauge, label: "Puissance", value: `${featured.puissance_approx_ch} ch` },
        { icon: Settings2, label: "Boîte", value: featured.boites_courantes },
        { icon: Fuel, label: "Carburant", value: featured.carburant },
        {
          icon: CircleDollarSign,
          label: "Réserve",
          value: formatEuro(featured.reserve_budget_conseillee_eur),
        },
      ]
    : [];

  return (
    <div ref={rootRef} className="landing landing--mockup">
      <section className="mk-hero">
        <HeroMotion />
        <div className="mk-hero__content container-page">
          <div className="mk-reveal relative z-[2] max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
              L’expertise BMW à votre service
            </p>
            <h1 className="display mt-5 text-[2.55rem] font-semibold leading-[1.05] text-white sm:text-[3.35rem]">
              Achetez votre BMW d’occasion avec{" "}
              <span className="text-[var(--brand)]">méthode.</span>
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--muted)]">
              Analysez les points faibles, estimez les coûts, suivez une checklist — puis débloquez
              la fiche pour {unlockPrice}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#analyser">
                <ScanSearch size={16} strokeWidth={1.6} />
                Analyser une BMW
              </Button>
              <Button href="/methodologie" variant="secondary">
                <Play size={15} strokeWidth={1.6} />
                Voir comment ça marche
              </Button>
            </div>
          </div>
        </div>
        <a href="#methode" className="mk-scroll-cue">
          <span>Découvrir</span>
          <ChevronDown size={18} className="mk-scroll-cue__icon" strokeWidth={1.8} />
        </a>
      </section>

      <section className="home-method container-page" id="methode" data-reveal>
        <div className="mb-6 max-w-2xl">
          <p className="mk-kicker" style={{ color: "var(--secondary)" }}>
            Méthode
          </p>
          <h2 className="display mt-2 text-2xl font-semibold text-white sm:text-[1.85rem]">
            Trois étapes pour acheter sans improvisation
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
            Un parcours court, lisible, pensé pour l’occasion BMW — du filtre initial à la décision.
          </p>
        </div>
        <div className="home-method__grid">
          {METHOD_STEPS.map((step) => (
            <article key={step.index} className={`home-step ${step.tone}`}>
              <div className="flex items-start justify-between gap-3">
                <p className="home-step__index">{step.index}</p>
                <span className="mk-icon !h-10 !w-10">
                  <step.icon size={18} strokeWidth={1.5} />
                </span>
              </div>
              <h3 className="home-step__title">{step.title}</h3>
              <p className="home-step__text">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page relative z-[2] pb-8 pt-4" id="analyser" data-reveal>
        <div className="mk-panel">
          <div className="mk-panel__intro">
            <PanelIcon icon={ScanSearch} />
            <div>
              <p className="mk-kicker">Sélecteur</p>
              <h2 className="mk-title">Trouvez et analysez votre BMW</h2>
              <p className="mk-desc">
                Série, génération, modèle, moteur — puis ouverture de la fiche.
              </p>
            </div>
          </div>
          <div className="mk-panel__content">
            <VehicleSelector models={models} series={series} compact embedded />
          </div>
        </div>
      </section>

      <section className="container-page relative z-[2] pb-8" data-reveal>
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="mk-panel" id="modele">
            <div className="mk-panel__intro">
              <PanelIcon icon={CarFront} size={24} />
              <div className="min-w-0 flex-1">
                <p className="mk-kicker">Modèle analysé</p>
                <h3 className="mk-title">
                  {featured
                    ? `BMW ${featured.generation_code} ${featured.modele}`
                    : "BMW Série 1"}
                </h3>
                {featured ? (
                  <p className="mk-desc">
                    {featured.annees_approx} · {featured.famille_moteur} · {featured.boites_courantes}{" "}
                    · {featured.transmission}
                  </p>
                ) : null}
              </div>
            </div>
            {metrics.length > 0 ? (
              <ul className="mk-facts">
                {metrics.map((item) => (
                  <li key={item.label} className="mk-fact">
                    <item.icon size={16} strokeWidth={1.5} />
                    <div>
                      <p className="mk-fact__label">{item.label}</p>
                      <p className="mk-fact__value">{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
            <Link href={featuredPath} className="mk-panel__link">
                    Voir la fiche / débloquer <ArrowRight size={14} />
            </Link>
          </article>

          <article className="mk-panel" id="score">
            <div className="mk-panel__intro mk-panel__intro--row">
              <div className="flex items-start gap-3.5">
                <PanelIcon icon={BadgeCheck} />
                <div>
                  <p className="mk-kicker">Score d’achat</p>
                  <h3 className="mk-title">Lecture rapide</h3>
                </div>
              </div>
              <Badge tone="success">Très bon</Badge>
            </div>
            <div className="mk-panel__content flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <ScoreGauge score={purchaseScore} max={100} label="/ 100" size={128} light />
              <ul className="mk-facts mk-facts--stack">
                <li className="mk-fact mk-fact--row">
                  <span>Fiabilité mécanique</span>
                  <strong>{featured?.score_fiabilite_sur_10 ?? "—"}/10</strong>
                </li>
                <li className="mk-fact mk-fact--row">
                  <span>Budget / réserve</span>
                  <strong className="price-mark">
                    {featured ? formatEuro(featured.reserve_budget_conseillee_eur) : "—"}
                  </strong>
                </li>
                <li className="mk-fact mk-fact--row">
                  <span>Accès fiche</span>
                  <strong>{unlockPrice}</strong>
                </li>
              </ul>
            </div>
            <Link href="/score-achat" className="mk-panel__link">
              Comprendre le score <ArrowRight size={14} />
            </Link>
          </article>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <article className="mk-panel" id="faiblesses">
            <div className="mk-panel__intro">
              <PanelIcon icon={ShieldAlert} />
              <div>
                <p className="mk-kicker">Risques</p>
                <h3 className="mk-title">Points faibles connus</h3>
              </div>
            </div>
            <ul className="mk-panel__content space-y-0">
              {faults.map((fault) => (
                <li key={fault.slug}>
                  <Link href={`/problemes/${fault.slug}`} className="mk-entry">
                    <div className="flex items-start justify-between gap-3">
                      <p className="mk-entry__title">{fault.faiblesse}</p>
                      <Badge
                        tone={
                          fault.gravite_1_a_5 >= 4
                            ? "danger"
                            : fault.gravite_1_a_5 >= 3
                              ? "warning"
                              : "success"
                        }
                      >
                        {severityLabel(fault.gravite_1_a_5)}
                      </Badge>
                    </div>
                    <p className="mk-entry__meta">
                      {formatEuro(fault.cout_min_eur)} – {formatEuro(fault.cout_max_eur)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={featuredPath} className="mk-panel__link">
              Voir sur la fiche <ArrowRight size={14} />
            </Link>
          </article>

          <article className="mk-panel" id="checklist">
            <div className="mk-panel__intro">
              <PanelIcon icon={ClipboardCheck} />
              <div>
                <p className="mk-kicker">Inspection</p>
                <h3 className="mk-title">Checklist</h3>
              </div>
            </div>
            <ul className="mk-panel__content space-y-3.5">
              {checklist.map((item, index) => (
                <li key={`${item.category}-${item.item}`} className="mk-check">
                  {index < 2 ? (
                    <Check size={16} strokeWidth={2} className="text-[var(--brand)]" />
                  ) : (
                    <Circle size={16} className="text-white/20" />
                  )}
                  <span className={index < 2 ? "text-white" : "text-[var(--muted)]"}>
                    {item.item}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/checklist/generique" className="mk-panel__link">
              Ouvrir la checklist <ArrowRight size={14} />
            </Link>
          </article>

          <article className="mk-panel mk-panel--accent" id="garage">
            <div className="mk-panel__intro">
              <PanelIcon icon={Warehouse} />
              <div>
                <p className="mk-kicker">Espace perso</p>
                <h3 className="mk-title">Garage</h3>
                <p className="mk-desc">
                  Configs, notes et checklist — en local, sans compte.
                </p>
              </div>
            </div>
            <ul className="mk-panel__content space-y-2.5 text-[13px] text-white/85">
              <li className="mk-check">
                <Sparkles size={15} strokeWidth={1.6} className="text-[var(--brand-bright)]" />
                Fiches suivies
              </li>
              <li className="mk-check">
                <FileSearch size={15} strokeWidth={1.6} className="text-[var(--brand-bright)]" />
                Notes & kilométrage
              </li>
            </ul>
            <div className="mt-auto px-5 pb-5">
              <Button href="/garage" className="w-full sm:w-auto">
                Créer mon garage
                <ArrowRight size={14} />
              </Button>
            </div>
          </article>
        </div>
      </section>

      <section className="container-page relative z-[2] pb-10" data-reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((item) => (
            <div key={item.title} className="mk-panel">
              <div className="mk-panel__intro">
                <PanelIcon icon={item.icon} />
                <div>
                  <h3 className="mk-title mk-title--sm">{item.title}</h3>
                  <p className="mk-desc">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page" data-reveal>
        <div className="home-strip">
          <div className="home-strip__inner">
            <div>
              <p className="mk-kicker" style={{ color: "var(--secondary)" }}>
                Rapport modèle
              </p>
              <h2 className="display mt-2 text-2xl font-semibold text-white sm:text-[1.85rem]">
                Une fiche claire. Une décision plus sereine.
              </h2>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[var(--muted)]">
                Accès unique à {unlockPrice} : faiblesses, fourchettes de coûts, checklist et lecture
                d’achat — sans abonnement.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="#analyser">
                  <ScanSearch size={16} />
                  Choisir un modèle
                </Button>
                <Button href="/methodologie" variant="secondary">
                  Voir la méthodologie
                </Button>
              </div>
            </div>
            <div className="home-strip__stats">
              <div className="home-stat">
                <p className="home-stat__value">{unlockPrice}</p>
                <p className="home-stat__label">Paiement unique par fiche</p>
              </div>
              <div className="home-stat">
                <p className="home-stat__value">3</p>
                <p className="home-stat__label">Étapes pour cadrer l’achat</p>
              </div>
              <div className="home-stat">
                <p className="home-stat__value">0</p>
                <p className="home-stat__label">Abonnement obligatoire</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page relative z-[2] pb-14" data-reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mk-kicker flex items-center gap-2">
              <Newspaper size={13} className="text-[var(--brand)]" />
              Actualités
            </p>
            <h2 className="display mt-2 text-2xl font-semibold text-white sm:text-[1.75rem]">
              Derniers guides
            </h2>
            <p className="mt-2 max-w-xl text-[14px] text-[var(--muted)]">
              Points faibles, checklist, coûts et négociation — pour acheter avec méthode.
            </p>
          </div>
          <Button href="/actualites" variant="secondary">
            Voir toutes les actualités
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} featured={index === 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
