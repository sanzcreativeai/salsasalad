"use client";

import { useState } from "react";
import Link from "next/link";
import { NONVEG_BOWLS, VEG_BOWLS, DAY_SHORT, type Diet } from "@/lib/data";
import { SectionHead } from "@/components/Bits";

/* Single-series magnitude comparison: protein per bowl, across the week.
   One hue, zero baseline, day order preserved, every value directly labelled. */
const DOMAIN = 70; // grams — headroom above the 61 g maximum
const TICKS = [0, 20, 40, 60];

export default function Nutrition() {
  const [diet, setDiet] = useState<Diet>("nonveg");
  const bowls = diet === "veg" ? VEG_BOWLS : NONVEG_BOWLS;

  const proteins = [...VEG_BOWLS, ...NONVEG_BOWLS].map((b) => b.macros!.protein);
  const kcals = [...VEG_BOWLS, ...NONVEG_BOWLS].map((b) => b.macros!.kcal);

  return (
    <section className="stage-deep grain field field-dark relative overflow-hidden">
      <div className="shell relative z-10 section">
        <div className="scene grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          {/* ------------------------------------------------------ copy */}
          <div>
            <SectionHead
              light
              eyebrow="Nutrition, not guesswork"
              title={
                <>
                  Every number,
                  <br />
                  printed.
                </>
              }
              blurb="Most of us eat without really knowing what is on our plate. Every bowl, wrap and oats bowl we make lists its calories and protein, so you never have to guess."
            />

            <dl data-stagger className="mt-14 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-2">
              {[
                { v: `${Math.min(...proteins)}–${Math.max(...proteins)} g`, l: "Protein per bowl" },
                { v: `${Math.min(...kcals)}–${Math.max(...kcals)}`, l: "Calories per bowl" },
                { v: "750 mL", l: "Every bowl & breakfast" },
                { v: "Mon – Sat", l: "Freshly made daily" },
              ].map((s) => (
                <div key={s.l} data-anim="fade-up">
                  <dd className="numeral text-[2rem] text-gold-light">{s.v}</dd>
                  <dt className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.19em] text-cream/70">
                    {s.l}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* ----------------------------------------------------- chart */}
          <figure data-enter3d className="glass-dark rounded-[4px] p-6 sm:p-9">
            <figcaption className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h3 className="font-serif text-[1.3rem] text-cream">Protein across the week</h3>
                <p className="mt-1.5 text-[0.78rem] text-cream/70">
                  Grams of protein per 750 mL bowl, Monday to Saturday
                </p>
              </div>

              <div role="tablist" aria-label="Diet" className="flex rounded-full border border-cream/18 p-0.5">
                {(["nonveg", "veg"] as Diet[]).map((d) => (
                  <button
                    key={d}
                    role="tab"
                    aria-selected={diet === d}
                    onClick={() => setDiet(d)}
                    className={`rounded-full px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                      diet === d ? "bg-gold text-green-deep" : "text-cream/75 hover:text-cream"
                    }`}
                  >
                    {d === "veg" ? "Veg" : "Non-veg"}
                  </button>
                ))}
              </div>
            </figcaption>

            <div className="space-y-1">
              {bowls.map((b) => {
                const pct = (b.macros!.protein / DOMAIN) * 100;
                return (
                  <div
                    key={b.id}
                    className="group grid grid-cols-[2.2rem_1fr] items-center gap-3 rounded-[2px] py-2.5 pr-1 transition-colors duration-300 hover:bg-cream/[0.045] sm:grid-cols-[3.2rem_1fr]"
                  >
                    <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-cream/70">
                      {DAY_SHORT[b.day as string]}
                    </span>

                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="truncate text-[0.86rem] text-cream/85">{b.name}</span>
                        <span className="numeral shrink-0 text-[1.05rem] text-cream">
                          {b.macros!.protein}
                          <span className="text-[0.7em]">g</span>
                        </span>
                      </div>

                      {/* zero-baseline bar, single hue, rounded data end */}
                      <div className="relative mt-2 h-[7px] w-full">
                        <div className="absolute inset-0 rounded-[3px] bg-cream/[0.07]" />
                        <div
                          className="absolute inset-y-0 left-0 rounded-r-[4px] bg-gold-light transition-[width] duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:bg-gold"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <p className="mt-1.5 text-[0.7rem] text-cream/70">{b.macros!.kcal} kcal</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* recessive scale */}
            <div className="mt-5 grid grid-cols-[2.2rem_1fr] gap-3 sm:grid-cols-[3.2rem_1fr]">
              <span />
              <div className="relative h-5 border-t border-cream/12">
                {TICKS.map((t) => (
                  <span
                    key={t}
                    className="absolute top-1.5 -translate-x-1/2 text-[0.62rem] tabular-nums text-cream/70"
                    style={{ left: `${(t / DOMAIN) * 100}%` }}
                  >
                    {t === 0 ? "0 g" : t}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-8 border-t border-cream/10 pt-5 text-[0.74rem] leading-relaxed text-cream/70">
              Values are estimates and vary slightly with the oil, marinade, toppings and sauce used.
              Carbohydrate and fat figures are listed for every wrap on the{" "}
              <Link href="/menu/#wraps" className="text-gold-light underline decoration-gold-light/40 underline-offset-4 transition hover:text-cream">
                menu
              </Link>
              .
            </p>
          </figure>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/menu/" className="btn btn-gold">
            See every item
          </Link>
        </div>
      </div>
    </section>
  );
}
