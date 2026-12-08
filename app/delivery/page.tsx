import type { Metadata } from "next";
import { breadcrumbLd, jsonLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { BRAND, DELIVERY, TBC } from "@/lib/data";
import PageHero from "@/components/PageHero";
import DeliveryCalculator from "@/components/DeliveryCalculator";
import CTABand from "@/components/CTABand";
import { Pending, SectionHead } from "@/components/Bits";
import { AREAS } from "@/lib/seo";

export const metadata: Metadata = pageMeta("delivery");

const STEPS = [
  {
    t: "Browse and choose",
    d: "Pick your items and size on the menu — wraps come in Small or Large, bowls and breakfast are 750 mL — or build a meal plan.",
    link: { href: "/menu/", label: "Open the menu" },
  },
  {
    t: "Send your order on WhatsApp",
    d: "Message us the item names, size, quantity and delivery day. If you added items on this site, we write that message for you.",
    link: { href: BRAND.whatsapp, label: BRAND.phone, external: true },
  },
  {
    t: "Share your delivery address",
    d: `We deliver Monday to Saturday, free within ${DELIVERY.freeRadiusKm} km of the kitchen and ₹${DELIVERY.perExtraKm} per extra kilometre beyond that.`,
  },
  {
    t: "We confirm, then cook",
    d: "We confirm your order, delivery time and total, then prepare it fresh. Meal plans are paid in advance.",
  },
];

export default function DeliveryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Delivery & How to Order", path: "/delivery/" },
        ]))}
      />
      <PageHero
        index="05"
        eyebrow="Delivery & ordering"
        title={
          <>
            No app. No account.
            <br />
            Just a message.
          </>
        }
        lead="We cook to order and deliver door to door across Chennai, six days a week. Here is exactly how it works and what it costs."
      />

      {/* ---------------------------------------------------- timings + calc */}
      <section className="stage-warm section-sm">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="keyline keyline-inset rounded-[3px] bg-white p-7 sm:p-9">
              <p className="eyebrow">Delivery timings</p>
              <h3 className="h3 mt-4">We deliver {DELIVERY.days}.</h3>

              <dl className="mt-9 space-y-6">
                {DELIVERY.slots.map((s) => (
                  <div key={s.meal} className="border-b border-green/10 pb-6 last:border-b-0 last:pb-0">
                    <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-muted">
                      {s.meal}
                    </dt>
                    <dd className="numeral mt-2.5 text-[1.9rem] text-green">{s.time}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-9 border-t border-green/12 pt-7">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Order cut-off &amp; payment
                </p>
                <div className="mt-3.5">
                  <Pending>{TBC.cutOff}</Pending>
                </div>
              </div>
            </div>

            <DeliveryCalculator />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- how to order */}
      <section className="stage-cream section">
        <div className="shell">
          <SectionHead
            eyebrow="How to order"
            title="Four steps, start to doorstep."
            blurb="Your order is confirmed when we reply — not before. That way nothing is cooked or charged by mistake."
          />

          <ol className="scene mt-16 grid gap-px bg-green/10 lg:grid-cols-4 [&>*]:bg-cream">
            {STEPS.map((s, i) => (
              <li key={s.t} data-enter3d className="flex flex-col p-8">
                <span aria-hidden="true" className="numeral text-[2.6rem] leading-none text-gold-deep/75">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="h3 mt-6">{s.t}</h3>
                <p className="body mt-3.5 flex-1 text-[0.88rem]">{s.d}</p>
                {s.link && (
                  <div className="mt-6">
                    {"external" in s.link && s.link.external ? (
                      <a
                        href={s.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.74rem] uppercase tracking-[0.15em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition hover:text-green"
                      >
                        {s.link.label}
                      </a>
                    ) : (
                      <Link
                        href={s.link.href}
                        className="text-[0.74rem] uppercase tracking-[0.15em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition hover:text-green"
                      >
                        {s.link.label}
                      </Link>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------ delivery areas */}
      <section className="stage-warm section-sm">
        <div className="shell">
          <SectionHead
            eyebrow="Where we deliver"
            title={
              <>
                Across OMR and
                <br />
                the neighbourhoods around it.
              </>
            }
            blurb={`Our kitchen is in Karapakkam, just off OMR. Everywhere within ${DELIVERY.freeRadiusKm} km of it gets free delivery — and we go further for ₹${DELIVERY.perExtraKm} a kilometre.`}
          />

          <ul className="scene mt-12 grid gap-px bg-green/10 sm:grid-cols-2 lg:grid-cols-4 [&>*]:bg-cream-warm">
            {AREAS.map((area, i) => (
              <li key={area} data-enter3d className="flex items-baseline gap-3 px-6 py-5">
                <span aria-hidden="true" className="numeral text-[0.68rem] text-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-serif text-[1.1rem] leading-tight text-green">{area}</span>
                  <span className="mt-1 block text-[0.72rem] text-muted">Chennai · free delivery</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-2xl text-[0.82rem] leading-relaxed text-muted">
            Further out &mdash; Medavakkam, Pallikaranai, Siruseri, Velachery and beyond &mdash; we still
            deliver, with ₹{DELIVERY.perExtraKm} added for each kilometre past the first{" "}
            {DELIVERY.freeRadiusKm}. Send us your address on WhatsApp and we&rsquo;ll confirm the exact
            charge before you pay.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------ kitchen */}
      <section className="stage-white section-sm">
        <div className="shell">
          <div className="grid gap-10 border-t border-green/12 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow">Our kitchen</p>
              <h3 className="h2 mt-4">{BRAND.kitchen}</h3>
              <p className="body mt-6 max-w-md">
                All distances are measured from here. If you&rsquo;re not sure how far you are, send us your
                address on WhatsApp and we&rsquo;ll tell you the exact delivery charge before you pay.
              </p>
            </div>

            <div className="flex min-h-[15rem] items-center justify-center rounded-[3px] border border-dashed border-gold/45 bg-cream/60 p-10 text-center">
              <div>
                <MapPin size={22} className="mx-auto text-gold-deep" />
                <p className="mt-4 font-serif text-[1.15rem] text-green">Map coming soon</p>
                <div className="mt-4">
                  <Pending>{TBC.mapPin}</Pending>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Tell us what you'd like."
        blurb="Send your items, size, quantity and delivery day. We'll reply with the time and the total."
        secondary={{ href: "/menu/", label: "Browse the menu" }}
      />
    </>
  );
}
