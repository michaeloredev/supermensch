import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Order Online",
  description: "Order pickup or delivery directly from Supermensch SF.",
};

export default function OrderPage() {
  return (
    <>
      <PageHero
        title="Order like a regular"
        subtitle="Skip the apps. Order directly from us — same kitchen, fewer fees, more neighborhood."
        imageSrc="/images/burger.jpg"
        imageAlt="Juicy burger with melted cheese and pickles"
        overlay="dark"
      />

      <section className="bg-[var(--color-deli-cream)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow="Direct"
            title="Pickup & delivery"
            description="We’ll plug in Square, Toast, or your POS partner here — for now, use the placeholders below."
            align="center"
          />
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={site.orderPickupUrl}>Order pickup</Button>
            <Button href={site.orderDeliveryUrl} variant="secondary">
              Order delivery
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-deli-warm-white)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl uppercase tracking-tight text-[var(--color-deli-ink)]">
            Ordering partner embed
          </h2>
          <p className="mt-3 text-[var(--color-deli-ink)]/85">
            Drop your Square Online, Toast, or other ordering iframe or script
            below. No custom checkout in this repo yet — just a clear home for
            the integration.
          </p>
          <div
            className="mt-8 flex min-h-[280px] items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-deli-blue)]/35 bg-[var(--color-deli-cream)] p-8 text-center"
            role="region"
            aria-label="Ordering provider placeholder"
          >
            <div>
              <p className="font-display text-2xl uppercase text-[var(--color-deli-blue-dark)]">
                {site.posPlaceholder}
              </p>
              <p className="mt-2 text-sm text-[var(--color-deli-ink)]/65">
                Replace this block with your live ordering widget.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
