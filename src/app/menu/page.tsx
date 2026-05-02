import type { Metadata } from "next";
import Link from "next/link";
import { MenuCard } from "@/components/MenuCard";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import {
  getItemsByCategory,
  menuCategories,
  type MenuCategory,
} from "@/data/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Sandwiches, small plates, drinks, and desserts at Supermensch SF.",
};

function categoryToId(category: MenuCategory): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export default function MenuPage() {
  return (
    <>
      <PageHero
        title="The menu"
        subtitle="Everything you need to argue about who’s ordering the pastrami."
        imageSrc="/images/pastrami.jpg"
        imageAlt="House-smoked pastrami sandwich on a plate"
        overlay="dark"
      />

      <div className="bg-[var(--color-deli-cream)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Browse"
            title="Find your order"
            description="Categories mirror how we’ll structure CMS content later — swap the array source for Sanity when you’re ready."
          />

          <nav
            className="mt-10 flex snap-x gap-2 overflow-x-auto pb-2 lg:flex-wrap"
            aria-label="Menu categories"
          >
            {menuCategories.map((cat) => (
              <a
                key={cat}
                href={`#${categoryToId(cat)}`}
                className="snap-start rounded-full border border-[var(--color-deli-blue-dark)]/25 bg-[var(--color-deli-warm-white)] px-4 py-2 text-sm font-semibold text-[var(--color-deli-ink)] whitespace-nowrap transition hover:border-[var(--color-deli-dusty-rose)]/60"
              >
                {cat}
              </a>
            ))}
          </nav>

          <div className="mt-14 space-y-20">
            {menuCategories.map((category) => {
              const items = getItemsByCategory(category);
              return (
                <section
                  key={category}
                  id={categoryToId(category)}
                  className="scroll-mt-28"
                >
                  <h2 className="font-display text-4xl uppercase tracking-tight text-[var(--color-deli-ink)]">
                    {category}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[var(--color-deli-ink)]/75">
                    {category === "Sandwiches" &&
                      "Stacked, sauced, and built to share — or not."}
                    {category === "Small Plates" &&
                      "Start the table off right — crispy, savory, snackable."}
                    {category === "Drinks" &&
                      "Cocktails, classics, and the deli sodas you crave."}
                    {category === "Desserts" &&
                      "Sweet finishes — still worth the walk home."}
                  </p>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <p className="mt-16 text-center text-sm text-[var(--color-deli-ink)]/65">
            Prices and availability may vary — data shape is ready for{" "}
            <Link
              href="/order"
              className="font-medium text-[var(--color-deli-blue-dark)] underline-offset-2 hover:underline"
            >
              direct ordering
            </Link>{" "}
            integration.
          </p>
        </div>
      </div>
    </>
  );
}
