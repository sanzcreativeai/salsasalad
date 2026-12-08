import type { Metadata } from "next";
import { breadcrumbLd, jsonLd, menuLd, pageMeta } from "@/lib/seo";
import { BOOSTERS, BREAKFAST, CATEGORIES, NONVEG_BOWLS, PRICE_NOTE, VEG_BOWLS, WRAPS } from "@/lib/data";
import PageHero from "@/components/PageHero";
import MenuClient from "@/components/menu/MenuClient";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = pageMeta("menu");

export default function MenuPage() {
  const total =
    VEG_BOWLS.length + NONVEG_BOWLS.length + BREAKFAST.length + WRAPS.length + 1 + BOOSTERS.length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu/" },
        ]))}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(menuLd())} />
      <PageHero
        index="03"
        eyebrow="The menu"
        title={
          <>
            Know exactly
            <br />
            what you&rsquo;re eating.
          </>
        }
        lead="Bowls and breakfast are 750 mL. Wraps come in Small and Large, where Large is the same wrap with 1.5× the filling. Every item is served on the day shown, Monday to Saturday."
        aside={
          <dl className="grid grid-cols-3 gap-6 border-t border-green/12 pt-7 sm:gap-8">
            {[
              { v: total, l: "Items on the menu" },
              { v: 6, l: "Days a week" },
              { v: "750 mL", l: "Bowls & breakfast" },
            ].map((s) => (
              <div key={s.l}>
                <dd className="numeral text-[1.9rem] text-green">{s.v}</dd>
                <dt className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.17em] text-muted">
                  {s.l}
                </dt>
              </div>
            ))}
          </dl>
        }
      />

      <MenuClient />

      <section className="stage-white section-sm">
        <div className="shell">
          <div className="grid gap-8 border-t border-green/12 pt-10 md:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow">About these numbers</p>
              <p className="body mt-4 max-w-md text-[0.88rem]">
                Calories and protein are listed on every bowl, breakfast and wrap; carbohydrate and fat are
                listed on the wraps. Values are estimates and vary slightly with the oil, marinade,
                toppings and sauce used.
              </p>
            </div>
            <div>
              <p className="eyebrow">About these prices</p>
              <p className="body mt-4 max-w-md text-[0.88rem]">
                {PRICE_NOTE} Protein XL and Mega Protein bowls are ₹30 extra per bowl. For several meals a
                week, the meal plans work out cheaper per day. Delivery is free within 5 km of our
                Karapakkam kitchen and ₹10 per extra kilometre beyond that.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Found what you want?"
        blurb="Add items as you browse and we'll build the WhatsApp message for you — you can edit it before it sends."
        secondary={{ href: "/plans/", label: "Or start a plan" }}
      />
    </>
  );
}
