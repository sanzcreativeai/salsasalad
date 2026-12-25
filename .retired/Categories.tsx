import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BOOSTERS, CATEGORIES } from "@/lib/data";
import { SectionHead } from "@/components/Bits";

type Tile = {
  href: string;
  title: string;
  kicker: string;
  meta: string;
  image: string;
  alt: string;
  span: string;
  /** Explicit height per row so tiles never stretch past their image. */
  h: string;
};

const TILES: Tile[] = [
  {
    href: "/menu/#veg-bowls", title: "Veg Bowls", kicker: "Lunch & dinner",
    meta: `${CATEGORIES[0].items.length} bowls · 750 mL`,
    image: "/images/items/grilled-paneer-card.webp",
    alt: "Grilled paneer bowl with sweetcorn, olives, carrot and peppers",
    span: "lg:col-span-7", h: "h-[20rem] sm:h-[24rem] lg:h-[30rem]",
  },
  {
    href: "/menu/#non-veg-bowls", title: "Non-Veg Bowls", kicker: "Lunch & dinner",
    meta: `${CATEGORIES[1].items.length} bowls · up to 61 g protein`,
    image: "/images/items/chicken-tikka-card.webp",
    alt: "Chicken tikka bowl with mango, beetroot, cucumber and jalapeños",
    span: "lg:col-span-5", h: "h-[20rem] sm:h-[24rem] lg:h-[30rem]",
  },
  {
    href: "/menu/#breakfast", title: "Breakfast", kicker: "Before 9 AM",
    meta: `${CATEGORIES[2].items.length} oats & chia bowls`,
    image: "/images/items/tiramisu-chia-card.webp",
    alt: "Tiramisu chia oats dusted with cocoa, topped with kiwi, grapes and seeds",
    span: "lg:col-span-5", h: "h-[19rem] sm:h-[22rem] lg:h-[27rem]",
  },
  {
    href: "/menu/#wraps", title: "Wraps", kicker: "Small & Large",
    meta: `${CATEGORIES[3].items.length} wraps · from ₹139`,
    image: "/images/photo-wrap.webp",
    alt: "Paneer tikka wrap cut open, filled with spiced paneer and peppers",
    span: "lg:col-span-7", h: "h-[19rem] sm:h-[22rem] lg:h-[27rem]",
  },
  {
    href: "/menu/#fruit-bowl", title: "Fruit Bowl", kicker: "Any day",
    meta: "Seasonal fruit · ₹199",
    image: "/images/photo-fruit-bowl.webp",
    alt: "Bowl of mango, strawberries, raspberries, blueberries and kiwi with mint",
    span: "lg:col-span-4", h: "h-[17rem] sm:h-[20rem] lg:h-[23rem]",
  },
  {
    href: "/menu/#booster-drinks", title: "Booster Drinks", kicker: "Optional extra",
    meta: `${BOOSTERS.length} fresh juices · 750 mL`,
    image: "/images/photo-booster.webp",
    alt: "Fresh beetroot, apple and carrot juice beside whole vegetables",
    span: "lg:col-span-8", h: "h-[17rem] sm:h-[20rem] lg:h-[23rem]",
  },
];

export default function Categories() {
  return (
    <section className="stage-cream section">
      <div className="shell">
        <SectionHead
          eyebrow="The menu"
          title={
            <>
              Six ways to eat
              <br />
              well this week.
            </>
          }
          blurb="Bowls for lunch and dinner, oats before nine, wraps you can eat with one hand, and a cold-pressed juice if you want one."
        />

        <div className="scene mt-16 grid gap-4 sm:gap-5 lg:grid-cols-12">
          {TILES.map((t, i) => (
            <Link
              key={t.href}
              href={t.href}
              data-enter3d
              data-tilt
              className={`tilt group relative block overflow-hidden rounded-[3px] bg-green ${t.span} ${t.h}`}
            >
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={t.image}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-[1100ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-deep/88 via-green-deep/22 to-transparent" />

                {/* gold keyline that draws in on hover */}
                <span className="pointer-events-none absolute inset-3 border border-gold/0 transition-colors duration-500 group-hover:border-gold/45" />

                <span className="numeral absolute left-6 top-5 text-[0.72rem] tracking-[0.1em] text-cream/70">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="tilt-inner absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                  <div>
                    <p className="eyebrow eyebrow-light">{t.kicker}</p>
                    <h3 className="mt-2.5 font-serif text-[1.7rem] leading-none text-cream sm:text-[2rem]">
                      {t.title}
                    </h3>
                    <p className="mt-2.5 text-[0.78rem] text-cream/75">{t.meta}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/25 text-cream transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-green-deep">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
