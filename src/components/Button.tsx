import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-semibold tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 sm:text-base";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-deli-terracotta)] text-[var(--color-deli-warm-white)] hover:brightness-105 focus-visible:outline-[var(--color-deli-navy)]",
  secondary:
    "bg-[var(--color-deli-blue)] text-[var(--color-deli-warm-white)] hover:bg-[var(--color-deli-blue-dark)] focus-visible:outline-[var(--color-deli-navy)]",
  outline:
    "border-2 border-[var(--color-deli-blue-dark)] bg-transparent text-[var(--color-deli-ink)] hover:border-[var(--color-deli-blue)] hover:bg-[var(--color-deli-warm-white)] focus-visible:outline-[var(--color-deli-blue)]",
  ghost:
    "bg-transparent text-[var(--color-deli-ink)] underline-offset-4 hover:underline focus-visible:outline-[var(--color-deli-blue)]",
};

export type ButtonProps = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  type?: "button" | "submit";
  ariaLabel?: string;
};

export function Button({
  href,
  variant = "primary",
  className = "",
  children,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
