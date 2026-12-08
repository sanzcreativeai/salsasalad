import Link from "next/link";
import Image from "next/image";
import { AtSign, MessageCircle, MapPin, Clock } from "lucide-react";
import { BRAND, DELIVERY } from "@/lib/data";
import { AREAS } from "@/lib/seo";
import { Divider } from "@/components/Ornament";

const COLS = [
  {
    title: "Explore",
    links: [
      { href: "/menu/", label: "Menu" },
      { href: "/plans/", label: "Meal Plans" },
      { href: "/story/", label: "Our Story" },
      { href: "/dietitian/", label: "Our Dietitian" },
    ],
  },
  {
    title: "Ordering",
    links: [
      { href: "/delivery/", label: "Delivery & How to Order" },
      { href: "/contact/", label: "Contact" },
      { href: "/menu/#wraps", label: "Wraps" },
      { href: "/menu/#booster-drinks", label: "Booster Drinks" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="stage-deep grain relative overflow-hidden">
      <div className="shell relative z-10 pb-10 pt-20 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr_1fr_1.1fr]">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3.5">
              <span className="relative block h-14 w-14 overflow-hidden rounded-[11px]">
                <Image src="/images/logo-320.webp" alt="Salsa Salad" fill sizes="56px" className="object-cover" />
              </span>
              <span>
                <span className="block font-serif text-lg tracking-[0.06em] text-cream">SALSA SALAD</span>
                <span className="mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.3em] text-gold-light">
                  Fresh · Bold · Healing
                </span>
              </span>
            </div>
            <p className="mt-7 max-w-xs font-serif text-[1.3rem] leading-snug text-cream/90">
              {BRAND.philosophy}
            </p>
            <p className="mt-5 text-[0.82rem] leading-relaxed text-cream/70">
              Made fresh in {BRAND.city} since {BRAND.founded}. Every item comes with its calories and protein,
              so you always know what is on your plate.
            </p>
          </div>

          {/* Link columns */}
          {COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="eyebrow eyebrow-light">{col.title}</p>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-[0.88rem] text-cream/75 transition-colors hover:text-gold-light"
                    >
                      <span className="h-px w-0 bg-gold-light transition-all duration-400 group-hover:w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Reach us */}
          <div>
            <p className="eyebrow eyebrow-light">Reach us</p>
            <ul className="mt-6 space-y-5 text-[0.88rem] text-cream/75">
              <li className="flex gap-3">
                <MessageCircle size={16} className="mt-0.5 shrink-0 text-gold-light" />
                <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold-light">
                  {BRAND.phone}
                  <span className="mt-0.5 block text-[0.72rem] text-cream/70">WhatsApp &amp; calls</span>
                </a>
              </li>
              <li className="flex gap-3">
                <AtSign size={16} className="mt-0.5 shrink-0 text-gold-light" />
                <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold-light">
                  {BRAND.instagramHandle}
                  <span className="mt-0.5 block text-[0.72rem] text-cream/70">Instagram</span>
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-light" />
                <span>{BRAND.kitchen}</span>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-gold-light" />
                <span>
                  {DELIVERY.days}
                  <span className="mt-0.5 block text-[0.72rem] text-cream/70">
                    Breakfast &amp; lunch by 9 AM · dinner by 6 PM
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Divider tone="light" className="mt-16" />

        <div className="pt-8">
          <p className="eyebrow eyebrow-light">Delivering across Chennai</p>
          <p className="mt-4 max-w-4xl text-[0.82rem] leading-relaxed text-cream/70">
            {AREAS.join(" · ")} — and further out for ₹{DELIVERY.perExtraKm} a kilometre.{" "}
            <Link href="/delivery/" className="text-gold-light underline decoration-gold-light/40 underline-offset-4 transition hover:text-cream">
              Check your area
            </Link>
          </p>
        </div>

        <div className="rule-light mt-8" />

        <div className="flex flex-col gap-4 pt-7 text-[0.74rem] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. {BRAND.kitchen}.
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Delivery free within {DELIVERY.freeRadiusKm} km · ₹{DELIVERY.perExtraKm} per extra km</span>
            <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="text-gold-light transition hover:text-cream">
              Order on WhatsApp
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
