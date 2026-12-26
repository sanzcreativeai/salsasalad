"use client";

import Link from "next/link";
import { useState } from "react";
import {
  DURATIONS, DURATION_META, PLANS, PLAN_TERMS,
  planPrice, perDay, rupees, type Diet,
} from "@/lib/data";

/**
 * The full subscription price list on the homepage: every plan against every
 * duration, for both diets.
 *
 * Thirty numbers is a lot for a homepage, so the diet is a toggle rather than
 * two tables side by side, and the whole grid scrolls sideways on a phone
 * instead of shrinking the figures to the point of illegibility. Every price
 * is read from PLANS — nothing here is typed in by hand, so the table cannot
 * drift away from the Meal Plans page.
 */
export default function Subscriptions() {
  const [diet, setDiet] = useState<Diet>("veg");

  return (
    <section id="subscriptions" className="border-b border-warmgrey">
      <div className="shell py-12 lg:py-16">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Subscriptions</span>
            <h2 className="mt-1 t-headline text-charcoal">
              Every plan, every length, one price list.
            </h2>
            <p className="t-body mt-2 max-w-2xl text-subtle">
              Door-to-door delivery is included in every price. Pick a plan to open the
              full details and build your order.
            </p>
          </div>

          <div
            role="group"
            aria-label="Diet"
            className="flex shrink-0 rounded-md border border-warmgrey bg-surface p-1"
          >
            {(["veg", "nonveg"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiet(d)}
                aria-pressed={diet === d}
                className={`min-h-10 rounded px-4 t-label transition-colors duration-150 ease-out ${
                  diet === d ? "bg-olive text-white" : "text-charcoal hover:text-olive"
                }`}
              >
                {d === "veg" ? "Vegetarian" : "Non-veg"}
              </button>
            ))}
          </div>
        </div>

        {/* Sideways scroll beats shrinking: five duration columns cannot fit a
            360px phone at a readable size. */}
        <div data-reveal data-reveal-delay="60" className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">
              Salsa Salad subscription prices by plan and number of days,
              {diet === "veg" ? " vegetarian" : " non-vegetarian"}.
            </caption>
            <thead>
              <tr className="border-b border-warmgrey">
                <th scope="col" className="py-3 pr-4 eyebrow">Plan</th>
                {DURATIONS.map((d) => (
                  <th key={d} scope="col" className="px-3 py-3 text-right">
                    <span className="block eyebrow">{DURATION_META[d].label}</span>
                    {DURATION_META[d].badge && (
                      <span className="mt-1 inline-block tag bg-terracotta text-charcoal">
                        {DURATION_META[d].badge}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => (
                <tr key={p.id} className="border-b border-warmgrey last:border-0">
                  <th scope="row" className="py-4 pr-4 align-top font-normal">
                    <Link
                      href="/plans/"
                      className="t-title text-olive underline-offset-4 hover:underline"
                    >
                      {p.name}
                    </Link>
                    <span className="mt-1 block t-label-sm text-subtle">
                      {p.meals.length} {p.meals.length === 1 ? "meal" : "meals"} a day
                      {!p.dietApplies && " • vegetarian"}
                    </span>
                  </th>
                  {DURATIONS.map((d) => (
                    <td key={d} className="px-3 py-4 text-right align-top tabular-nums">
                      <span className="block t-title text-charcoal">
                        {rupees(planPrice(p.id, diet, d))}
                      </span>
                      {d > 1 && (
                        <span className="mt-0.5 block t-label-sm text-subtle">
                          {rupees(Math.round(perDay(p.id, diet, d)))}/day
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Breakfast carries one price for everyone, which the toggle would
            otherwise make look like a mistake. */}
        {diet === "nonveg" && (
          <p className="mt-4 t-label-sm text-subtle">
            Breakfast is vegetarian for everyone, so it is the same price on both.
          </p>
        )}

        <div
          data-reveal
          data-reveal-delay="100"
          className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-warmgrey pt-6"
        >
          <ul className="flex flex-col gap-1">
            {PLAN_TERMS.map((term) => (
              <li key={term} className="t-label-sm text-subtle">{term}</li>
            ))}
          </ul>
          <Link href="/plans/" className="btn btn-primary">
            See full subscription details
          </Link>
        </div>
      </div>
    </section>
  );
}
