import Image from "next/image";
import type { MenuItem } from "@/data/menu";

type MenuCardProps = {
  item: MenuItem;
};

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-deli-blue)]/20 bg-[var(--color-deli-warm-white)] shadow-sm transition hover:border-[var(--color-deli-dusty-rose)]/50 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-deli-sand)]/40">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-display text-2xl uppercase tracking-tight text-[var(--color-deli-ink)]">
            {item.name}
          </h3>
          <p className="shrink-0 font-semibold text-[var(--color-deli-blue-dark)]">
            ${item.price}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-[var(--color-deli-ink)]/80">
          {item.description}
        </p>
        {item.tags.length > 0 ? (
          <ul className="mt-auto flex flex-wrap gap-2 pt-1">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--color-deli-dusty-rose)]/40 bg-[var(--color-deli-cream)] px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-[var(--color-deli-ink)]/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
