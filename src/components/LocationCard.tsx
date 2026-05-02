import Link from "next/link";
import type { Address } from "@/data/site";

type LocationCardProps = {
  address: Address;
  phone: string;
  hoursLabel: string;
  weekly: { day: string; open: string; close: string }[];
  hoursNote?: string;
  mapsUrl?: string;
  className?: string;
};

export function LocationCard({
  address,
  phone,
  hoursLabel,
  weekly,
  hoursNote,
  mapsUrl,
  className = "",
}: LocationCardProps) {
  return (
    <div
      className={`rounded-2xl border border-[var(--color-deli-blue)]/25 bg-[var(--color-deli-warm-white)] p-6 shadow-sm ${className}`.trim()}
    >
      <h3 className="font-display text-2xl uppercase tracking-tight text-[var(--color-deli-ink)]">
        {hoursLabel}
      </h3>
      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-deli-dusty-rose)]">
            Address
          </p>
          <address className="mt-2 not-italic text-[var(--color-deli-ink)]/90">
            {address.line1}
            <br />
            {address.cityStateZip}
          </address>
          <p className="mt-3">
            <a
              href={`tel:${phone.replace(/\D/g, "")}`}
              className="font-semibold text-[var(--color-deli-blue-dark)] underline-offset-4 hover:underline"
            >
              {phone}
            </a>
          </p>
          {mapsUrl ? (
            <p className="mt-4">
              <Link
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--color-deli-terracotta)] underline-offset-4 hover:underline"
              >
                Open in Maps
              </Link>
            </p>
          ) : null}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-deli-dusty-rose)]">
            Hours
          </p>
          <ul className="mt-2 space-y-2 text-[var(--color-deli-ink)]/90">
            {weekly.map((row) => (
              <li key={row.day} className="flex justify-between gap-4 text-sm">
                <span>{row.day}</span>
                <span>
                  {row.open} – {row.close}
                </span>
              </li>
            ))}
          </ul>
          {hoursNote ? (
            <p className="mt-3 text-xs text-[var(--color-deli-ink)]/65">
              {hoursNote}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
