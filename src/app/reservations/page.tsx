import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { LocationCard } from "@/components/LocationCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Book a table at Supermensch SF or walk in when we’re open.",
};

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        title="Save a seat"
        subtitle="Reservations for when you want a sure thing — walk-ins always in the mix."
        imageSrc="/images/interior.jpg"
        imageAlt="Supermensch dining room with tables and warm lighting"
        overlay="dark"
      />

      <section className="bg-[var(--color-deli-cream)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow="Book"
            title="Reserve your table"
            description="We’ll embed Resy, OpenTable, or your booking tool in the block below."
            align="center"
          />
          <div className="mt-10 flex justify-center">
            <Button href={site.reservationUrl}>Reserve with us</Button>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl uppercase tracking-tight text-[var(--color-deli-ink)]">
            Booking embed
          </h2>
          <p className="mt-3 text-[var(--color-deli-ink)]/85">
            Placeholder for Resy or OpenTable widget — swap the URL or iframe
            when your account is live.
          </p>
          <div
            className="mt-8 flex min-h-[320px] items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-deli-dusty-rose)]/40 bg-[var(--color-deli-cream)] p-8 text-center"
            role="region"
            aria-label="Reservation provider placeholder"
          >
            <p className="font-medium text-[var(--color-deli-ink)]/75">
              Resy / OpenTable embed area
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-cream)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-8">
          <LocationCard
            address={site.address}
            phone={site.phone}
            hoursLabel={site.hours.label}
            weekly={site.hours.weekly}
            hoursNote={site.hours.note}
            mapsUrl={site.address.mapsUrl}
          />
          <div className="rounded-2xl border border-[var(--color-deli-blue)]/20 bg-[var(--color-deli-warm-white)] p-6">
            <h3 className="font-display text-xl uppercase text-[var(--color-deli-ink)]">
              Parties & larger groups
            </h3>
            <p className="mt-2 text-[var(--color-deli-ink)]/85">
              Got a birthday crew, office dinner, or family table for twelve?
              Hit us on the catering & events page — we’ll help you plan
              something that feels effortless and tastes ridiculous.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
