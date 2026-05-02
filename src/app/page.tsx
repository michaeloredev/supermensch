import Image from "next/image";
import { Button } from "@/components/Button";
import { EmailSignup } from "@/components/EmailSignup";
import { FeaturedMenu } from "@/components/FeaturedMenu";
import { GalleryGrid } from "@/components/GalleryGrid";
import { OrderCta } from "@/components/OrderCta";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <PageHero
        title="Jewish deli soul. San Francisco style."
        subtitle={site.shortPitch}
        imageSrc="/images/storefront.webp"
        imageAlt="Supermensch storefront with bright blue exterior and warm lighting"
        overlay="medium"
      >
        <Button href={site.orderPickupUrl}>Order pickup</Button>
        <Button
          href={site.orderDeliveryUrl}
          variant="outline"
          className="border-[var(--color-deli-warm-white)] text-[var(--color-deli-warm-white)] hover:bg-[var(--color-deli-warm-white)]/15"
        >
          Order delivery
        </Button>
      </PageHero>

      <section className="border-b border-[var(--color-deli-sand)] bg-[var(--color-deli-navy)] px-4 py-6 text-[var(--color-deli-warm-white)] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl uppercase tracking-wide text-[var(--color-deli-sand)]">
              Good food. Good people. Good times.
            </p>
            <p className="mt-1 text-sm text-[var(--color-deli-warm-white)]/85">
              Walk-ins welcome. Reservations for tables when you want a sure
              thing.
            </p>
          </div>
          <div className="flex flex-col gap-1 text-sm sm:text-right">
            <span className="font-semibold text-[var(--color-deli-blue-light)]">
              {site.address.line1}, {site.address.cityStateZip}
            </span>
            <span className="text-[var(--color-deli-warm-white)]/90">
              {site.hours.weekly
                .map((w) => `${w.day} ${w.open}–${w.close}`)
                .join(" · ")}
            </span>
          </div>
        </div>
      </section>

      <FeaturedMenu />

      <OrderCta />

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-deli-dusty-rose)]/30 bg-[var(--color-deli-sand)]/40">
            <Image
              src="/images/table.webp"
              alt="Warm sand-toned dining room at Supermensch"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="space-y-6">
            <SectionHeading
              eyebrow="The vibe"
              title="Jewish American bar & restaurant"
              description="Retro warmth, confident flavors, zero pretense. We’re here for the regulars, the first-timers, and everyone who thinks a perfect bite should come with a great drink and a little attitude."
            />
            <ul className="space-y-3 text-[var(--color-deli-ink)]/90">
              <li className="flex gap-2">
                <span className="text-[var(--color-deli-terracotta)]">▸</span>
                House-smoked meats and deli classics, turned up for SF.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-deli-terracotta)]">▸</span>
                Cocktails that play nice with mustard and rye.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-deli-terracotta)]">▸</span>
                A room that feels like your favorite neighborhood spot — if
                your neighborhood had exceptional latkes.
              </li>
            </ul>
            <Button href="/about" variant="secondary">
              Our story
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-cream)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <SectionHeading
                eyebrow="Pull up a chair"
                title="Reservations & walk-ins"
                description="Grab a table for date night, out-of-town guests, or a very serious pastrami meeting."
              />
              <p className="text-[var(--color-deli-ink)]/85">
                {site.address.line1}, {site.address.cityStateZip} ·{" "}
                {site.phone}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/reservations">Book a table</Button>
                <Button href="/location" variant="outline">
                  Location & hours
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-deli-blue)]/20 bg-[var(--color-deli-sand)]/30">
              <Image
                src="/images/bar.jpg"
                alt="Bar with bottles and warm lighting at Supermensch"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The room"
            title="Come hungry. Leave loud."
            description="A little retro, a lot delicious — the kind of night you text someone about the next morning."
            align="center"
            className="mb-10"
          />
          <GalleryGrid
            images={[
              {
                src: "/images/gallery-1.jpg",
                alt: "Guests enjoying dinner at Supermensch",
              },
              {
                src: "/images/gallery-2.jpg",
                alt: "Plated sandwich and sides on the pass",
              },
              {
                src: "/images/gallery-3.jpg",
                alt: "Cocktails and glassware at the bar",
              },
            ]}
          />
          <p className="mt-8 text-center text-sm text-[var(--color-deli-ink)]/60">
            Tag us — we might put you on the wall of fame (or at least the
            stories).
          </p>
        </div>
      </section>

      <EmailSignup />
    </>
  );
}
