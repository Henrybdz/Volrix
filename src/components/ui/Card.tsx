import { cn } from "@/lib/utils";

type SurfaceTone = "elevated" | "inset" | "panel" | "sheet" | "plain";

const toneClass: Record<SurfaceTone, string> = {
  elevated: "surface-elevated",
  inset: "surface-elevated",
  panel: "surface-panel",
  sheet: "surface-sheet",
  plain: "surface-plain",
};

export function Card({
  children,
  className,
  tone = "elevated",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: SurfaceTone;
}) {
  return <div className={cn(toneClass[tone], "p-6", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-8 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="display text-3xl font-semibold text-[var(--text)] sm:text-[2.2rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{description}</p>
      ) : null}
    </div>
  );
}
