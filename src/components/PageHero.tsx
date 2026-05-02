import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
  children?: ReactNode;
  /** Dark overlay for legibility on photos */
  overlay?: "dark" | "medium" | "light";
};

const overlayClass = {
  dark: "bg-[var(--color-deli-navy)]/75",
  medium: "bg-[var(--color-deli-blue-dark)]/55",
  light: "bg-[var(--color-deli-ink)]/35",
};

export function PageHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  children,
  overlay = "dark",
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[min(70vh,520px)] overflow-hidden">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className={`absolute inset-0 ${overlayClass[overlay]}`}
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex min-h-[min(70vh,520px)] max-w-6xl flex-col justify-end gap-6 px-4 pb-14 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-[var(--color-deli-warm-white)] sm:text-6xl md:text-7xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="max-w-2xl text-lg text-[var(--color-deli-warm-white)]/95 sm:text-xl">
              {subtitle}
            </p>
          ) : null}
        </div>
        {children ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
