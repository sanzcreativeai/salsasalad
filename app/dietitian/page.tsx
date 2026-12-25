import type { Metadata } from "next";
import Link from "next/link";
import { BREAKFAST, CATEGORIES, DIETITIAN, NONVEG_BOWLS, VEG_BOWLS, WRAPS } from "@/lib/data";
import { breadcrumbLd, jsonLd, pageMeta, personLd } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { DishPhoto, SectionHead } from "@/components/Bits";
import CTABand from "@/components/CTABand";

const meta = pageMeta("dietitian");
export const metadata: Metadata = {
  title: meta.title, description: meta.description,
  alternates: meta.alternates, openGraph: meta.openGraph, twitter: meta.twitter,
};

const PRINCIPLES = [
  { n: "01", k: "Balanced eating", t: "Everyday balance",
    b: "Weekly menus are put together with our dietitian so meals support steady, everyday eating rather than passing fads." },
  { n: "02", k: "Transparency", t: "Ingredient transparency",
    b: "We list what goes into every bowl, wrap and breakfast jar so you always know what is on your plate." },
  { n: "03", k: "Portions", t: "Portion awareness",
    b: "Consistent serving sizes — such as our 750 mL meal bowls — make it easier to understand how much you are eating." },
  { n: "04", k: "Macros & protein", t: "Protein and nutritional information",
    b: "Calories and protein are published on every bowl, breakfast and wrap, with carbohydrates and fat shown on wraps as well." },
  { n: "05", k: "Choice", t: "Personal dietary preferences",
    b: "Vegetarian and non-vegetarian meals are clearly marked so you can choose what fits your routine and your own nutrition guidance." },
];

/**
 * The four dishes the designer's page shows. Their mockup printed invented
 * figures for all four — Grilled Paneer at 320 kcal against the catalogue's
 * 548, for one. These read from lib/data, so verify_data.py checks them on
 * every build. On a page about a clinical dietitian, nothing else will do.
 */
const SHOWCASE = [
  { item: VEG_BOWLS.find((i) => i.id === "grilled-paneer")!, kicker: "Salad bowl • 750 mL", cat: "veg-bowls" },
  { item: NONVEG_BOWLS.find((i) => i.id === "chicken-tikka")!, kicker: "Salad bowl • 750 mL", cat: "non-veg-bowls" },
  { item: BREAKFAST.find((i) => i.id === "tiramisu-chia")!, kicker: "Breakfast • 750 mL", cat: "breakfast" },
  { item: WRAPS.find((i) => i.id === "paneer-tikka")!, kicker: "Whole-wheat wrap", cat: "wraps" },
];

export default function DietitianPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personLd())} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" }, { name: "Dietitian", path: "/dietitian/" },
      ]))} />

      <PageHero
        eyebrow="Menus curated with our dietitian"
        title="Good food starts with good understanding."
        blurb="Thoughtful food choices and transparent nutrition information can make everyday eating easier."
        actions={<>
          <a href="#profile" className="btn btn-primary">Meet our dietitian</a>
          <a href="#numbers" className="btn btn-outline">How we label nutrition</a>
        </>}
        image="/images/items/caesar-veg-card.webp"
        imageAlt="A Salsa Salad vegetarian Caesar bowl"
      />

      {/* ------------------------------------------------------- profile */}
      <section id="profile" className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 gap-10 py-12 lg:grid-cols-[0.7fr_1fr] lg:py-16">
          <div data-reveal className="card flex min-h-[320px] flex-col items-center justify-center gap-2 p-8 text-center">
            <span className="eyebrow">Content placeholder</span>
            <h3 className="t-headline-sm text-charcoal">Dietitian portrait</h3>
            <p className="t-body text-subtle">Professional photograph of {DIETITIAN.name} to be supplied.</p>
          </div>

          <div data-reveal data-reveal-delay="60" className="flex flex-col gap-5">
            <div>
              <span className="eyebrow">Our dietitian</span>
              <h2 className="mt-1 t-headline text-olive">{DIETITIAN.name}</h2>
              <p className="t-body mt-2 text-charcoal">
                Salsa Salad works together with {DIETITIAN.name}, {DIETITIAN.title} and {DIETITIAN.practiceRole} of{" "}
                {DIETITIAN.practice}, to review our weekly menus so our meals support everyday healthy eating.
              </p>
            </div>

            <dl className="card grid grid-cols-1 gap-x-8 gap-y-5 p-6 sm:grid-cols-2">
              <div><dt className="eyebrow">Role at Salsa Salad</dt><dd className="mt-1 t-title text-charcoal">Menu review &amp; clinical dietetics</dd></div>
              <div><dt className="eyebrow">Practice</dt><dd className="mt-1 t-title text-charcoal">{DIETITIAN.practiceRole}, {DIETITIAN.practice}</dd></div>
              <div><dt className="eyebrow">Areas of focus</dt><dd className="mt-1 t-title text-charcoal">{DIETITIAN.focus.join(", ")}</dd></div>
              <div><dt className="eyebrow">Profile</dt>
                <dd className="mt-1 t-title">
                  <a href={DIETITIAN.instagram} target="_blank" rel="noopener noreferrer" className="text-olive underline underline-offset-4">
                    {DIETITIAN.handle}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="card flex flex-col gap-4 p-6">
              <div>
                <span className="eyebrow">Verified qualifications (placeholder)</span>
                <p className="mt-1 t-body text-subtle">Formal qualifications and registrations to be supplied.</p>
              </div>
              <div className="border-t border-warmgrey pt-4">
                <span className="eyebrow">Relevant experience &amp; background (placeholder)</span>
                <p className="mt-1 t-body text-subtle">
                  Short bio and clinical experience to be supplied — in their own words, and how they collaborate
                  with Salsa Salad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- philosophy */}
      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <SectionHead
            eyebrow="Nutrition philosophy"
            title="Reviewed, not guessed."
            blurb="Five simple principles guide how we plan our recipes and share nutritional information on every item."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <article key={p.n} data-reveal data-reveal-delay={i * 50} className="card flex flex-col gap-2 p-6">
                <span className="t-label-sm uppercase tracking-wider text-accent-dark">{p.n} • {p.k}</span>
                <h3 className="t-headline-sm text-charcoal">{p.t}</h3>
                <p className="t-body text-subtle">{p.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------- honest numbers --- */}
      <section id="numbers" className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <SectionHead
            eyebrow="Nutrition on the menu"
            title="Honest numbers on every item"
            blurb="Nutritional values shown on our menu are calculated from the relevant recipes and serving sizes. Here is how they appear across bowls, breakfast and wraps."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE.map(({ item, kicker }, i) => {
              const m = item.macros ?? item.sizes?.[0].macros ?? null;
              return (
                <article key={item.id} data-reveal data-reveal-delay={i * 50} className="card overflow-hidden">
                  <DishPhoto src={item.image} alt={`${item.name} from Salsa Salad`} />
                  <div className="p-5">
                    <span className="t-label-sm uppercase tracking-wider text-subtle">{kicker}</span>
                    <h3 className="mt-1 t-title text-charcoal">{item.name}</h3>
                    {m && (
                      <p className="mt-1 t-label-sm tabular-nums text-subtle">
                        {m.kcal} kcal • {m.protein} g protein
                        {m.carbs !== undefined && ` • ${m.carbs} g carbs`}
                        {m.fat !== undefined && ` • ${m.fat} g fat`}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div data-reveal className="card mt-10 p-6">
            <span className="eyebrow">Important note</span>
            <p className="mt-1 t-body text-subtle">
              Our menus and nutritional values are designed to support everyday healthy eating. General meal
              information is not medical advice, a prescribed nutrition plan, or a substitute for individualised
              medical or dietetic advice. For anything specific to your health, please speak with your own doctor
              or dietitian.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        title="Find food that fits your everyday routine."
        body="Browse our bowls, wraps, breakfast jars and meal plans with full nutrition details."
      />
    </>
  );
}
