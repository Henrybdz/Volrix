import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function BrandLogo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
  /** Conservé pour compatibilité — le logo texte n’a plus besoin d’Image. */
  priority?: boolean;
}) {
  return (
    <Link href={href} className={cn("brand-mark", className)} aria-label={BRAND.name}>
      <span className="brand-mark__word">Volrix</span>
    </Link>
  );
}
