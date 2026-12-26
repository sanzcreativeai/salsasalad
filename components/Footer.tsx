import Link from "next/link";
import Image from "next/image";
import { BRAND, DELIVERY } from "@/lib/data";

/**
 * Their four-column footer on Forest Olive. Body text sits in Soft Sage
 * rather than white: on #314A38 that is 7.1:1, comfortably past AA, and it
 * separates supporting lines from the links without a second weight.
 */
export default function Footer() {
  const year = 2026; // static export — see lib/data kitchenToday() for why

  return (
    <footer className="bg-olive text-white">
      <div className="shell grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-mark-108.webp" alt="" aria-hidden="true"
              width={130} height={108} className="h-10 w-auto shrink-0"
            />
            <span className="t-headline-sm text-white">{BRAND.name}</span>
          </div>
          <p className="t-body max-w-xs text-sage">
            {BRAND.tagline} Made fresh in {BRAND.kitchen.split(",")[0]}, {BRAND.city} since {BRAND.founded}.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2 lg:col-span-2">
          <span className="t-label mb-1 text-sage">Explore</span>
          <Link href="/story/" className="t-label text-white hover:underline">Our Story</Link>
          <Link href="/menu/" className="t-label text-white hover:underline">Menu</Link>
          <Link href="/plans/" className="t-label text-white hover:underline">Meal Plans</Link>
          <Link href="/dietitian/" className="t-label text-white hover:underline">Dietitian</Link>
        </nav>

        <div className="flex flex-col gap-2 lg:col-span-3">
          <span className="t-label mb-1 text-sage">Delivery</span>
          <p className="t-label text-sage">{DELIVERY.days}</p>
          <p className="t-label-sm text-sage">Breakfast &amp; lunch by 9 AM • Dinner by 6 PM</p>
          <p className="t-label-sm text-sage">Free within 5 km • ₹10/km beyond</p>
        </div>

        <div className="flex flex-col gap-2 lg:col-span-3">
          <span className="t-label mb-1 text-sage">Reach Us</span>
          <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="t-label text-white hover:underline">
            WhatsApp: {BRAND.phone}
          </a>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="t-label text-white hover:underline">
            Instagram: {BRAND.instagramHandle}
          </a>
          <p className="t-label-sm text-sage">{BRAND.kitchen.replace(", India", "")}</p>
        </div>
      </div>

      <div className="border-t border-[color:var(--color-olive-hover)]">
        <div className="shell flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="t-label-sm text-sage">© {year} {BRAND.name}. OMR, {BRAND.city}.</span>
          <span className="t-label-sm text-sage">Delivery across OMR, Perungudi, Sholinganallur &amp; Navalur</span>
        </div>
      </div>
    </footer>
  );
}
