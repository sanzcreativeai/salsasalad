"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import {
  DURATIONS, DURATION_META, PLANS, perDay, planPrice, rupees,
  type Diet, type Duration,
} from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

const MEALS = [
  { id: "breakfast", label: "Breakfast only (1 meal)", perDay: 1 },
  { id: "lunch", label: "Lunch only (1 meal)", perDay: 1 },
  { id: "dinner", label: "Dinner only (1 meal)", perDay: 1 },
  { id: "bl", label: "Breakfast + Lunch (2 meals)", perDay: 2 },
  { id: "ld", label: "Lunch + Dinner (2 meals)", perDay: 2 },
  { id: "bld", label: "All three meals (3 meals)", perDay: 3 },
] as const;

type MealId = (typeof MEALS)[number]["id"];

export default function Configurator() {
  const [diet, setDiet] = useState<Diet>("veg");
  const [meal, setMeal] = useState<MealId>("ld");
  const [days, setDays] = useState<Duration>(12);
  const [booster, setBooster] = useState(false);
  const [start, setStart] = useState("");

  const chosen = MEALS.find((m) => m.id === meal)!;
  const plan = PLANS.find((p) => p.id === meal)!;
  // Breakfast is priced the same either way; show the honest label.
  const effectiveDiet: Diet = plan.dietApplies ? diet : "veg";
  const total = planPrice(meal, effectiveDiet, days);

  const message = useMemo(() => {
    const dietWord = plan.dietApplies ? (diet === "veg" ? "vegetarian" : "non-vegetarian") : "vegetarian";
    return [
      `Hi Salsa Salad! I'd like to start a meal plan.`,
      `Plan: ${plan.name} (${dietWord})`,
      `Duration: ${DURATION_META[days].label} — ${DURATION_META[days].validity}`,
      `Meals: ${days * chosen.perDay} total (${chosen.perDay}/day)`,
      booster ? `Extras: booster drinks (price to confirm)` : null,
      start ? `Preferred start: ${start}` : null,
      `Total: ${rupees(total)}`,
    ].filter(Boolean).join("\n");
  }, [plan, diet, days, chosen, booster, start, total]);

  const pill = (on: boolean) =>
    `min-h-11 rounded border px-4 py-3 text-left t-label-sm transition-colors duration-150 ease-out ${
      on ? "border-olive bg-sage text-olive" : "border-warmgrey bg-surface text-charcoal hover:bg-cream"
    }`;

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* ------------------------------------------------------- steps 1–4 */}
      <div className="card flex flex-col gap-8 p-6 lg:col-span-7 lg:p-8">
        <fieldset className="flex flex-col gap-3">
          <legend className="eyebrow">Step 1 • Select meal preference</legend>
          <div className="grid grid-cols-2 gap-3">
            {(["veg", "nonveg"] as const).map((d) => (
              <button key={d} type="button" onClick={() => setDiet(d)} aria-pressed={diet === d} className={pill(diet === d)}>
                {d === "veg" ? "Vegetarian" : "Non-vegetarian"}
              </button>
            ))}
          </div>
          {!plan.dietApplies && (
            <p className="t-label-sm text-subtle">Breakfast is vegetarian, and priced the same either way.</p>
          )}
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-warmgrey pt-6">
          <legend className="eyebrow">Step 2 • Choose meals per day</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MEALS.map((m) => (
              <button key={m.id} type="button" onClick={() => setMeal(m.id)} aria-pressed={meal === m.id} className={pill(meal === m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-warmgrey pt-6">
          <legend className="eyebrow">Step 3 • Select plan duration</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {DURATIONS.map((d) => (
              <button key={d} type="button" onClick={() => setDays(d)} aria-pressed={days === d}
                className={`${pill(days === d)} text-center`}>
                {DURATION_META[d].label}
                <span className="block text-[11px] font-normal">{DURATION_META[d].validity}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-4 border-t border-warmgrey pt-6 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="eyebrow">Step 4 • Choose start date</span>
            <input
              type="date" value={start} onChange={(e) => setStart(e.target.value)}
              className="min-h-11 rounded border border-warmgrey bg-surface px-3.5 t-body text-charcoal"
            />
          </label>
          <label className="flex min-h-11 cursor-pointer items-start gap-3 self-end rounded border border-warmgrey bg-cream p-3">
            <input
              type="checkbox" checked={booster} onChange={(e) => setBooster(e.target.checked)}
              className="mt-1 accent-[color:var(--color-olive)]"
            />
            <span>
              <span className="block t-label-sm text-charcoal">Add booster drinks (750 mL)</span>
              <span className="t-label-sm text-subtle">Price confirmed on WhatsApp</span>
            </span>
          </label>
        </div>
      </div>

      {/* --------------------------------------------------- steps 5, 6, 7 */}
      <aside className="flex flex-col gap-5 rounded-md border border-olive bg-surface p-6 lg:sticky lg:top-24 lg:col-span-5 lg:p-8">
        <div className="border-b border-warmgrey pb-3">
          <span className="eyebrow">Steps 5 &amp; 6 • Review &amp; total</span>
          <h3 className="mt-1 t-headline-sm text-olive">
            {plan.name} ({plan.dietApplies && diet === "nonveg" ? "Non-vegetarian" : "Vegetarian"})
          </h3>
          <span className="t-label-sm text-subtle">
            {DURATION_META[days].label} plan • {DURATION_META[days].validity}
          </span>
        </div>

        <dl className="flex flex-col gap-2.5 t-body tabular-nums">
          <div className="flex justify-between gap-4"><dt className="text-subtle">Duration</dt><dd className="font-medium text-charcoal">{DURATION_META[days].label}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-subtle">Number of meals</dt><dd className="font-medium text-charcoal">{days * chosen.perDay} ({chosen.perDay}/day)</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-subtle">Extras</dt><dd className="font-medium text-charcoal">{booster ? "Booster drinks (TBC)" : "None"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-subtle">Delivery</dt><dd className="text-right font-medium text-charcoal">Free ≤5 km • ₹10/km beyond</dd></div>
        </dl>

        <div className="flex items-baseline justify-between gap-4 rounded border border-warmgrey bg-cream p-4 tabular-nums">
          <div>
            <span className="block t-label text-charcoal">Total payable</span>
            <span className="t-label-sm text-subtle">About {rupees(Math.round(perDay(meal, effectiveDiet, days)))}/day • Paid in advance</span>
          </div>
          <span className="t-headline text-olive">{rupees(total)}</span>
        </div>

        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
          <MessageCircle size={18} aria-hidden="true" />
          Continue on WhatsApp
        </a>
        <p className="t-label-sm text-center text-subtle">
          Step 7: your plan is confirmed once we reply on WhatsApp.
        </p>
      </aside>
    </div>
  );
}
