import { Button } from "@/components/Button";
import { site } from "@/data/site";

export function OrderCta() {
  return (
    <section className="bg-[var(--color-deli-blue-dark)] px-4 py-16 text-[var(--color-deli-warm-white)] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-deli-blue-light)]">
            Direct ordering
          </p>
          <h2 className="font-display text-4xl uppercase tracking-tight sm:text-5xl">
            Skip the apps. Order directly from us.
          </h2>
          <p className="text-lg text-[var(--color-deli-warm-white)]/90">
            Same kitchen. Better for the neighborhood. Fewer middlemen between
            you and the sandwich.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-end lg:w-auto">
          <Button href={site.orderPickupUrl} variant="primary">
            Order pickup
          </Button>
          <Button
            href={site.orderDeliveryUrl}
            variant="outline"
            className="border-[var(--color-deli-warm-white)] text-[var(--color-deli-warm-white)] hover:bg-[var(--color-deli-warm-white)]/10"
          >
            Order delivery
          </Button>
        </div>
      </div>
    </section>
  );
}
