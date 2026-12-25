import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND, DELIVERY, DELIVERY_AREAS, FAQS } from "@/lib/data";
import { breadcrumbLd, faqLd, jsonLd, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { Faq, SectionHead } from "@/components/Bits";
import ContactForm from "@/components/ContactForm";

const meta = pageMeta("contact");
export const metadata: Metadata = {
  title: meta.title, description: meta.description,
  alternates: meta.alternates, openGraph: meta.openGraph, twitter: meta.twitter,
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd(FAQS.contact))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" }, { name: "Contact", path: "/contact/" },
      ]))} />

      <PageHero
        eyebrow={`Contact • Karapakkam, ${BRAND.city}`}
        title="We'd love to hear from you."
        blurb="Questions about our menu, meal plans or delivery? We're just a message away. No call centre — you'll be speaking directly with the team who prepares your food."
      />

      {/* ------------------------------------------------ contact options */}
      <section className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 gap-6 py-12 lg:grid-cols-3 lg:py-16">
          <article data-reveal className="flex flex-col justify-between gap-5 rounded-md border border-olive bg-sage p-6">
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Primary support &amp; ordering</span>
              <h2 className="t-headline-sm text-olive">WhatsApp</h2>
              <p className="t-body text-charcoal">
                The fastest way to place an order, start a meal plan, or check delivery to your area.
              </p>
            </div>
            <div className="flex flex-col gap-3 border-t border-warmgrey pt-4">
              <span className="t-title tabular-nums text-olive">{BRAND.phone}</span>
              <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle size={18} aria-hidden="true" />Message on WhatsApp
              </a>
            </div>
          </article>

          <article data-reveal data-reveal-delay="60" className="card flex flex-col justify-between gap-5 p-6">
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Direct line</span>
              <h2 className="t-headline-sm text-charcoal">Phone</h2>
              <p className="t-body text-subtle">Same number if you would rather call and speak with our team.</p>
            </div>
            <div className="flex flex-col gap-3 border-t border-warmgrey pt-4">
              <span className="t-title tabular-nums text-charcoal">{BRAND.phone}</span>
              <a href={BRAND.phoneHref} className="btn btn-outline">
                <Phone size={18} aria-hidden="true" />Call {BRAND.phone}
              </a>
            </div>
          </article>

          <article data-reveal data-reveal-delay="120" className="card flex flex-col justify-between gap-5 p-6">
            <div className="flex flex-col gap-2">
              <span className="eyebrow">Social</span>
              <h2 className="t-headline-sm text-charcoal">Instagram</h2>
              <p className="t-body text-subtle">This week&rsquo;s plates, seasonal bowls and kitchen updates.</p>
            </div>
            <div className="flex flex-col gap-3 border-t border-warmgrey pt-4">
              <span className="t-title text-charcoal">{BRAND.instagramHandle}</span>
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Follow {BRAND.instagramHandle}
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* -------------------------------------------- business info + form */}
      <section className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 items-start gap-10 py-12 lg:grid-cols-[0.75fr_1fr] lg:py-16">
          <div className="flex flex-col gap-6">
            <div data-reveal>
              <span className="eyebrow">Kitchen &amp; hours</span>
              <h2 className="mt-1 t-headline text-charcoal">{BRAND.name}</h2>
              <p className="mt-2 t-body text-charcoal">{BRAND.kitchen}</p>
            </div>

            <div data-reveal data-reveal-delay="60" className="card flex flex-col gap-4 p-6">
              <div className="flex flex-col gap-1">
                <span className="eyebrow">Operating days &amp; delivery windows</span>
                <p className="t-title text-olive">{DELIVERY.days}</p>
                {DELIVERY.slots.map((s) => (
                  <p key={s.meal} className="t-body text-charcoal">{s.meal} — {s.time}</p>
                ))}
              </div>
              <div className="flex flex-col gap-1 border-t border-warmgrey pt-4">
                <span className="eyebrow">Delivery coverage</span>
                <p className="t-body text-charcoal">
                  Free within {DELIVERY.freeRadiusKm} km ({DELIVERY_AREAS.free.join(", ")}).
                </p>
                <p className="mt-1 t-body text-subtle">
                  ₹{DELIVERY.perExtraKm} per additional km beyond {DELIVERY.freeRadiusKm} km, including{" "}
                  {DELIVERY_AREAS.beyond.join(", ")}.
                </p>
              </div>
              <div className="border-t border-warmgrey pt-4">
                <span className="eyebrow">Map location</span>
                <p className="mt-1 t-body text-subtle">
                  A Google Maps pin will be added once the exact business coordinates are confirmed.
                </p>
              </div>
            </div>
          </div>

          <div data-reveal data-reveal-delay="80" className="card p-6 lg:p-8">
            <div className="mb-6">
              <span className="eyebrow">Send a message</span>
              <h2 className="mt-1 t-headline-sm text-olive">Write to us</h2>
              <p className="mt-1 t-body text-subtle">
                Fill in your details and we&rsquo;ll prepare your message for sending.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section>
        <div className="shell py-12 lg:py-16">
          <SectionHead eyebrow="Quick answers" title="Frequently asked questions" className="mb-8" />
          <div className="max-w-3xl"><Faq items={FAQS.contact} /></div>
        </div>
      </section>
    </>
  );
}
