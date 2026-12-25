import Image from "next/image";
import LightField from "@/components/LightField";

const SHOTS = [
  { src: "/images/items/grilled-paneer-card.webp",  t: "Grilled Paneer Bowl",  m: "Tuesday · 548 kcal · 26 g protein",   a: "Grilled paneer bowl with sweetcorn, olives, carrot and peppers" },
  { src: "/images/items/chicken-tikka-card.webp",   t: "Chicken Tikka Bowl",   m: "Monday · 400 kcal · 42 g protein",    a: "Chicken tikka bowl with mango, beetroot, cucumber and jalapeños" },
  { src: "/images/items/tiramisu-chia-card.webp",   t: "Tiramisu Chia Oats",   m: "Tuesday · 550 kcal · 26 g protein",   a: "Tiramisu chia oats dusted with cocoa, topped with kiwi and grapes" },
  { src: "/images/items/multi-sprouts-card.webp",   t: "Multi-Sprouts Bowl",   m: "Monday · 397 kcal · 18 g protein",    a: "Multi-sprouts bowl with baby corn, peppers, tomatoes and olives" },
  { src: "/images/items/grilled-chicken-card.webp", t: "Grilled Chicken Bowl", m: "Tuesday · 473 kcal · 49 g protein",   a: "Grilled chicken bowl with basil, peppers, carrot and olives" },
  { src: "/images/items/muesli-card.webp",          t: "Muesli Oats Bowl",     m: "Thursday · 608 kcal · 24 g protein",  a: "Muesli oats bowl with blueberries, apple, orange and seeds" },
  { src: "/images/items/caesar-veg-card.webp",      t: "Caesar Bowl (veg)",    m: "Saturday · 493 kcal · 26 g protein",  a: "Vegetarian caesar bowl with paneer, olives, courgette and tomato" },
  { src: "/images/photo-wrap.webp",            t: "Paneer Tikka Wrap",    m: "Wednesday · from ₹159",               a: "Paneer tikka wrap cut open, filled with spiced paneer and peppers" },
];

/**
 * Horizontal gallery driven by CSS `position: sticky` rather than a GSAP pin.
 * A pin wraps the section in a spacer div, which React then fails to unmount
 * on a route change; sticky keeps the DOM entirely React's. Scroll distance is
 * short on purpose, and below lg it degrades to an ordinary swipeable row.
 */
export default function Gallery() {
  return (
    <section data-gallery className="stage-deep grain relative lg:h-[250vh]">
      <LightField className="opacity-[0.16] mix-blend-screen" />
      <div className="relative z-10 pt-16 sm:pt-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-0">
        <div className="shell flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow eyebrow-light">On the table this week</p>
            <h2 className="h2 mt-4">Look at the food.</h2>
          </div>
          <p className="max-w-xs text-[0.82rem] leading-relaxed text-cream/70">
            Photographed as it goes out — no styling tricks, no stand-ins.
          </p>
        </div>

        <div data-gallery-viewport className="hide-scrollbar mt-12 overflow-x-auto pb-16 sm:mt-14 lg:overflow-x-visible lg:pb-0">
          <div
            data-gallery-track
            className="scene flex w-max gap-5 px-[clamp(1.25rem,5vw,5rem)] sm:gap-7"
          >
            {SHOTS.map((s, i) => (
              <figure
                key={s.src}
                className="group w-[78vw] shrink-0 sm:w-[46vw] lg:w-[33vw]"
              >
                <div className="keyline keyline-inset rounded-[3px] border-cream/15 p-2.5">
                  <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                    <Image
                      src={s.src}
                      alt={s.a}
                      fill
                      sizes="(max-width: 640px) 78vw, 40vw"
                      className="object-cover transition-transform duration-[1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </span>
                </div>
                <figcaption className="mt-5 flex items-baseline gap-4 px-1">
                  <span className="numeral text-[0.72rem] text-gold-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-serif text-[1.2rem] leading-tight text-cream">{s.t}</span>
                    <span className="mt-1.5 block text-[0.74rem] text-cream/70">{s.m}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
