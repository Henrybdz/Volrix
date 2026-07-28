import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark" | "light";
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-[6px] px-5 py-3 text-[14px] font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] active:scale-[0.98]",
    variant === "primary" && "bg-[var(--brand)] text-[#141210] hover:bg-[var(--accent-strong)]",
    variant === "secondary" &&
      "bg-transparent text-white border border-[var(--border)] hover:border-[var(--brand)] hover:bg-white/5",
    variant === "ghost" && "bg-transparent text-[var(--brand-bright)] hover:bg-[var(--brand-soft)]",
    variant === "dark" && "bg-white text-[var(--bg)] hover:bg-white/90",
    variant === "light" && "bg-white text-[#111] hover:bg-[#f0f0f0]",
    className,
  );

  const colorStyle =
    variant === "primary"
      ? ({ color: "#141210" } as const)
      : variant === "light" || variant === "dark"
        ? ({ color: "#111111" } as const)
        : variant === "secondary"
          ? ({ color: "#ffffff" } as const)
          : undefined;

  if (href) {
    if (href.startsWith("#")) {
      return (
        <a href={href} className={styles} style={colorStyle}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={styles} style={colorStyle}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles} style={colorStyle}>
      {children}
    </button>
  );
}
