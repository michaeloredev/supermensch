"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function CateringInquiryForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-5 rounded-2xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-cream)] p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      noValidate
    >
      <div>
        <label
          htmlFor="catering-name"
          className="text-sm font-semibold text-[var(--color-deli-ink)]"
        >
          Name
        </label>
        <input
          id="catering-name"
          name="name"
          required
          autoComplete="name"
          className="mt-2 w-full rounded-xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] px-4 py-3 text-[var(--color-deli-ink)] focus:border-[var(--color-deli-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--color-deli-blue)]/30"
        />
      </div>
      <div>
        <label
          htmlFor="catering-email"
          className="text-sm font-semibold text-[var(--color-deli-ink)]"
        >
          Email
        </label>
        <input
          id="catering-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] px-4 py-3 text-[var(--color-deli-ink)] focus:border-[var(--color-deli-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--color-deli-blue)]/30"
        />
      </div>
      <div>
        <label
          htmlFor="catering-guests"
          className="text-sm font-semibold text-[var(--color-deli-ink)]"
        >
          Guest count (approx.)
        </label>
        <input
          id="catering-guests"
          name="guests"
          inputMode="numeric"
          className="mt-2 w-full rounded-xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] px-4 py-3 text-[var(--color-deli-ink)] focus:border-[var(--color-deli-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--color-deli-blue)]/30"
        />
      </div>
      <div>
        <label
          htmlFor="catering-date"
          className="text-sm font-semibold text-[var(--color-deli-ink)]"
        >
          Event date (if known)
        </label>
        <input
          id="catering-date"
          name="date"
          type="date"
          className="mt-2 w-full rounded-xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] px-4 py-3 text-[var(--color-deli-ink)] focus:border-[var(--color-deli-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--color-deli-blue)]/30"
        />
      </div>
      <div>
        <label
          htmlFor="catering-notes"
          className="text-sm font-semibold text-[var(--color-deli-ink)]"
        >
          Tell us what you’re planning
        </label>
        <textarea
          id="catering-notes"
          name="notes"
          rows={4}
          className="mt-2 w-full resize-y rounded-xl border border-[var(--color-deli-sand)] bg-[var(--color-deli-warm-white)] px-4 py-3 text-[var(--color-deli-ink)] focus:border-[var(--color-deli-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--color-deli-blue)]/30"
          placeholder="Pickup vs. full service, dietary notes, dream sandwich situation…"
        />
      </div>
      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        Send inquiry
      </Button>
      {sent ? (
        <p className="text-sm font-medium text-[var(--color-deli-leaf)]" role="status">
          Thanks — we’ll follow up. (Demo only: connect this form to email or
          CRM when ready.)
        </p>
      ) : null}
    </form>
  );
}
