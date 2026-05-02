"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function EmailSignup() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="border-y border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-4xl uppercase tracking-tight text-[var(--color-deli-ink)] sm:text-5xl">
          Get the good stuff
        </h2>
        <p className="mt-3 text-lg text-[var(--color-deli-ink)]/85">
          Specials, pop-ups, and the occasional latke forecast. No spam — we’re
          a restaurant, not a marketing robot.
        </p>
        <form
          className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          noValidate
        >
          <label htmlFor="email-signup" className="sr-only">
            Email address
          </label>
          <input
            id="email-signup"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="min-h-[48px] flex-1 rounded-xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-cream)] px-4 text-[var(--color-deli-ink)] placeholder:text-[var(--color-deli-ink)]/40 focus:border-[var(--color-deli-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--color-deli-blue)]/30"
          />
          <Button type="submit" variant="primary" className="sm:min-w-[140px]">
            Sign up
          </Button>
        </form>
        {submitted ? (
          <p
            className="mt-4 text-sm font-medium text-[var(--color-deli-leaf)]"
            role="status"
          >
            You’re in. We’ll be in touch.
          </p>
        ) : (
          <p className="mt-4 text-xs text-[var(--color-deli-ink)]/55">
            This form is UI-only for now — hook it to your email tool when
            ready.
          </p>
        )}
      </div>
    </section>
  );
}
