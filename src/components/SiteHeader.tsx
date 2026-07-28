"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ScanSearch, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/trouver-une-bmw", label: "Trouver" },
  { href: "/comparer", label: "Fiches" },
  { href: "/#faiblesses", label: "Faiblesses" },
  { href: "/checklist/generique", label: "Checklist" },
  { href: "/actualites", label: "Actualités" },
  { href: "/cout-entretien", label: "Calculateur" },
  { href: "/score-achat", label: "Score" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header no-print">
      <div className="container-page pt-3 pb-2 sm:pt-4">
        <div className="site-header__bar">
          <BrandLogo priority className="site-header__logo" />

          <nav className="site-header__nav" aria-label="Navigation principale">
            {links.map((link) => {
              const hrefPath = link.href.split("#")[0].split("?")[0] || "/";
              const active = hrefPath !== "/" && Boolean(pathname?.startsWith(hrefPath));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn("site-header__link", active && "is-active")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <Button href="/trouver-une-bmw" className="site-header__cta !rounded-full !px-4 !py-2.5 text-[13px]">
              <ScanSearch size={15} strokeWidth={1.7} />
              Analyser
            </Button>
            <button
              type="button"
              className="site-header__menu-btn"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="site-header__mobile" aria-label="Menu mobile">
            {links.map((link) => {
              const hrefPath = link.href.split("#")[0].split("?")[0] || "/";
              const active = hrefPath !== "/" && Boolean(pathname?.startsWith(hrefPath));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn("site-header__mobile-link", active && "is-active")}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button href="/trouver-une-bmw" className="mt-2 w-full">
              <ScanSearch size={16} />
              Analyser une BMW
            </Button>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
