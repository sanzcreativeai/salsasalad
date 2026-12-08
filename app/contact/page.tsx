import type { Metadata } from "next";
import { breadcrumbLd, jsonLd, pageMeta } from "@/lib/seo";
import { AtSign, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, DELIVERY, TBC } from "@/lib/data";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Pending } from "@/components/Bits";

export const metadata: Metadata = pageMeta("contact");

export default function ContactPage() {
  const cards = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: BRAND.phone,
      sub: "The fastest way to reach us",
      href: BRAND.whatsapp,
      external: true,
    },
    {
      icon: Phone,
      label: "Call",
      value: BRAND.phone,
      sub: "Same number, if you'd rather talk",
      href: BRAND.phoneHref,
    },
    {
      icon: AtSign,
      label: "Instagram",
      value: BRAND.instagramHandle,
      sub: "This week's plates and specials",
      href: BRAND.instagram,
      external: true,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ]))}
      />
      <PageHero
        index="07"
        eyebrow="Contact"
        title={
          <>
            Talk to us.
            <br />
            We answer ourselves.
          </>
        }
        lead="No call centre and no ticket number. Message us on WhatsApp and you'll be talking to the people who make your food."
      />

      <section className="stage-warm section-sm">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* --------------------------------------------------- details */}
            <div>
              <ul className="scene grid gap-px bg-green/10 sm:grid-cols-2 lg:grid-cols-1 [&>*]:bg-cream-warm">
                {cards.map((c) => (
                  <li key={c.label} data-enter3d>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-5 p-7 transition-colors duration-400 hover:bg-white"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-green/15 text-green transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-green-deep">
                        <c.icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="eyebrow">{c.label}</span>
                        <span className="mt-1.5 block font-serif text-[1.25rem] leading-tight text-green">
                          {c.value}
                        </span>
                        <span className="mt-1 block text-[0.78rem] text-muted">{c.sub}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-px bg-green/10 sm:grid-cols-2 [&>*]:bg-cream-warm">
                <div className="p-7">
                  <MapPin size={17} className="text-gold-deep" />
                  <p className="eyebrow mt-4">Kitchen</p>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-green">{BRAND.kitchen}</p>
                  <div className="mt-4">
                    <Pending>{TBC.mapPin}</Pending>
                  </div>
                </div>

                <div className="p-7">
                  <Clock size={17} className="text-gold-deep" />
                  <p className="eyebrow mt-4">Delivery days</p>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-green">{DELIVERY.days}</p>
                  <ul className="mt-3.5 space-y-1.5 text-[0.8rem] text-muted">
                    {DELIVERY.slots.map((s) => (
                      <li key={s.meal}>
                        {s.meal} — {s.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-10 max-w-md text-[0.82rem] leading-relaxed text-muted">
                Delivery is free within {DELIVERY.freeRadiusKm} km of the kitchen and ₹
                {DELIVERY.perExtraKm} for every additional kilometre beyond that. Send us your address and
                we&rsquo;ll confirm the exact charge before you pay.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- outro */}
      <section className="stage-deep grain relative overflow-hidden">
        <div className="shell relative z-10 section-sm text-center">
          <p data-anim="fade" className="eyebrow eyebrow-light">Salsa Salad</p>
          <p data-anim="fade-up" className="h2 mx-auto mt-6 max-w-2xl">
            {BRAND.philosophy}
          </p>
          <p data-anim="fade-up" className="lead mx-auto mt-6 max-w-md">
            We customise it for you and deliver it to your doorstep.
          </p>
          <a
            data-anim="fade-up"
            href={BRAND.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold mt-10"
          >
            <MessageCircle size={16} />
            Order on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
