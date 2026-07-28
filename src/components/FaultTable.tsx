import Link from "next/link";
import type { Fault } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { confidenceTone, formatEuro, formatKm, severityLabel } from "@/lib/utils";

export function FaultTable({
  faults,
}: {
  faults: Array<Fault & { slug: string }>;
}) {
  if (faults.length === 0) {
    return (
      <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-4 py-8 text-center text-sm text-[var(--muted)]">
        Aucune faiblesse précisément associée dans la base actuelle — donnée à vérifier.
      </p>
    );
  }

  return (
    <div>
      <div className="hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] md:block">
        <table className="w-full text-left text-sm">
          <thead className="text-[var(--muted)]">
            <tr className="border-b border-[var(--border)]">
              <th className="px-4 py-3 font-medium">Système</th>
              <th className="px-4 py-3 font-medium">Faiblesse</th>
              <th className="px-4 py-3 font-medium">Km</th>
              <th className="px-4 py-3 font-medium">Gravité</th>
              <th className="px-4 py-3 font-medium">Coût</th>
              <th className="px-4 py-3 font-medium">Confiance</th>
            </tr>
          </thead>
          <tbody>
            {faults.map((fault) => (
              <tr key={fault.slug} className="border-t border-[var(--border)] align-top">
                <td className="px-4 py-4">
                  <p className="font-medium">{fault.systeme}</p>
                  <p className="text-[var(--muted)]">{fault.composant}</p>
                </td>
                <td className="px-4 py-4">
                  <Link
                    href={`/problemes/${fault.slug}`}
                    className="font-medium hover:text-[var(--brand)]"
                  >
                    {fault.faiblesse}
                  </Link>
                  <p className="mt-1 text-[var(--muted)]">{fault.symptomes}</p>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-[var(--muted)]">
                  {formatKm(fault.kilometrage_min_km)} – {formatKm(fault.kilometrage_max_km)}
                </td>
                <td className="px-4 py-4">
                  <Badge
                    tone={
                      fault.gravite_1_a_5 >= 4
                        ? "danger"
                        : fault.gravite_1_a_5 >= 3
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {fault.gravite_1_a_5}/5 · {severityLabel(fault.gravite_1_a_5)}
                  </Badge>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className="price-mark font-medium">
                    {formatEuro(fault.cout_min_eur)} – {formatEuro(fault.cout_max_eur)}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <Badge tone={confidenceTone(fault.niveau_confiance)}>
                    {fault.niveau_confiance}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="list-ios md:hidden">
        {faults.map((fault) => (
          <article key={fault.slug} className="px-5 py-4">
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge tone="accent">{fault.systeme}</Badge>
              <Badge tone={fault.gravite_1_a_5 >= 4 ? "danger" : "warning"}>
                {fault.gravite_1_a_5}/5
              </Badge>
            </div>
            <h3 className="font-semibold">
              <Link href={`/problemes/${fault.slug}`}>{fault.faiblesse}</Link>
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{fault.symptomes}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-[var(--muted)]">Km</dt>
                <dd>
                  {formatKm(fault.kilometrage_min_km)} – {formatKm(fault.kilometrage_max_km)}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Coût</dt>
                <dd className="price-mark font-medium">
                  {formatEuro(fault.cout_min_eur)} – {formatEuro(fault.cout_max_eur)}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
