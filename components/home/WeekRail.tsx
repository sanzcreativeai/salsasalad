"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BOOSTERS, BREAKFAST, DAYS, DAY_SHORT, NONVEG_BOWLS, VEG_BOWLS, WRAPS, kitchenToday,
} from "@/lib/data";
import { Mark, SectionHead } from "@/components/Bits";

export default function WeekRail() {
  /**
   * The site is a static export: this component is rendered once at build time
   * and that HTML is served to everyone. Seeding state with kitchenToday()
   * therefore froze the build day into the page under the word "today" — a
   * hydration mismatch, and a false claim about which bowl is today's, which is
   * also what a crawler indexes.
   *
   * So the HTML ships Monday, labelled honestly as Monday, and the real day is
   * resolved after mount. `today` stays null until then, and nothing calls
   * itself "today" while it is null.
   */
  const [day, setDay] = useState<string>(DAYS[0]);
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const t = kitchenToday();
    setToday(t);
    setDay(t);
  }, []);

  const isToday = today !== null && day === today;

  const veg = VEG_BOWLS.find((i) => i.day === day)!;
  const nonveg = NONVEG_BOWLS.find((i) => i.day === day)!;
  const breakfast = BREAKFAST.find((i) => i.day === day)!;
  const booster = BOOSTERS.find((i) => i.day === day)!;
  const wraps = WRAPS.filter((w) => w.day === day || w.day === "Any day");

  const slots = [
    { label: "Breakfast", item: breakfast, time: "By 9 AM" },
    { label: "Veg bowl", item: veg, time: "Lunch & dinner" },
    { label: "Non-veg bowl", item: nonveg, time: "Lunch & dinner" },
  ];

  return (
    <section className="stage-warm section relative overflow-hidden">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            eyebrow="The week, by design"
            title={
              <>
                A different plate
                <br />
                for every day.
              </>
            }
            blurb="The kitchen runs on a six-day rhythm, Monday to Saturday. Nothing repeats, so eating well never turns into eating the same thing."
          />
          <Link
            href="/menu/"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.74rem] uppercase tracking-[0.18em] text-gold-deep"
          >
            Full menu
            <ArrowUpRight size={14} className="transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ------------------------------------------------------ day rail */}
        <div
          role="tablist"
          aria-label="Day of the week"
          className="hide-scrollbar mt-14 flex gap-1 overflow-x-auto border-y border-green/12"
        >
          {DAYS.map((d, i) => {
            const active = d === day;
            return (
              <button
                key={d}
                role="tab"
                aria-selected={active}
                onClick={() => setDay(d)}
                className={`group relative flex shrink-0 items-baseline gap-2.5 px-5 py-5 transition-colors duration-300 sm:flex-1 sm:justify-center ${
                  active ? "text-green" : "text-muted hover:text-green"
                }`}
              >
                <span className={`numeral text-[0.7rem] ${active ? "text-gold-deep" : "text-muted"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-[1.05rem]">
                  <span className="sm:hidden">{DAY_SHORT[d]}</span>
                  <span className="hidden sm:inline">{d}</span>
                </span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* --------------------------------------------------- day lineup */}
        <div key={day} className="mt-12 grid gap-px bg-green/10 md:grid-cols-3 [&>*]:bg-cream-warm">
          {slots.map((s, i) => (
            <article
              key={s.label}
              className="group relative px-1 py-8 opacity-0 md:px-7 [animation:slot-in_0.6s_cubic-bezier(0.22,1,0.36,1)_forwards]"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <header className="flex items-center justify-between gap-3">
                <span className="eyebrow">{s.label}</span>
                <span className="text-[0.66rem] uppercase tracking-[0.15em] text-muted">{s.time}</span>
              </header>

              <h3 className="h3 mt-5 flex items-start gap-2.5">
                <Mark diet={s.item.diet} className="mt-[0.42em]" />
                <span>{s.item.name}</span>
              </h3>

              <div className="mt-7 flex items-end gap-8">
                <span className="block">
                  <span className="numeral block text-[2.3rem] text-green">{s.item.macros!.kcal}</span>
                  <span className="mt-1.5 block text-[0.58rem] uppercase tracking-[0.2em] text-muted">kcal</span>
                </span>
                <span className="block">
                  <span className="numeral block text-[2.3rem] text-gold-deep">{s.item.macros!.protein}g</span>
                  <span className="mt-1.5 block text-[0.58rem] uppercase tracking-[0.2em] text-muted">protein</span>
                </span>
              </div>

              <p className="mt-6 text-[0.8rem] text-muted">750 mL{s.item.note ? ` · ${s.item.note}` : ""}</p>
            </article>
          ))}
        </div>

        {/* ------------------------------------------- booster + wraps row */}
        <div key={`${day}-foot`} className="mt-px grid gap-px bg-green/10 md:grid-cols-3 [&>*]:bg-cream-warm">
          <div
            className="relative px-1 py-7 opacity-0 md:px-7 [animation:slot-in_0.6s_cubic-bezier(0.22,1,0.36,1)_forwards]"
            style={{ animationDelay: "270ms" }}
          >
            <span className="eyebrow">Booster juice</span>
            <p className="mt-4 flex items-start gap-2.5 font-serif text-[1.05rem] leading-snug text-green">
              <span className="mt-[0.5em] h-2 w-2 shrink-0 rounded-full" style={{ background: booster.accent }} />
              {booster.name}
            </p>
          </div>

          <div
            className="relative px-1 py-7 opacity-0 md:col-span-2 md:px-7 [animation:slot-in_0.6s_cubic-bezier(0.22,1,0.36,1)_forwards]"
            style={{ animationDelay: "340ms" }}
          >
            <span className="eyebrow">Wraps today</span>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
              {wraps.map((w) => (
                <li key={w.id} className="flex items-center gap-2 text-[0.92rem] text-green">
                  <Mark diet={w.diet} />
                  {w.name}
                  <span className="text-[0.78rem] text-muted">from ₹{w.sizes![0].price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-[0.8rem] text-muted">
          {isToday ? (
            <>
              Showing <strong className="font-semibold text-green">today</strong>. Tap any day to look ahead.
            </>
          ) : (
            <>
              Showing <strong className="font-semibold text-green">{day}</strong>.{" "}
              {/* Offered only once the real day is known, so the static HTML
                  never carries a link back to a "today" it cannot determine. */}
              {today !== null ? (
                <button onClick={() => setDay(today)} className="underline decoration-gold/60 underline-offset-4 transition hover:text-green">
                  Back to today
                </button>
              ) : (
                <>Tap any day to look ahead.</>
              )}
            </>
          )}
        </p>
      </div>
    </section>
  );
}
