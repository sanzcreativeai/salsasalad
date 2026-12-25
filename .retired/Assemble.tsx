import Image from "next/image";

/**
 * The week, assembling.
 *
 * Seven of Jemima's real bowls fly in from the edges and compose into a
 * flat-lay as you scroll. Every medallion is a photograph of a dish she
 * actually sells — nothing here is illustrated or generated.
 *
 * Built on CSS `position: sticky` rather than GSAP's `pin`. Pin wraps the
 * section in a spacer div, and on a route change React then tries to remove a
 * node that now lives inside that spacer and throws `removeChild` — the same
 * trap the horizontal gallery hit. Sticky has no such side effect.
 *
 * The scroll distance is the section's own height: 220vh of scrolling drives
 * one screen of motion, which is slow enough to read as assembly rather than
 * as a jump cut.
 */
/* One centre piece and five on the ring, spaced at 72°.
   grilled-paneer is deliberately absent: it is a hand-held shot — arm,
   watch and pavement — while every other medallion is a clean overhead
   crop, so in a flat-lay it reads as the one that does not belong. It
   still earns its place in the hero, where the hand gives the bowl scale. */
const PIECES = [
  { id: "multi-sprouts", angle: -90, r: 0, scale: 1.16, z: 6 },
  { id: "chicken-tikka", angle: -90, r: 1, scale: 0.82, z: 5 },
  { id: "caesar-veg", angle: -18, r: 1, scale: 0.84, z: 4 },
  { id: "grilled-chicken", angle: 54, r: 1, scale: 0.81, z: 3 },
  { id: "muesli", angle: 126, r: 1, scale: 0.79, z: 2 },
  { id: "tiramisu-chia", angle: 198, r: 1, scale: 0.83, z: 1 },
];

export default function Assemble() {
  return (
    <section data-assemble className="stage-deep grain relative h-[220vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* The stage the pieces fly into. */}
        <div className="scene relative h-[min(78vw,30rem)] w-[min(78vw,30rem)]">
          {PIECES.map((p) => {
            /* The composed position is written in CSS, not computed in JS, so
               the arrangement is already correct with JavaScript disabled and
               under prefers-reduced-motion. The scroll timeline then animates
               an offset FROM this spot, ending at zero. */
            const rad = (p.angle * Math.PI) / 180;
            const left = 50 + (p.r ? Math.cos(rad) * 30 : 0);
            const top = 50 + (p.r ? Math.sin(rad) * 30 : 0);
            return (
            <span
              key={p.id}
              data-assemble-item
              data-angle={p.angle}
              data-scale={p.scale}
              className="absolute block h-[42%] w-[42%]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                zIndex: p.z,
                transform: `translate(-50%, -50%) scale(${p.scale})`,
              }}
            >
              <Image
                src={`/images/float/${p.id}.webp`}
                alt=""
                fill
                sizes="(max-width: 768px) 34vw, 13rem"
                className="object-contain drop-shadow-[0_18px_34px_rgba(0,0,0,0.42)]"
              />
            </span>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[12%] px-6 text-center">
          <p
            data-assemble-label
            className="text-[0.68rem] uppercase tracking-[0.3em] text-gold"
          >
            Six days, one plate at a time
          </p>
          <h2
            data-assemble-label
            className="mt-4 font-serif text-[clamp(1.8rem,4.6vw,3.1rem)] leading-tight text-cream"
          >
            The whole week, assembled.
          </h2>
        </div>
      </div>
    </section>
  );
}
