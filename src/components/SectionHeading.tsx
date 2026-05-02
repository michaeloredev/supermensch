type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Light text for dark section backgrounds */
  variant?: "default" | "inverted";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  variant = "default",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  const isInverted = variant === "inverted";

  return (
    <div className={`max-w-3xl space-y-3 ${alignClass} ${className}`.trim()}>
      {eyebrow ? (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            isInverted
              ? "text-[var(--color-deli-blue-light)]"
              : "text-[var(--color-deli-dusty-rose)]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-display text-4xl uppercase tracking-tight sm:text-5xl ${
          isInverted
            ? "text-[var(--color-deli-warm-white)]"
            : "text-[var(--color-deli-ink)]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`text-lg leading-relaxed ${
            isInverted
              ? "text-[var(--color-deli-warm-white)]/90"
              : "text-[var(--color-deli-ink)]/85"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
