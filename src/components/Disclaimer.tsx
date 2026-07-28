export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`text-[var(--muted)] ${compact ? "text-[12px] leading-relaxed" : "text-[14px] leading-relaxed"}`}
      role="note"
    >
      Estimations éditoriales. Le diagnostic réel dépend du véhicule, de son historique, de son
      usage et du tarif du réparateur.
    </aside>
  );
}
