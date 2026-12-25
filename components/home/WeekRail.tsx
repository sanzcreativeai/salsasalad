"use client";

import { useEffect, useState } from "react";
import { BOOSTERS, BREAKFAST, CATEGORIES, DAYS, kitchenToday, rupees, singleItemPrice } from "@/lib/data";

export default function WeekRail() {
  // Never seeded from kitchenToday() during render: this is a static export,
  // so a build-time day would be frozen into the HTML a crawler reads.
  const [day, setDay] = useState<string>(DAYS[0]);
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => { const t = kitchenToday(); setToday(t); setDay(t); }, []);

  const forDay = (id: string) =>
    CATEGORIES.find((c) => c.id === id)?.items.find((i) => i.day === day) ?? null;

  const cells = [
    { label: "Breakfast • By 9 AM", item: BREAKFAST.find((i) => i.day === day) ?? null, cat: "breakfast" },
    { label: "Veg Bowl • 750 mL", item: forDay("veg-bowls"), cat: "veg-bowls" },
    { label: "Non-Veg Bowl • 750 mL", item: forDay("non-veg-bowls"), cat: "non-veg-bowls" },
  ];
  const booster = BOOSTERS.find((b) => b.day === day) ?? null;

  return (
    <section className="border-b border-warmgrey">
      <div className="shell py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div data-reveal>
            <h2 className="t-headline text-charcoal">A different plate for every day</h2>
            <p className="t-body mt-2 max-w-2xl text-subtle">
              Our kitchen runs Monday to Saturday, so eating well never feels repetitive.
            </p>
          </div>

          <div role="group" aria-label="Choose a day" className="flex flex-wrap gap-2">
            {DAYS.map((d) => {
              const on = d === day;
              return (
                <button
                  key={d} type="button" onClick={() => setDay(d)} aria-pressed={on}
                  className={`min-h-11 rounded px-4 t-label transition-colors duration-150 ease-out ${
                    on ? "bg-olive text-white" : "border border-warmgrey bg-surface text-charcoal hover:bg-sage"
                  }`}
                >
                  {d.slice(0, 3)}
                  {today === d && <span className="sr-only"> (today)</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card mt-8 grid grid-cols-1 gap-px overflow-hidden bg-warmgrey sm:grid-cols-2 lg:grid-cols-4">
          {cells.map((c) => (
            <div key={c.label} className="flex flex-col gap-1 bg-cream p-5">
              <span className="t-label-sm text-accent-dark">{c.label}</span>
              {c.item ? (
                <>
                  <h3 className="t-title text-charcoal">{c.item.name}</h3>
                  {c.item.macros && (
                    <span className="t-label-sm tabular-nums text-subtle">
                      {c.item.macros.kcal} kcal • {c.item.macros.protein}g protein
                    </span>
                  )}
                  <span className="mt-3 t-title tabular-nums text-olive">
                    {singleItemPrice(c.cat, c.item) ? rupees(singleItemPrice(c.cat, c.item)!) : "—"}
                  </span>
                </>
              ) : (
                <p className="t-body text-subtle">Not on the menu this day.</p>
              )}
            </div>
          ))}

          <div className="flex flex-col gap-1 bg-cream p-5">
            <span className="t-label-sm text-accent-dark">Booster Juice • 750 mL</span>
            <h3 className="t-title text-charcoal">{booster ? booster.name : "Not today"}</h3>
            <span className="t-label-sm text-subtle">Cold-pressed fresh the morning it goes out</span>
            <span className="mt-3 t-label-sm text-subtle">Optional add-on</span>
          </div>
        </div>
      </div>
    </section>
  );
}
