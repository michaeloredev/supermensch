"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-deli-sand)]/60 bg-[var(--color-deli-cream)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-2xl uppercase tracking-tight text-[var(--color-deli-blue-dark)]"
          onClick={() => setOpen(false)}
        >
          {site.restaurantName}
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-[var(--color-deli-sand)]/40 text-[var(--color-deli-ink)]"
                    : "text-[var(--color-deli-ink)]/80 hover:bg-[var(--color-deli-warm-white)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/order"
            className="hidden rounded-xl bg-[var(--color-deli-terracotta)] px-4 py-2 text-sm font-semibold text-[var(--color-deli-warm-white)] shadow-sm transition hover:brightness-105 sm:inline-flex"
          >
            Order
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-[var(--color-deli-blue-dark)]/30 p-2 text-[var(--color-deli-ink)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle menu</span>
            <span aria-hidden className="text-xl leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--color-deli-sand)]/60 bg-[var(--color-deli-cream)] px-4 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-[var(--color-deli-ink)] hover:bg-[var(--color-deli-warm-white)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/order"
              className="mt-2 rounded-xl bg-[var(--color-deli-terracotta)] px-4 py-3 text-center font-semibold text-[var(--color-deli-warm-white)]"
              onClick={() => setOpen(false)}
            >
              Order Online
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
