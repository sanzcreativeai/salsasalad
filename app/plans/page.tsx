import type { Metadata } from "next";
import { breadcrumbLd, faqLd, jsonLd, pageMeta } from "@/lib/seo";
import { DELIVERY } from "@/lib/data";
import PageHero from "@/components/PageHero";
import Paths from "@/components/plans/Paths";
import PlanConfigurator from "@/components/plans/PlanConfigurator";
import PriceTable from "@/components/plans/PriceTable";
import CTABand from "@/components/CTABand";
import { SectionHead } from "@/components/Bits";

export const metadata: Metadata = pageMeta("plans");

const FAQ = [
  {
    q: "How do the days work?",
    a: "Plans run Monday to Saturday. A 3-day plan is used within 1 week, 6 days within 2 weeks, 12 days within 4 weeks and 24 days within 6 weeks. You tell us which days you want.",
  },
  {
    q: "Can I mix veg and non-veg?",
    a: "The plan prices are set per diet, but tell us on WhatsApp what you'd like and we'll work out the right plan and total with you.",
  },
  {
    q: "What about the high-protein bowls?",
    a: "Protein XL (Wednesday, veg) and Mega Protein (Friday, non-veg) are ₹30 extra per bowl on top of the plan price.",
  },
  {
    q: "Is delivery included?",
    a: `Yes, within ${DELIVERY.freeRadiusKm} km of our Karapakkam kitchen. Beyond that it's ₹${DELIVERY.perExtraKm} for every additional kilometre.`,
  },
  {
    q: "How do I pay?",
    a: "Meal plans are paid in advance. We'll confirm the total and share payment details when we reply to your message.",
  },
  {
    q: "Can I add booster drinks?",
    a: "Yes, booster juices can be added to any plan. They're priced separately — tick the box in the configurator and we'll confirm.",
  },
];

export default function PlansPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Meal Plans", path: "/plans/" },
        ]))}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(FAQ))} />
      <PageHero
        index="04"
        eyebrow="Meal plans"
        title={
          <>
            Build the week
            <br />
            that suits you.
          </>
        }
        lead="Pick your meals, your diet and how many days. Pay once, in advance, and we deliver door to door Monday to Saturday. Every price below is the total for the whole plan."
      />

      <Paths />

      <PlanConfigurator />

      <section className="stage-white section">
        <div className="shell">
          <SectionHead
            eyebrow="Every price, in full"
            title="The whole price list."
            blurb="Nothing hidden and nothing rounded. These are the same figures the configurator uses."
          />
          <div className="mt-14">
            <PriceTable />
          </div>
        </div>
      </section>

      <section className="stage-cream section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHead eyebrow="Good to know" title="Questions, answered." />

            <dl className="scene grid gap-px bg-green/10 sm:grid-cols-2 [&>div]:bg-cream">
              {FAQ.map((f) => (
                <div key={f.q} data-enter3d className="p-7">
                  <dt className="font-serif text-[1.08rem] leading-snug text-green">{f.q}</dt>
                  <dd className="mt-3 text-[0.86rem] leading-relaxed text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CTABand
        title="Ready to start?"
        blurb="Build your plan above and we'll fill in the WhatsApp message for you. Nothing is charged until we've confirmed the details with you."
        secondary={{ href: "/delivery/", label: "How delivery works" }}
      />
    </>
  );
}
