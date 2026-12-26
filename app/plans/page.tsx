import type { Metadata } from "next";
import Link from "next/link";
import {
  DURATIONS, DURATION_META, FAQS, PATHS, PATHS_INTRO, PLANS,
  perDay, planPrice, rupees,
} from "@/lib/data";
import { breadcrumbLd, faqLd, jsonLd, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { Faq, SectionHead } from "@/components/Bits";
import Configurator from "@/components/plans/Configurator";
import CTABand from "@/components/CTABand";

const meta = pageMeta("plans");
export const metadata: Metadata = {
  title: meta.title, description: meta.description,
  alternates: meta.alternates, openGraph: meta.openGraph, twitter: meta.twitter,
};

const HEADLINE = [
  { id: "breakfast", eyebrow: "1 meal a day • 12 days", title: "Breakfast only",
    blurb: "Overnight oats or chia oats, delivered before 9:00 AM. Vegetarian." },
  { id: "ld", eyebrow: "2 meals a day • 12 days", title: "Lunch + Dinner",
    blurb: "Two 750 mL bowls a day." },
  { id: "bld", eyebrow: "3 meals a day • 12 days", title: "Breakfast + Lunch + Dinner",
    blurb: "All three meals daily." },
] as const;

export default function PlansPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(FAQS.plans))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" }, { name: "Meal Plans", path: "/plans/" },
      ]))} />

      <PageHero
        eyebrow="Meal plans • Monday to Saturday"
        title="Healthy eating, made easier."
        blurb="Choose meals that fit your routine, your preferences and your day. Pay once in advance and we deliver door to door across Chennai."
        actions={<a href="#build" className="btn btn-primary">Explore meal plans</a>}
        image="/images/items/grilled-paneer-card.webp"
        imageWidth={900}
        imageHeight={1200}
        imageAlt="A freshly prepared 750 mL Salsa Salad bowl"
      />

      {/* --------------------------------------------- the three goal paths */}
      <section className="border-b border-warmgrey bg-sage">
        <div className="shell py-12 lg:py-16">
          <SectionHead eyebrow={PATHS_INTRO.eyebrow} title={PATHS_INTRO.title} blurb={PATHS_INTRO.blurb} />
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PATHS.map((p, i) => (
              <article key={p.id} data-reveal data-reveal-delay={i * 60} className="card flex flex-col gap-2 p-6">
                <span className="t-label-sm tabular-nums text-accent-dark">{p.index}</span>
                <h3 className="t-headline-sm text-olive">{p.name}</h3>
                <p className="t-body text-subtle">{p.blurb}</p>
                {p.choices && (
                  <p className="mt-2 t-label-sm text-charcoal">Choose: {p.choices.join(" · ")}</p>
                )}
              </article>
            ))}
          </div>
          <p data-reveal className="mt-6 t-body max-w-2xl text-charcoal">
            <strong className="font-semibold">{PATHS_INTRO.customise.title}.</strong>{" "}
            {PATHS_INTRO.customise.body}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ published prices */}
      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <SectionHead
            title="Published meal-plan options"
            blurb="Available in 1, 3, 6, 12 and 24-day durations. Below are the most-chosen 12-day vegetarian plans, valid for 4 weeks."
          />

          <div className="mb-10 mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HEADLINE.map((p, i) => {
              const popular = p.id === "ld";
              const total = planPrice(p.id, "veg", 12);
              return (
                <article key={p.id} data-reveal data-reveal-delay={i * 60}
                  className={`flex flex-col justify-between gap-5 rounded-md p-6 ${popular ? "border border-olive bg-sage" : "card"}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`t-label-sm uppercase ${popular ? "text-olive" : "text-subtle"}`}>{p.eyebrow}</span>
                      {popular && <span className="tag bg-terracotta text-charcoal">Popular</span>}
                    </div>
                    <h3 className={`mt-1 t-headline-sm ${popular ? "text-olive" : "text-charcoal"}`}>{p.title}</h3>
                    <p className={`t-body mt-2 ${popular ? "text-charcoal" : "text-subtle"}`}>{p.blurb}</p>
                  </div>
                  <div className="border-t border-warmgrey pt-4 tabular-nums">
                    <span className="block t-headline-sm text-olive">{rupees(total)}</span>
                    <span className={`t-label-sm ${popular ? "text-charcoal" : "text-subtle"}`}>
                      About {rupees(Math.round(perDay(p.id, "veg", 12)))} a day • Use within 4 weeks
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div data-reveal className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-warmgrey bg-cream px-6 py-4">
              <h3 className="t-title text-olive">Complete published price list (INR)</h3>
              <span className="t-label-sm text-subtle">Delivery included within 5 km</span>
            </div>
            <div className="no-scrollbar scroll-cue overflow-x-auto">
              <table className="w-full border-collapse text-left tabular-nums">
                <caption className="sr-only">Meal plan prices by plan, diet and duration, in rupees</caption>
                <thead>
                  <tr className="border-b border-warmgrey t-label-sm text-subtle">
                    <th scope="col" className="px-6 py-3 font-medium">Plan &amp; diet</th>
                    {DURATIONS.map((d) => (
                      <th key={d} scope="col" className={`whitespace-nowrap px-4 py-3 font-medium ${d === 12 ? "text-olive" : ""}`}>
                        {DURATION_META[d].label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="t-body">
                  {PLANS.flatMap((plan) =>
                    (plan.dietApplies ? (["veg", "nonveg"] as const) : (["veg"] as const)).map((diet) => (
                      <tr key={`${plan.id}-${diet}`} className="border-b border-warmgrey last:border-0">
                        <th scope="row" className="whitespace-nowrap px-6 py-3 text-left font-medium text-charcoal">
                          {plan.name}{plan.dietApplies ? ` (${diet === "veg" ? "Veg" : "Non-Veg"})` : ""}
                        </th>
                        {DURATIONS.map((d) => (
                          <td key={d} className={`px-4 py-3 ${d === 12 ? "font-medium text-olive" : "text-charcoal"}`}>
                            {rupees(planPrice(plan.id, diet, d))}
                          </td>
                        ))}
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- configurator */}
      <section id="build" className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <SectionHead
            title="Build your meal plan"
            blurb="Follow the steps below to configure your plan and send the summary straight to us on WhatsApp."
            className="mb-10"
          />
          <Configurator />
        </div>
      </section>

      {/* ------------------------------------------------------ why plans */}
      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <h2 data-reveal className="t-headline mb-10 text-charcoal">Why choose meal plans?</h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              ["Less daily planning", "Decide once for the week or month instead of working out lunch and dinner every morning."],
              ["Consistent meal choices", "A rotating Monday-to-Saturday menu with clear calories and protein on every 750 mL bowl."],
              ["Convenient ordering", "Door-to-door delivery included within 5 km of our OMR kitchen, with flexible day scheduling."],
            ].map(([t, b], i) => (
              <div key={t} data-reveal data-reveal-delay={i * 60} className="border-t border-olive pt-4">
                <h3 className="t-title text-olive">{t}</h3>
                <p className="t-body mt-2 text-subtle">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <h2 data-reveal className="t-headline mb-8 text-charcoal">Questions, answered</h2>
          <div className="max-w-3xl"><Faq items={FAQS.plans} /></div>
          <p className="mt-6 t-label-sm text-subtle">
            Still deciding? <Link href="/menu/" className="text-olive underline underline-offset-4">See this week&rsquo;s menu</Link>.
          </p>
        </div>
      </section>

      <CTABand />
    </>
  );
}
