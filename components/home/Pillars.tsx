import { PILLARS } from "@/lib/data";

/**
 * The client's three pillars. Their designer's deck has no section for these,
 * so this is built from their own parts: the Soft Sage band they use for
 * secondary surfaces, the numbered-index treatment from the Delivery page's
 * "three simple steps", and the top-rule column from "Why Salsa Salad?".
 * It reads as part of their system rather than an addition to it.
 */
export default function Pillars() {
  return (
    <section className="border-b border-warmgrey bg-sage">
      <div className="shell py-12 lg:py-16">
        <div data-reveal className="max-w-2xl">
          <span className="eyebrow">What we build every plate around</span>
          <h2 className="t-headline mt-1 text-olive">Eat for how you want to feel.</h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div
              key={p.id}
              data-reveal
              data-reveal-delay={i * 70}
              className="flex flex-col gap-2 border-t border-olive pt-4"
            >
              <span className="t-label-sm tabular-nums text-accent-dark">{p.index}</span>
              <h3 className="t-headline-sm text-olive">{p.name}</h3>
              <p className="t-body text-charcoal">{p.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
