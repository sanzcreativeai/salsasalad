"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import {
  DAYS, DURATIONS, DURATION_META, PLANS, PLAN_TERMS,
  perDay, planPrice, rupees, savingVsSingleDay,
  type Diet, type Duration, type PlanId,
} from "@/lib/data";
import { composePlanMessage } from "@/lib/whatsapp";
import { useOrder } from "@/components/OrderProvider";

/** Counts the price to its new value whenever the selection changes. */
function useAnimatedNumber(value: number) {
  const [display, setDisplay] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      from.current = value;
      return;
    }
    const start = performance.now();
    const a = from.current;
    const d = 520;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / d);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(a + (value - a) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
      else from.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return display;
}

export default function PlanConfigurator() {
  const [planId, setPlanId] = useState<PlanId>("ld");
  const [diet, setDiet] = useState<Diet>("veg");
  const [days, setDays] = useState<Duration>(12);
  const [boosters, setBoosters] = useState(false);
  const [startDay, setStartDay] = useState<string>("");
  const { review } = useOrder();

  const plan = PLANS.find((p) => p.id === planId)!;
  const price = planPrice(planId, diet, days);
  const animated = useAnimatedNumber(price);
  const daily = perDay(planId, diet, days);
  const saving = savingVsSingleDay(planId, diet, days);
  const meta = DURATION_META[days];
  const dietLabel = plan.dietApplies ? (diet === "veg" ? "Vegetarian" : "Non-vegetarian") : "Vegetarian";

  const send = () =>
    review(
      composePlanMessage({
        planName: plan.name,
        diet: dietLabel,
        days,
        price,
        validity: meta.validity,
        startDay: startDay || undefined,
        boosters,
      }),
      "Your meal plan",
    );

  return (
    <section className="stage-warm field section-sm relative">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* ------------------------------------------------- the choices */}
          <div className="space-y-10">
            {/* 1 — meals */}
            <fieldset>
              <legend className="flex items-baseline gap-3.5">
                <span aria-hidden="true" className="numeral text-[0.76rem] text-gold-deep">01</span>
                <span className="eyebrow">Choose your meals</span>
              </legend>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PLANS.map((p) => {
                  const active = p.id === planId;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setPlanId(p.id)}
                      aria-pressed={active}
                      className={`card group flex items-start gap-3.5 rounded-[3px] p-5 text-left transition-all duration-400 ${
                        active ? "border-gold bg-white shadow-[0_14px_34px_-26px_rgba(29,73,46,0.55)]" : "hover:border-gold/45"
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                          active ? "border-gold bg-gold text-green-deep" : "border-green/25 text-transparent"
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-serif text-[1.1rem] leading-snug text-green">{p.name}</span>
                        <span className="mt-1.5 block text-[0.72rem] uppercase tracking-[0.13em] text-muted">
                          {p.meals.length} meal{p.meals.length > 1 ? "s" : ""} a day
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2 — diet */}
            <fieldset>
              <legend className="flex items-baseline gap-3.5">
                <span aria-hidden="true" className="numeral text-[0.76rem] text-gold-deep">02</span>
                <span className="eyebrow">Choose your diet</span>
              </legend>

              {plan.dietApplies ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  {(["veg", "nonveg"] as Diet[]).map((d) => {
                    const active = diet === d;
                    return (
                      <button
                        key={d}
                        onClick={() => setDiet(d)}
                        aria-pressed={active}
                        className={`flex items-center gap-2.5 rounded-full border px-5 py-3 text-[0.78rem] font-semibold transition-all duration-300 ${
                          active ? "border-gold bg-white text-green" : "border-green/18 text-muted hover:border-gold/45"
                        }`}
                      >
                        <span className={`mark ${d === "veg" ? "mark-veg" : "mark-nonveg"}`} />
                        {d === "veg" ? "Vegetarian" : "Non-vegetarian"}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="body mt-6 max-w-md text-[0.88rem]">
                  Breakfast is oats and chia oats, so every breakfast plan is vegetarian.
                </p>
              )}
            </fieldset>

            {/* 3 — duration */}
            <fieldset>
              <legend className="flex items-baseline gap-3.5">
                <span aria-hidden="true" className="numeral text-[0.76rem] text-gold-deep">03</span>
                <span className="eyebrow">Choose how many days</span>
              </legend>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {DURATIONS.map((d) => {
                  const active = days === d;
                  const m = DURATION_META[d];
                  return (
                    <button
                      key={d}
                      onClick={() => setDays(d)}
                      aria-pressed={active}
                      className={`card relative flex flex-col items-center rounded-[3px] px-3 py-5 transition-all duration-400 ${
                        active ? "border-gold bg-white shadow-[0_14px_34px_-26px_rgba(29,73,46,0.55)]" : "hover:border-gold/45"
                      }`}
                    >
                      {m.badge && (
                        <span className="absolute -top-2.5 whitespace-nowrap rounded-full bg-gold px-2.5 py-0.5 text-[0.56rem] font-bold uppercase tracking-[0.1em] text-green-deep">
                          {m.badge}
                        </span>
                      )}
                      <span className={`numeral text-[1.65rem] ${active ? "text-green" : "text-muted"}`}>{d}</span>
                      <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        {d === 1 ? "day" : "days"}
                      </span>
                      <span className="mt-2.5 text-[0.66rem] tabular-nums text-muted">
                        {rupees(Math.round(perDay(planId, diet, d)))}/day
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 4 — extras */}
            <fieldset>
              <legend className="flex items-baseline gap-3.5">
                <span aria-hidden="true" className="numeral text-[0.76rem] text-gold-deep">04</span>
                <span className="eyebrow">Anything else</span>
              </legend>

              <div className="mt-6 space-y-4">
                <label className="card flex cursor-pointer items-start gap-3.5 rounded-[3px] p-5">
                  <input
                    type="checkbox"
                    checked={boosters}
                    onChange={(e) => setBoosters(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#B79836]"
                  />
                  <span>
                    <span className="block font-semibold text-green">Add booster drinks</span>
                    <span className="mt-1 block text-[0.8rem] text-muted">
                      A fresh 750 mL juice with your meals. Price to be confirmed — we&rsquo;ll tell you
                      when we reply.
                    </span>
                  </span>
                </label>

                <div className="card rounded-[3px] p-5">
                  <label htmlFor="start-day" className="block font-semibold text-green">
                    Preferred start day <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <select
                    id="start-day"
                    value={startDay}
                    onChange={(e) => setStartDay(e.target.value)}
                    className="mt-3 w-full rounded-sm border border-green/15 bg-white px-3.5 py-2.5 text-[0.88rem] text-ink outline-none transition focus:border-gold"
                  >
                    <option value="">No preference</option>
                    {DAYS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>
          </div>

          {/* ------------------------------------------------- the summary */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass-panel rounded-[4px] p-7 sm:p-8">
              <p className="eyebrow">Your plan</p>

              <h2 className="h3 mt-4">{plan.name}</h2>
              <p className="mt-2 text-[0.78rem] uppercase tracking-[0.13em] text-muted">
                {dietLabel} · {meta.label}
              </p>

              <div className="mt-8 border-y border-green/10 py-7">
                <span className="numeral block text-[3.2rem] leading-none text-green">
                  {rupees(animated)}
                </span>
                <p className="mt-3 text-[0.82rem] text-muted">
                  about <strong className="font-semibold text-green">{rupees(Math.round(daily))}</strong> a
                  day · delivery included
                </p>
                {saving > 0 && (
                  <p className="mt-2 text-[0.82rem] text-gold-deep">
                    Saves {rupees(saving)} against buying the same days one at a time.
                  </p>
                )}
              </div>

              <ul className="mt-7 space-y-3 text-[0.84rem] text-muted">
                {[
                  `${plan.meals.join(", ")} — ${days} ${days === 1 ? "day" : "days"}`,
                  meta.validity,
                  "Monday to Saturday, paid in advance",
                  "Door-to-door delivery included",
                  ...(boosters ? ["Booster drinks added — price confirmed on reply"] : []),
                  ...(startDay ? [`Preferred start: ${startDay}`] : []),
                ].map((l) => (
                  <li key={l} className="flex gap-2.5">
                    <Check size={14} className="mt-0.5 shrink-0 text-gold-deep" />
                    {l}
                  </li>
                ))}
              </ul>

              <button onClick={send} className="btn btn-solid mt-8 w-full">
                <MessageCircle size={16} />
                Start this plan
              </button>

              <p className="mt-4 text-[0.74rem] leading-relaxed text-muted">
                You&rsquo;ll see the message before it sends. Your plan is confirmed once we reply.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 text-[0.76rem] leading-relaxed text-muted">
              {PLAN_TERMS.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
