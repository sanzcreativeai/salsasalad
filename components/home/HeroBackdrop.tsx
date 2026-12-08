import Image from "next/image";

/**
 * The hero's moving backdrop.
 *
 * There is no footage of the kitchen yet, so this builds the motion out of
 * Jansi's own photographs: a slow push-in on each, cross-dissolving through the
 * set. Every frame is a real dish she actually sells.
 *
 * WHEN REAL FOOTAGE ARRIVES: pass `video="/video/kitchen.webm"` and the stills
 * become the poster/fallback automatically — no other file needs to change.
 * Keep it muted, short and under ~3 MB, and ship an .mp4 alongside for Safari.
 *
 * The animation is pure CSS so it survives with JavaScript disabled, and
 * `prefers-reduced-motion` freezes it on the first frame rather than hiding it.
 */
const FRAMES = [
  { src: "/images/items/multi-sprouts.webp", drift: "-2.5%, -1.5%" },
  { src: "/images/items/grilled-paneer.webp", drift: "2%, -2%" },
  { src: "/images/items/chicken-tikka.webp", drift: "-1.5%, 2%" },
  { src: "/images/items/caesar-veg.webp", drift: "2.5%, 1.5%" },
  { src: "/images/items/grilled-chicken.webp", drift: "-2%, -2.5%" },
  { src: "/images/items/muesli.webp", drift: "1.5%, 2.5%" },
  { src: "/images/items/tiramisu-chia.webp", drift: "-2.5%, 1%" },
];

const CYCLE = 42; // seconds for the full set; each frame holds ~6s

export default function HeroBackdrop({ video }: { video?: string }) {
  return (
    <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden">
      {video ? (
        <video
          className="hero-backdrop-media absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={FRAMES[0].src}
        >
          <source src={video} />
        </video>
      ) : (
        FRAMES.map((f, i) => (
          <div
            key={f.src}
            className="hero-frame absolute inset-0"
            style={
              {
                "--drift": f.drift,
                /* Negative delays start each frame mid-cycle, so the set is
                   already staggered on the very first paint. */
                animationDelay: `${-(i * (CYCLE / FRAMES.length))}s`,
                animationDuration: `${CYCLE}s`,
              } as React.CSSProperties
            }
          >
            <Image
              src={f.src}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))
      )}

      {/* Scrim. The headline's contrast is carried by this, not by luck —
          it is why the photography can sit this bright behind live text. */}
      <div className="hero-scrim absolute inset-0" />
    </div>
  );
}
