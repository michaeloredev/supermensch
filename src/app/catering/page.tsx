import type { Metadata } from "next";
import { CateringInquiryForm } from "@/components/CateringInquiryForm";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Catering & Events",
  description:
    "Catering, private events, and large orders from Supermensch SF.",
};

const benefits = [
  {
    title: "Deli trays that disappear fast",
    body: "Pastrami, sides, pickles, and the good mustard — built for offices, birthdays, and ‘we need food now’ moments.",
  },
  {
    title: "SF-style hospitality",
    body: "Warm, confident service whether we’re dropping off trays or hosting you in-house for a semi-private night.",
  },
  {
    title: "Flexible formats",
    body: "Buffet spreads, sandwich stacks, bar packages — tell us the vibe and we’ll build a menu that fits.",
  },
];

const samples = [
  "The Big Deli Spread — pastrami, turkey, sides, slaw, rye, sauces",
  "Cocktail hour — batched classics + NA options",
  "Dessert finish — rugelach, cookies, and coffee service",
];

export default function CateringPage() {
  return (
    <>
      <PageHero
        title="Catering & events"
        subtitle="Feed the whole crew — office lunches, celebrations, and the kind of spread people talk about all week."
        imageSrc="/images/gallery-2.jpg"
        imageAlt="Catering spread with sandwiches and sides"
        overlay="dark"
      />

      <section className="bg-[var(--color-deli-cream)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Why us"
            title="Built for real gatherings"
            description="Jewish deli soul, San Francisco style — confident flavors, zero stuffiness."
            align="center"
            className="mb-12"
          />
          <ul className="grid gap-8 md:grid-cols-3">
            {benefits.map((b) => (
              <li
                key={b.title}
                className="rounded-2xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] p-6 shadow-sm"
              >
                <h3 className="font-display text-2xl uppercase text-[var(--color-deli-ink)]">
                  {b.title}
                </h3>
                <p className="mt-3 text-[var(--color-deli-ink)]/85">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[var(--color-deli-navy)] px-4 py-16 text-[var(--color-deli-warm-white)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Sample offerings"
            title="A starting point"
            description="Every event gets a custom pass — here’s what teams usually ask for first."
            align="center"
            variant="inverted"
          />
          <ul className="mt-10 space-y-4 text-lg">
            {samples.map((s) => (
              <li
                key={s}
                className="flex gap-3 border-b border-[var(--color-deli-blue)]/30 pb-4 last:border-0"
              >
                <span className="text-[var(--color-deli-terracotta)]">★</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <SectionHeading
            eyebrow="Tell us everything"
            title="Plan your event"
            description={`Questions? Email ${site.cateringEmail} or drop a note below — UI only for now, no backend wired up yet.`}
            align="center"
            className="mb-10"
          />
          <CateringInquiryForm />
        </div>
      </section>
    </>
  );
}
