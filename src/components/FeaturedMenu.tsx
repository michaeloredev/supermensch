import { getFeaturedItems } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";

export function FeaturedMenu() {
  const items = getFeaturedItems();

  return (
    <section className="bg-[var(--color-deli-cream)] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="On the menu"
          title="House favorites"
          description="House-smoked meats. Stacked sandwiches. Killer cocktails."
          align="center"
          className="mb-12"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button href="/menu" variant="outline">
            Browse full menu
          </Button>
        </div>
        <p className="mt-6 text-center text-sm text-[var(--color-deli-ink)]/65">
          Menu data is typed in <code className="text-[var(--color-deli-blue-dark)]">src/data/menu.ts</code>{" "}
          — swap the source for a CMS when you connect one.
        </p>
      </div>
    </section>
  );
}
