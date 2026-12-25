
/**
 * The hero's moving backdrop.
 *
 * There is no footage of the kitchen yet, so this builds the motion out of
 * Jemima's own photographs: a slow push-in on each, cross-dissolving through the
 * set. Every frame is a real dish she actually sells.
 *
 * WHEN REAL FOOTAGE ARRIVES: pass `video="/video/kitchen.webm"` and the stills
 * become the poster/fallback automatically — no other file needs to change.
 * Keep it muted, short and under ~3 MB, and ship an .mp4 alongside for Safari.
 *
 * The animation is pure CSS so it survives with JavaScript disabled, and
 * `prefers-reduced-motion` freezes it on the first frame rather than hiding it.
 */
/**
 * Sized derivatives, not the originals. These sit behind a scrim at low
 * contrast, so they never need the full-resolution menu photographs — those
 * are ~1030 KiB for the set and were being downloaded in full on a 390px
 * phone. 820w for phones and tablets, 1600w above that: ~355 KiB and ~805 KiB.
 * The browser picks one per frame from srcset; it never fetches both.
 */
const FRAMES = [
  { id: "multi-sprouts", drift: "-2.5%, -1.5%" },
  { id: "grilled-paneer", drift: "2%, -2%" },
  { id: "chicken-tikka", drift: "-1.5%, 2%" },
  { id: "caesar-veg", drift: "2.5%, 1.5%" },
  { id: "grilled-chicken", drift: "-2%, -2.5%" },
  { id: "muesli", drift: "1.5%, 2.5%" },
  { id: "tiramisu-chia", drift: "-2.5%, 1%" },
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
          poster={`/images/hero/${FRAMES[0].id}-s.webp`}
        >
          <source src={video} />
        </video>
      ) : (
        FRAMES.map((f, i) => (
          <div
            key={f.id}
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
            {/* A plain <img>: the build is a static export with
                images.unoptimized, so next/image emits no srcset of its own and
                would ship one full-size file to every device. Written by hand,
                the browser gets a real choice. Only the first frame competes
                for bandwidth with the headline; the rest are explicitly
                deprioritised so they load after the page is usable. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/hero/${f.id}-l.webp`}
              srcSet={`/images/hero/${f.id}-s.webp 820w, /images/hero/${f.id}-l.webp 1600w`}
              sizes="100vw"
              alt=""
              width={1600}
              height={1200}
              decoding="async"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              className="absolute inset-0 h-full w-full object-cover"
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
