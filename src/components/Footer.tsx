import Link from "next/link";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-deli-sand)] bg-[var(--color-deli-navy)] text-[var(--color-deli-warm-white)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-display text-3xl uppercase tracking-tight">
              {site.restaurantName}
            </p>
            <p className="text-sm text-[var(--color-deli-warm-white)]/85">
              {site.tagline}
            </p>
          </div>

          <div>
            <p className="font-display text-lg uppercase tracking-wide text-[var(--color-deli-sand)]">
              Visit
            </p>
            <address className="mt-3 not-italic text-sm leading-relaxed text-[var(--color-deli-warm-white)]/90">
              {site.address.line1}
              <br />
              {site.address.cityStateZip}
            </address>
            <p className="mt-3 text-sm">
              <a
                href={`tel:${site.phone.replace(/\D/g, "")}`}
                className="underline-offset-4 hover:underline"
              >
                {site.phone}
              </a>
            </p>
          </div>

          <div>
            <p className="font-display text-lg uppercase tracking-wide text-[var(--color-deli-sand)]">
              {site.hours.label}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-deli-warm-white)]/90">
              {site.hours.weekly.map((row) => (
                <li key={row.day} className="flex justify-between gap-4">
                  <span>{row.day}</span>
                  <span>
                    {row.open} – {row.close}
                  </span>
                </li>
              ))}
            </ul>
            {site.hours.note ? (
              <p className="mt-3 text-xs text-[var(--color-deli-warm-white)]/70">
                {site.hours.note}
              </p>
            ) : null}
          </div>

          <div>
            <p className="font-display text-lg uppercase tracking-wide text-[var(--color-deli-sand)]">
              Quick links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[var(--color-deli-warm-white)]/90 underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-4">
              {site.social.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[var(--color-deli-blue-light)] hover:underline"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--color-deli-blue)]/30 pt-8 text-xs text-[var(--color-deli-warm-white)]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.restaurantName}. Good food. Good
            people. Good times.
          </p>
          <p>
            <a
              href={`mailto:${site.email}`}
              className="underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
