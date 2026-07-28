import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-medium text-[var(--accent)]">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Page introuvable</h1>
      <p className="mt-3 max-w-md text-[var(--muted)]">
        Cette fiche n’existe pas dans la base actuelle, ou l’URL est incomplète.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/trouver-une-bmw">Retour au catalogue</Button>
        <Button href="/" variant="secondary">
          Accueil
        </Button>
      </div>
      <Link href="/methodologie" className="mt-6 text-sm text-[var(--muted)]">
        Voir la méthodologie
      </Link>
    </div>
  );
}
