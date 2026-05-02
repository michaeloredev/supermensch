import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { LocationCard } from "@/components/LocationCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Location",
  description: "Visit Supermensch SF — address, hours, and directions.",
};

export default function LocationPage() {
  return (
    <>
      <PageHero
        title="Find us"
        subtitle="Bright blue outside, warm sand inside — you’ll know it when you see it."
        imageSrc="/images/storefront.jpg"
        imageAlt="Supermensch restaurant storefront"
        overlay="dark"
      />

      <section className="bg-[var(--color-deli-cream)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-10">
          <SectionHeading
            eyebrow="Visit"
            title="We’re in the neighborhood"
            description="Swing by for lunch, dinner, drinks, or a very serious takeaway situation."
          />
          <LocationCard
            address={site.address}
            phone={site.phone}
            hoursLabel={site.hours.label}
            weekly={site.hours.weekly}
            hoursNote={site.hours.note}
            mapsUrl={site.address.mapsUrl}
          />

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href={site.address.mapsUrl}>Get directions</Button>
            <Button href={`tel:${site.phone.replace(/\D/g, "")}`} variant="outline">
              Call {site.phone}
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl uppercase tracking-tight text-[var(--color-deli-ink)]">
            Map
          </h2>
          <p className="mt-2 text-[var(--color-deli-ink)]/80">
            Embed Google Maps or your preferred map provider below.
          </p>
          <div
            className="mt-8 flex min-h-[320px] items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-deli-sand)] bg-[var(--color-deli-cream)] p-8 text-center text-[var(--color-deli-ink)]/65"
            role="region"
            aria-label="Map placeholder"
          >
            Map placeholder — replace with embedded map
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-cream)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--color-deli-blue)]/20 bg-[var(--color-deli-warm-white)] p-8">
          <h2 className="font-display text-2xl uppercase text-[var(--color-deli-ink)]">
            Parking & transit
          </h2>
          <p className="mt-3 text-[var(--color-deli-ink)]/85">
            <strong className="text-[var(--color-deli-ink)]">Placeholder:</strong>{" "}
            Street parking and nearby garages — details coming soon. Muni lines
            and BART connections TBD for your exact block; we’ll drop in the
            real notes once you finalize the address.
          </p>
        </div>
      </section>
    </>
  );
}
