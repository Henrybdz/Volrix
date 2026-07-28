import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND } from "@/lib/brand";
import { getMeta } from "@/lib/data";

export function SiteFooter() {
  const meta = getMeta();

  return (
    <footer className="site-footer no-print border-t border-[var(--border)] bg-[#05070c]">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/55">{BRAND.short}</p>
          <p className="mt-3 text-[12px] text-white/35">Base {meta.version_date}</p>
        </div>
        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/40">
            Explorer
          </p>
          <ul className="space-y-2.5 text-[14px] text-white/70">
            <li>
              <Link href="/trouver-une-bmw" className="hover:text-white">
                Trouver une BMW
              </Link>
            </li>
            <li>
              <Link href="/comparer" className="hover:text-white">
                Fiches modèles
              </Link>
            </li>
            <li>
              <Link href="/score-achat" className="hover:text-white">
                Score d’achat
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/40">
            Ressources
          </p>
          <ul className="space-y-2.5 text-[14px] text-white/70">
            <li>
              <Link href="/checklist/generique" className="hover:text-white">
                Checklist
              </Link>
            </li>
            <li>
              <Link href="/cout-entretien" className="hover:text-white">
                Calculateur
              </Link>
            </li>
            <li>
              <Link href="/actualites" className="hover:text-white">
                Actualités
              </Link>
            </li>
            <li>
              <Link href="/methodologie" className="hover:text-white">
                Méthodologie
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/40">
            Légal
          </p>
          <ul className="space-y-2.5 text-[14px] text-white/70">
            <li>
              <Link href="/methodologie" className="hover:text-white">
                À propos
              </Link>
            </li>
            <li>
              <Link href="/garage" className="hover:text-white">
                Garage
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white">
                Admin
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <p className="container-page py-4 text-center text-[12px] text-white/35">
          © 2026 {BRAND.name} — Tous droits réservés. Non affilié à BMW AG.
        </p>
      </div>
    </footer>
  );
}
