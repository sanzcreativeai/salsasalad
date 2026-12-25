import Link from "next/link";
import { perDay, planPrice, rupees } from "@/lib/data";

/** The three 12-day plans their homepage shows, priced from PLANS. */
const SHOWN = [
  { id: "breakfast", eyebrow: "1 meal a day • 12 days", title: "Breakfast only",
    blurb: "Oats or chia oats, delivered before 9 AM. Vegetarian.", popular: false },
  { id: "ld", eyebrow: "2 meals a day • 12 days", title: "Lunch + Dinner",
    blurb: "Two 750 mL bowls a day, vegetarian.", popular: true },
  { id: "bld", eyebrow: "3 meals a day • 12 days", title: "All three meals",
    blurb: "Breakfast, lunch and dinner, vegetarian.", popular: false },
] as const;

export default function PlansTeaser() {
  return (
    <section className="border-b border-warmgrey">
      <div className="shell py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div data-reveal>
            <h2 className="t-headline text-charcoal">Make healthy eating part of your routine.</h2>
            <p className="t-body mt-2 max-w-2xl text-subtle">
              12-day plans valid for 4 weeks, with door-to-door delivery included. Non-veg and custom durations available.
            </p>
          </div>
          <Link href="/plans/" className="btn btn-primary">Explore meal plans</Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SHOWN.map((p, i) => {
            const total = planPrice(p.id, "veg", 12);
            return (
              <article
                key={p.id}
                data-reveal
                data-reveal-delay={i * 60}
                className={`flex flex-col justify-between gap-5 rounded-md p-6 ${
                  p.popular ? "border border-olive bg-sage" : "card"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`t-label-sm uppercase ${p.popular ? "text-olive" : "text-subtle"}`}>
                      {p.eyebrow}
                    </span>
                    {p.popular && <span className="tag bg-terracotta text-charcoal">Popular</span>}
                  </div>
                  <h3 className={`mt-1 t-headline-sm ${p.popular ? "text-olive" : "text-charcoal"}`}>{p.title}</h3>
                  <p className={`t-body mt-2 ${p.popular ? "text-charcoal" : "text-subtle"}`}>{p.blurb}</p>
                </div>
                <div className="border-t border-warmgrey pt-4 tabular-nums">
                  <span className="block t-headline-sm text-olive">{rupees(total)}</span>
                  <span className={`t-label-sm ${p.popular ? "text-charcoal" : "text-subtle"}`}>
                    About {rupees(Math.round(perDay(p.id, "veg", 12)))} a day • Use within 4 weeks
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
