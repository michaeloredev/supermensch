import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "The story of Supermensch SF — Jewish American bar & restaurant.",
};

const values = [
  {
    title: "Deli roots, SF energy",
    body: "We’re inspired by the delis that raised us — the smoke, the snap, the sass — filtered through a city that loves bold flavor and zero fluff.",
  },
  {
    title: "Warmth you can taste",
    body: "From the bright blue outside to the sand-and-cream room inside, this place is built to feel like your crew’s regular spot — special enough for guests, easy enough for Tuesday.",
  },
  {
    title: "Playful, not precious",
    body: "Serious cooking without the serious attitude. Order big, share fries, stay for one more round.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We didn’t come to whisper"
        subtitle="Supermensch is a Jewish American bar & restaurant — retro warmth, confident plates, and a little deli drama in every bite."
        imageSrc="/images/storefront.jpg"
        imageAlt="Supermensch bright blue storefront in San Francisco"
        overlay="dark"
      />

      <section className="bg-[var(--color-deli-cream)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--color-deli-ink)]/90">
          <p>
            {site.tagline} We smoke, stack, shake, and pour with one goal: make
            you curse happily mid-bite because it’s that good.
          </p>
          <p>
            This isn’t a theme park deli — it’s a neighborhood restaurant with
            Jewish deli soul and San Francisco style. That means pastrami that
            earns the napkin stack, cocktails that stand up to mustard and rye,
            and a room that feels lived-in from day one.
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-deli-blue)]/20">
            <Image
              src="/images/interior.jpg"
              alt="Warm sand-toned interior with seating at Supermensch"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Inside"
              title="Sand, cream, and a little rose"
              description="Our space nods to the real Supermensch storefront — bright blues outside, warm neutrals inside, dusty rose at the door and windows. It’s confident, a little retro, and built for lingering."
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-blue-dark)] px-4 py-16 text-[var(--color-deli-warm-white)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What we stand for"
            title="Vibe check"
            description="If you’re allergic to boring, you’re in the right place."
            align="center"
            variant="inverted"
            className="mb-12"
          />
          <ul className="grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <li
                key={v.title}
                className="rounded-2xl border border-[var(--color-deli-warm-white)]/15 bg-[var(--color-deli-navy)]/40 p-6"
              >
                <h3 className="font-display text-2xl uppercase text-[var(--color-deli-warm-white)]">
                  {v.title}
                </h3>
                <p className="mt-3 text-[var(--color-deli-warm-white)]/90">
                  {v.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[var(--color-deli-cream)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Pull up"
              title="The bar"
              description="Killer cocktails, sharp wine, beer that works with a stack of pastrami. Pull up a stool — we’ll take care of the rest."
            />
            <div className="mt-8">
              <Button href="/menu" variant="secondary">
                See the menu
              </Button>
            </div>
          </div>
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-deli-dusty-rose)]/30 lg:order-2">
            <Image
              src="/images/bar.jpg"
              alt="Back bar with bottles and glassware"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
