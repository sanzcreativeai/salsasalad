import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DURATION_META, PLANS, perDay, planPrice, rupees } from "@/lib/data";
import { SectionHead } from "@/components/Bits";
import FloatingDishes from "@/components/FloatingDishes";

const FEATURED = [
  { id: "breakfast" as const, diet: "veg" as const, label: "Breakfast only", note: "Oats or chia oats, before 9 AM" },
  { id: "ld" as const, diet: "veg" as const, label: "Lunch + Dinner", note: "Two bowls a day, vegetarian" },
  { id: "bld" as const, diet: "veg" as const, label: "All three meals", note: "Breakfast, lunch and dinner, vegetarian" },
];

export default function PlansTeaser() {
  return (
    <section className="stage-cream field section relative overflow-hidden">
      <FloatingDishes set="plans" />
      <div className="shell relative z-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            eyebrow="Meal plans"
            title={
              <>
                Decide once.
                <br />
                Eat well all month.
              </>
            }
            blurb="Pick your meals and your days, pay in advance, and we take it from there. Every plan includes door-to-door delivery."
          />
          <Link href="/plans/" className="group inline-flex shrink-0 items-center gap-2 text-[0.74rem] uppercase tracking-[0.18em] text-gold-deep">
            Build your plan
            <ArrowUpRight size={14} className="transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="scene mt-14 grid gap-4 md:grid-cols-3 md:gap-5">
          {FEATURED.map((f, i) => {
            const plan = PLANS.find((p) => p.id === f.id)!;
            const price = planPrice(f.id, f.diet, 12);
            const day = perDay(f.id, f.diet, 12);
            const popular = i === 1;

            return (
              <Link
                key={f.id}
                href="/plans/"
                data-enter3d
                data-tilt
                className={`tilt card card-hover group relative flex flex-col rounded-[3px] p-7 sm:p-8 ${
                  popular ? "border-gold/50 bg-cream-warm" : ""
                }`}
              >
                {popular && (
                  <span className="chip absolute -top-3 left-7">{DURATION_META[12].badge}</span>
                )}

                <p className="eyebrow">{DURATION_META[12].label} plan</p>
                <h3 className="h3 mt-4">{f.label}</h3>
                <p className="body mt-2.5 text-[0.86rem]">{f.note}</p>

                <div className="mt-auto pt-9">
                  <div className="flex items-baseline gap-2.5">
                    <span className="numeral text-[2.6rem] text-green">{rupees(price)}</span>
                  </div>
                  <p className="mt-2 text-[0.78rem] text-muted">
                    about {rupees(Math.round(day))} a day · {DURATION_META[12].validity.toLowerCase()}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-green/10 pt-5">
                  <span className="text-[0.7rem] uppercase tracking-[0.17em] text-muted">
                    {plan.meals.join(" · ")}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-green/15 text-green transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-green-deep">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <p data-anim="fade-up" className="mt-8 max-w-3xl text-[0.8rem] leading-relaxed text-muted">
          Non-vegetarian plans and 1, 3, 6 and 24-day durations are all on the plans page. Protein XL and
          Mega Protein bowls are ₹30 extra per bowl. Booster drinks can be added to any plan.
        </p>
      </div>
    </section>
  );
}
