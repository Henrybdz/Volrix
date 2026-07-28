import { cn } from "@/lib/utils";

export function ScoreGauge({
  score,
  max = 10,
  label,
  size = 120,
  light = false,
}: {
  score: number;
  max?: number;
  label?: string;
  size?: number;
  light?: boolean;
}) {
  const ratio = Math.max(0, Math.min(1, score / max));
  const circumference = 2 * Math.PI * 42;
  const offset = circumference * (1 - ratio);
  const tone =
    ratio >= 0.75 ? "var(--brand)" : ratio >= 0.55 ? "var(--warning)" : "var(--danger)";

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`Score ${score} sur ${max}`}>
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={light ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.06)"}
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={tone}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
          className="transition-all duration-700"
        />
        <text
          x="50"
          y="52"
          textAnchor="middle"
          fill={light ? "#ffffff" : "currentColor"}
          style={{ fontSize: 22, fontWeight: 600 }}
        >
          {score.toFixed(1).replace(".0", "")}
        </text>
      </svg>
      {label ? (
        <p className={cn("text-[13px]", light ? "text-white/60" : "text-[var(--muted)]")}>{label}</p>
      ) : null}
    </div>
  );
}
