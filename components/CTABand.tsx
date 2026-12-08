import Link from "next/link";
import Seal from "@/components/Seal";
import Ornament from "@/components/Ornament";
import LightField from "@/components/LightField";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/lib/data";

export default function CTABand({
  title = "Hungry already?",
  blurb = "Send us a message on WhatsApp with what you'd like and your delivery day. We'll confirm the time and total, then cook it fresh.",
  secondary = { href: "/menu/", label: "Browse the menu" },
}: {
  title?: string;
  blurb?: string;
  secondary?: { href: string; label: string } | null;
}) {
  return (
    <section className="stage-green grain relative overflow-hidden">
      {/* Procedural light behind the band. Sits under the grain and over the
          flat green, so the panel breathes instead of reading as a slab. */}
      <LightField className="opacity-[0.22] mix-blend-screen" />
      <div className="shell relative z-10 section-sm">
        <div
          data-stagger
          className="keyline keyline-inset flex flex-col items-center gap-9 rounded-[3px] border-gold/30 px-6 py-14 text-center sm:px-14 sm:py-16"
        >
          {/* The laurel sits behind the seal and is sized off it, so the two stay
              in proportion at every breakpoint rather than drifting apart. */}
          <div data-anim="fade" className="relative grid place-items-center">
            <Ornament
              variant="crest"
              tone="light"
              className="pointer-events-none absolute w-[20rem] max-w-none opacity-80"
            />
            <div className="relative"><Seal size={176} light /></div>
          </div>

          <div>
            <h2 data-anim="fade-up" className="h2">{title}</h2>
            <p data-anim="fade-up" className="lead mx-auto mt-5 max-w-lg">{blurb}</p>
          </div>

          <div data-anim="fade-up" className="flex flex-wrap items-center justify-center gap-3.5">
            <a data-magnetic href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <MessageCircle size={16} />
              Order on WhatsApp
            </a>
            {secondary && (
              <Link href={secondary.href} className="btn btn-outline-light">
                {secondary.label}
              </Link>
            )}
          </div>

          <a
            data-anim="fade"
            href={BRAND.phoneHref}
            className="flex items-center gap-2 text-[0.8rem] text-cream/70 transition hover:text-gold-light"
          >
            <Phone size={13} />
            {BRAND.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
