"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { BOOSTERS, BOOSTER_PRICE, CATEGORIES, CATEGORY_PHOTOS, DAYS, DAY_SHORT, kitchenToday, type Diet } from "@/lib/data";
import { Mark, Pending } from "@/components/Bits";
import ItemRow from "./ItemRow";
import { useOrder } from "@/components/OrderProvider";

type DietFilter = Diet | "all";
type DayFilter = string; // "all" | a weekday

const NAV = [
  ...CATEGORIES.map((c) => ({ id: c.id, title: c.title })),
  { id: "booster-drinks", title: "Booster Drinks" },
];

export default function MenuClient() {
  const [diet, setDiet] = useState<DietFilter>("all");
  const [day, setDay] = useState<DayFilter>("all");
  const { add } = useOrder();

  const sections = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        ...c,
        items: c.items.filter(
          (i) =>
            (diet === "all" || i.diet === diet) &&
            (day === "all" || i.day === day || i.day === "Any day"),
        ),
      })),
    [diet, day],
  );

  const boosters = useMemo(
    () => BOOSTERS.filter((b) => day === "all" || b.day === day),
    [day],
  );

  const shown = sections.reduce((n, s) => n + s.items.length, 0) + (diet === "nonveg" ? 0 : boosters.length);
  const filtered = diet !== "all" || day !== "all";

  return (
    <>
      {/* ------------------------------------------------------ filter bar */}
      <div className="glass-nav sticky top-[4.25rem] z-30 border-t border-gold/20">
        <div className="shell">
          {/* category jump links */}
          <nav aria-label="Menu sections" className="hide-scrollbar -mx-1 flex gap-1 overflow-x-auto py-3">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="shrink-0 rounded-full px-3.5 py-1.5 text-[0.74rem] font-medium text-green/75 transition-colors duration-300 hover:bg-green hover:text-cream"
              >
                {n.title}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t border-green/10 py-3 lg:flex-row lg:items-center lg:justify-between">
            {/* diet */}
            <div className="flex items-center gap-3">
              <span className="hidden text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-muted sm:inline">
                Diet
              </span>
              <div role="group" aria-label="Filter by diet" className="flex rounded-full border border-green/15 p-0.5">
                {([
                  { v: "all" as const, l: "All" },
                  { v: "veg" as const, l: "Veg" },
                  { v: "nonveg" as const, l: "Non-veg" },
                ]).map((o) => (
                  <button
                    key={o.v}
                    onClick={() => setDiet(o.v)}
                    aria-pressed={diet === o.v}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 ${
                      diet === o.v ? "bg-green text-cream" : "text-muted hover:text-green"
                    }`}
                  >
                    {o.v !== "all" && (
                      <span className={`mark ${o.v === "veg" ? "mark-veg" : "mark-nonveg"} !h-3 !w-3 ${diet === o.v ? "!text-cream" : ""}`} />
                    )}
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            {/* day */}
            <div className="flex items-center gap-3">
              <span className="hidden text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-muted sm:inline">
                Day
              </span>
              <div className="hide-scrollbar flex gap-0.5 overflow-x-auto rounded-full border border-green/15 p-0.5">
                <button
                  onClick={() => setDay("all")}
                  aria-pressed={day === "all"}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 ${
                    day === "all" ? "bg-green text-cream" : "text-muted hover:text-green"
                  }`}
                >
                  All week
                </button>
                {DAYS.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDay(d)}
                    aria-pressed={day === d}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 ${
                      day === d ? "bg-green text-cream" : "text-muted hover:text-green"
                    } ${d === kitchenToday() && day !== d ? "text-gold-deep" : ""}`}
                  >
                    {DAY_SHORT[d]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filtered && (
            <p className="pb-3 text-[0.74rem] text-muted">
              Showing {shown} item{shown === 1 ? "" : "s"}
              {day !== "all" && <> available on <strong className="font-semibold text-green">{day}</strong></>}
              {diet !== "all" && <> · {diet === "veg" ? "vegetarian" : "non-vegetarian"} only</>}
              {" · "}
              <button
                onClick={() => { setDiet("all"); setDay("all"); }}
                className="underline decoration-gold/60 underline-offset-4 transition hover:text-green"
              >
                Clear filters
              </button>
            </p>
          )}
        </div>
      </div>

      {/* --------------------------------------------------------- sections */}
      {sections.map((c, ci) => {
        if (!c.items.length) return null;
        const photo = CATEGORY_PHOTOS.has(c.id) ? c.image : null;
        /* One continuous cream surface. These sections used to alternate
           cream/warm, which banded the page into visibly different colours;
           a hairline now does the separating that the colour change did. */
        return (
          <section
            key={c.id}
            id={c.id}
            className={`stage-cream scroll-mt-40 section-sm ${ci ? "border-t border-green/10" : ""}`}
          >
            <div className="shell">
              <header
                className={
                  photo
                    ? `scene grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 ${
                        ci % 2 ? "lg:[&>figure]:order-first" : ""
                      }`
                    : "scene"
                }
              >
                <div data-stagger>
                  <div data-anim="fade-up" className="flex items-center gap-4">
                    <span aria-hidden="true" className="numeral text-[0.76rem] text-gold-deep">
                      {String(ci + 1).padStart(2, "0")}
                    </span>
                    <p className="eyebrow">{c.kicker}</p>
                  </div>
                  <h2 data-anim="fade-up" className="h2 mt-4">{c.title}</h2>
                  <div data-anim="fade-up" className="mt-5 h-px w-14 bg-gold/60" />
                  <p data-anim="fade-up" className={`lead mt-6 ${photo ? "max-w-md" : "max-w-2xl"}`}>{c.blurb}</p>
                </div>

                {photo && (
                  <figure data-enter3d className="keyline keyline-inset rounded-[3px] p-2.5">
                    <span className="relative block aspect-[785/417] w-full overflow-hidden rounded-[2px]">
                      <Image
                        src={photo}
                        alt={`${c.title} from Salsa Salad`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 46vw"
                        className="object-cover"
                      />
                    </span>
                  </figure>
                )}
              </header>

              <div data-stagger="0.06" className="mt-12 border-t border-green/10">
                {c.items.map((item) => (
                  <ItemRow key={item.id} item={item} categoryId={c.id} />
                ))}
              </div>

              {c.id === "fruit-bowl" && (
                <p className="mt-6 text-[0.8rem] text-muted">
                  Booster drinks are extra and can be added to any order.
                </p>
              )}
            </div>
          </section>
        );
      })}

      {/* --------------------------------------------------------- boosters */}
      {diet !== "nonveg" && boosters.length > 0 && (
        <section id="booster-drinks" className="stage-deep grain relative scroll-mt-40 overflow-hidden">
          <div className="shell relative z-10 section-sm">
            <div>
              <div data-stagger>
                <div data-anim="fade-up" className="flex items-center gap-4">
                  <span className="numeral text-[0.76rem] text-gold-light">06</span>
                  <p className="eyebrow eyebrow-light">Optional extra</p>
                </div>
                <h2 data-anim="fade-up" className="h2 mt-4">Booster Drinks</h2>
                <div data-anim="fade-up" className="mt-5 h-px w-14 bg-gold-light/60" />
                <p data-anim="fade-up" className="lead mt-6 max-w-2xl">
                  Cold fresh juice, 750 mL, pressed the morning it goes out. One for each day, and you can
                  add it to any order or plan.
                </p>
                <div data-anim="fade-up" className="mt-7">
                  <Pending className="!border-gold-light/50 !bg-gold-light/10 !text-gold-light">
                    Price to be confirmed
                  </Pending>
                </div>
              </div>

            </div>

            <ul data-stagger className="mt-14 grid gap-px bg-cream/12 sm:grid-cols-2 lg:grid-cols-3 [&>*]:bg-green">
              {boosters.map((b) => (
                <li key={b.id} data-anim="fade-up" className="flex items-start justify-between gap-5 p-7">
                  <div className="min-w-0">
                    <p className="text-[0.64rem] font-semibold uppercase tracking-[0.19em] text-cream/70">
                      {b.day}
                    </p>
                    <p className="mt-3 flex items-start gap-2.5 font-serif text-[1.1rem] leading-snug text-cream">
                      <span className="mt-[0.5em] h-2 w-2 shrink-0 rounded-full" style={{ background: b.accent }} />
                      {b.name}
                    </p>
                    <p className="mt-2.5 text-[0.72rem] text-cream/70">750 mL · fresh juice</p>
                  </div>
                  <button
                    onClick={() =>
                      add({
                        key: `booster-${b.id}`,
                        name: b.name,
                        size: "750 mL",
                        day: b.day,
                        unitPrice: BOOSTER_PRICE,
                        meta: "booster",
                      })
                    }
                    className="btn btn-sm btn-outline-light shrink-0"
                  >
                    Add
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {shown === 0 && (
        <section className="stage-cream section">
          <div className="shell text-center">
            <h2 className="h3">Nothing matches those filters.</h2>
            <p className="body mx-auto mt-4 max-w-md">
              Try another day, or switch the diet filter back to all.
            </p>
            <button onClick={() => { setDiet("all"); setDay("all"); }} className="btn btn-outline mt-8">
              Clear filters
            </button>
          </div>
        </section>
      )}
    </>
  );
}
