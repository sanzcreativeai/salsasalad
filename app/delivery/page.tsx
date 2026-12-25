import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { BRAND, DELIVERY, DELIVERY_AREAS, FAQS } from "@/lib/data";
import { breadcrumbLd, faqLd, jsonLd, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { Faq, SectionHead } from "@/components/Bits";
import CTABand from "@/components/CTABand";

const meta = pageMeta("delivery");
export const metadata: Metadata = {
  title: meta.title, description: meta.description,
  alternates: meta.alternates, openGraph: meta.openGraph, twitter: meta.twitter,
};

const STEPS = [
  ["01", "Explore the menu", "Browse our fresh salad bowls, wraps, breakfast jars, healthy meals or recurring meal plans."],
  ["02", "Place your order on WhatsApp", `Message ${BRAND.phone} with your meal choices and delivery address. Our team confirms your order when they reply.`],
  ["03", "Receive your freshly prepared meal", "Your meal is prepared fresh and delivered straight to your doorstep in your chosen delivery window."],
];

export default function DeliveryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(FAQS.delivery))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" }, { name: "Delivery", path: "/delivery/" },
      ]))} />

      <PageHero
        eyebrow="Delivery • Karapakkam & OMR, Chennai"
        title="Fresh food, delivered to your doorstep."
        blurb="Your favourite Salsa Salad meals, prepared with care and delivered conveniently."
        actions={<>
          <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <MessageCircle size={18} aria-hidden="true" />Order on WhatsApp
          </a>
          <a href="#coverage" className="btn btn-outline">Check delivery areas</a>
        </>}
        image="/images/items/grilled-chicken-card.webp"
        imageAlt="A Salsa Salad bowl packed for doorstep delivery in Chennai"
      />

      <section id="coverage" className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 items-start gap-10 py-12 lg:grid-cols-[1fr_0.75fr] lg:py-16">
          <div className="flex flex-col gap-6">
            <SectionHead
              eyebrow="Chennai service area"
              title="Where we deliver"
              blurb="All orders are freshly prepared in and dispatched from our kitchen in Karapakkam, Chennai."
            />

            <div data-reveal className="card flex flex-col gap-3 p-6">
              <div className="flex items-center justify-between gap-4 border-b border-warmgrey pb-3">
                <div>
                  <h3 className="t-headline-sm text-olive">Within {DELIVERY.freeRadiusKm} km of Karapakkam</h3>
                  <p className="t-body text-subtle">Confirmed free-delivery neighbourhoods</p>
                </div>
                <span className="tag shrink-0 bg-sage text-olive">Free</span>
              </div>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 pt-1 t-body text-charcoal sm:grid-cols-2">
                {DELIVERY_AREAS.free.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>

            <div data-reveal data-reveal-delay="60" className="card flex flex-col gap-3 p-6">
              <div className="flex items-center justify-between gap-4 border-b border-warmgrey pb-3">
                <div>
                  <h3 className="t-headline-sm text-charcoal">Beyond {DELIVERY.freeRadiusKm} km</h3>
                  <p className="t-body text-subtle">Further-out neighbourhoods we serve</p>
                </div>
                <span className="tag shrink-0 border border-warmgrey bg-cream text-charcoal tabular-nums">
                  ₹{DELIVERY.perExtraKm} / extra km
                </span>
              </div>
              <p className="t-body text-charcoal">
                {DELIVERY_AREAS.beyond.join(", ")} and nearby areas. Share your location pin on WhatsApp and our
                team will confirm availability.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div data-reveal className="flex flex-col gap-4 rounded-md border border-olive bg-sage p-6">
              <span className="eyebrow">Delivery charges</span>
              <h3 className="t-headline-sm text-olive">Simple, transparent pricing</h3>
              <div className="flex flex-col gap-3 border-t border-warmgrey pt-4 tabular-nums">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="t-body text-charcoal">Up to {DELIVERY.freeRadiusKm} km radius</span>
                  <span className="t-headline-sm text-olive">Free</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="t-body text-charcoal">Every additional km</span>
                  <span className="t-headline-sm text-olive">₹{DELIVERY.perExtraKm}</span>
                </div>
              </div>
              <p className="border-t border-warmgrey pt-3 t-label-sm text-charcoal">
                Example: an address 8 km from the kitchen pays for 3 extra kilometres — ₹30.
              </p>
            </div>

            <div data-reveal data-reveal-delay="60" className="card flex flex-col gap-3 p-6">
              <span className="t-title text-charcoal">Kitchen location</span>
              <p className="t-body text-charcoal">{BRAND.kitchen}</p>
              <div className="flex flex-col gap-2 rounded border border-dashed border-warmgrey bg-cream p-5">
                <span className="eyebrow">Map coming soon</span>
                <p className="t-body text-subtle">
                  A Google Maps pin will be added once the exact business coordinates are confirmed. Meanwhile,
                  message us on WhatsApp to share your drop pin directly.
                </p>
              </div>
              <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer"
                className="t-label text-olive underline underline-offset-4">
                Share your location on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <SectionHead eyebrow="How it works" title="Ordering in three simple steps" className="mb-10" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STEPS.map(([n, t, b], i) => (
              <article key={n} data-reveal data-reveal-delay={i * 60} className="card flex flex-col gap-3 p-6">
                <span className="t-headline tabular-nums text-accent-dark">{n}</span>
                <h3 className="t-headline-sm text-charcoal">{t}</h3>
                <p className="t-body text-subtle">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 items-start gap-10 py-12 lg:grid-cols-[0.7fr_1fr] lg:py-16">
          <SectionHead
            eyebrow="Schedule & windows"
            title="Delivery timings"
            blurb="We deliver Monday to Saturday in two daily windows. The order cut-off time and payment options are still to be confirmed — please message us ahead of your preferred window."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div data-reveal className="card flex flex-col gap-2 p-6">
              <span className="eyebrow">Operating days</span>
              <h3 className="t-headline-sm text-olive">Mon – Sat</h3>
              <p className="t-body text-subtle">Kitchen closed on Sundays.</p>
            </div>
            {DELIVERY.slots.map((s, i) => (
              <div key={s.meal} data-reveal data-reveal-delay={(i + 1) * 60} className="card flex flex-col gap-2 p-6">
                <span className="eyebrow">{s.meal}</span>
                <h3 className="t-headline-sm tabular-nums text-olive">{s.time}</h3>
                <p className="t-body text-subtle">Doorstep drop-off.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" className="mb-8" />
          <div className="max-w-3xl"><Faq items={FAQS.delivery} /></div>
        </div>
      </section>

      <CTABand
        title="Ready for something fresh?"
        body="Send us your order or delivery location on WhatsApp and we will take care of the rest."
      />
    </>
  );
}
