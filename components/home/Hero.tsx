import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BRAND, VEG_BOWLS, itemImage, kitchenToday } from "@/lib/data";
import HeroDishes from "@/components/HeroDishes";
import HeroBackdrop from "@/components/home/HeroBackdrop";

export default function Hero() {
  const today = kitchenToday();
  const todaysBowl = VEG_BOWLS.find((b) => b.day === today) ?? VEG_BOWLS[0];
  // Show the dish the caption names. Falls back to the category shot on days
  // we don't have a photograph for yet.
  const heroPhoto = itemImage(todaysBowl, "veg-bowls") ?? "/images/photo-veg-bowl.webp";

  return (
    <section data-hero data-depth-root className="stage-deep grain field field-dark relative overflow-hidden">
      <HeroBackdrop />

      {/* soft radial lift behind the type, no gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[12%] top-[8%] z-[1] h-[46rem] w-[46rem] rounded-full opacity-[0.16]"
        style={{ background: "radial-gradient(circle, #B79836 0%, transparent 62%)" }}
      />

      <HeroDishes />

      <div className="shell relative z-10 grid min-h-[92svh] items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.06fr_0.94fr] lg:gap-20 lg:pb-24 lg:pt-36">
        {/* ------------------------------------------------------- type */}
        <div>
          <p data-hero-eyebrow className="eyebrow eyebrow-light">
            {BRAND.city} · Since {BRAND.founded}
          </p>

          <h1 className="display mt-6 text-cream">
            <span className="line-mask">
              <span data-hero-line className="whitespace-nowrap">Good Food.</span>
            </span>
            <span className="line-mask">
              <span data-hero-line className="whitespace-nowrap text-gold-light">Better</span>
            </span>
            <span className="line-mask">
              <span data-hero-line className="whitespace-nowrap text-gold-light">Every Day.</span>
            </span>
          </h1>

          <p data-hero-copy className="mt-9 max-w-lg text-[1.05rem] leading-relaxed text-cream/75">
            Fresh bowls, wholesome wraps and thoughtfully prepared meals. Made to help you know
            exactly what&rsquo;s on your plate.
          </p>

          <div className="mt-10 flex flex-wrap gap-3.5">
            <Link data-hero-cta href="/menu/" className="btn btn-gold">
              Explore Our Menu
            </Link>
            <Link data-hero-cta href="/plans/" className="btn btn-outline-light">
              Discover Meal Plans
            </Link>
          </div>

          <div data-hero-foot className="mt-14 flex items-center gap-7 text-cream/70">
            <span className="flex items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.2em]">
              <ArrowDown size={13} className="animate-bounce [animation-duration:2.4s]" />
              Scroll
            </span>
            <span className="h-px flex-1 max-w-24 bg-cream/20" />
            <span className="text-[0.7rem] uppercase tracking-[0.2em]">Delivered Mon &ndash; Sat</span>
          </div>
        </div>

        {/* ------------------------------------------------------ image */}
        <div className="relative">
          <figure
            data-hero-media
            data-depth="0.35"
            data-scrollzoom
            className="depth keyline keyline-inset relative overflow-hidden rounded-[3px] border-gold/35 bg-green-mid/35 p-2.5 backdrop-blur-[1px]"
          >
            <div className="mask relative aspect-[785/417] w-full overflow-hidden rounded-[2px]">
              <Image
                data-hero-img
                src={heroPhoto}
                alt={`${todaysBowl.name} — today's bowl from Salsa Salad`}
                fill
                sizes="(max-width: 1024px) 92vw, 44vw"
                priority
                className="object-cover"
              />
            </div>

            <figcaption className="glass-dark mt-2.5 flex items-end justify-between gap-5 rounded-[2px] px-5 py-4">
              <div>
                <p className="eyebrow eyebrow-light">On the menu · {today}</p>
                <p className="mt-2 font-serif text-[1.35rem] leading-tight text-cream">{todaysBowl.name}</p>
              </div>
              <div className="flex shrink-0 gap-5 text-right">
                <span className="block">
                  <span className="numeral block text-[1.5rem] text-gold-light">{todaysBowl.macros!.kcal}</span>
                  <span className="mt-1 block text-[0.56rem] uppercase tracking-[0.2em] text-cream/70">kcal</span>
                </span>
                <span className="block">
                  <span className="numeral block text-[1.5rem] text-gold-light">
                    {todaysBowl.macros!.protein}g
                  </span>
                  <span className="mt-1 block text-[0.56rem] uppercase tracking-[0.2em] text-cream/70">protein</span>
                </span>
              </div>
            </figcaption>
          </figure>

          {/* paired footer: a second dish, and the way through to the menu */}
          <div data-hero-foot className="mt-9 flex items-center gap-5 border-t border-cream/12 pt-7">
            <span className="relative block h-16 w-16 shrink-0 overflow-hidden rounded-[3px] border border-gold/35 sm:h-[4.6rem] sm:w-[4.6rem]">
              <Image
                src="/images/photo-fruit-bowl-sm.webp"
                alt="Fresh seasonal fruit bowl"
                fill
                sizes="74px"
                className="object-cover"
              />
            </span>

            <div className="min-w-0 flex-1">
              <p className="eyebrow eyebrow-light">Also any day</p>
              <p className="mt-1.5 font-serif text-[1.05rem] leading-tight text-cream">
                Fresh Fruit Bowl <span className="text-gold-light">₹199</span>
              </p>
            </div>

            <Link
              href="/menu/"
              className="group inline-flex shrink-0 items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-gold-light"
            >
              <span className="hidden sm:inline">See the full week</span>
              <span className="sm:hidden">Menu</span>
              <ArrowUpRight size={14} className="transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
