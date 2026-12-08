import Image from "next/image";

type Dish = {
  id: string;
  /** Tailwind positioning for the medallion. */
  pos: string;
  size: number;
  /** Fraction of viewport height it drifts while scrolling past. */
  depth: number;
  dur: number;
  lag: number;
  spin: number;
  ring?: boolean;
};

const SETS: Record<string, Dish[]> = {
  // One only: the hero already carries the seal, the framed dish and the inset.
  hero: [
    { id: "multi-sprouts", pos: "left-[-2.5rem] top-[63%] hidden lg:block", size: 138, depth: 0.14, dur: 9, lag: 0, spin: 4, ring: true },
  ],
  // Only the right-hand drifter. The left column's medallion is NOT here: it is
  // rendered inside the column itself, so it aligns to the text grid rather than
  // to a percentage of the viewport (which drifts out of line on wide screens).
  story: [
    { id: "tiramisu-chia", pos: "right-[-3rem] bottom-[8%] hidden md:block",  size: 126, depth: 0.22, dur: 12.5, lag: 1.9, spin: 5 },
  ],
  plans: [
    { id: "grilled-paneer", pos: "left-[-3rem] top-[34%] hidden lg:block",      size: 126, depth: 0.18, dur: 10.5, lag: 0.3, spin: 4 },
    { id: "chicken-tikka",  pos: "right-[-3rem] bottom-[12%] hidden lg:block",  size: 142, depth: 0.15, dur: 11.5, lag: 1.8, spin: -4, ring: true },
  ],
};

/**
 * Dish medallions drifting behind the content. Scroll parallax sits on the
 * outer element (GSAP) and the idle float on the inner one (CSS), so the two
 * transforms never overwrite each other.
 */
export default function FloatingDishes({ set }: { set: keyof typeof SETS }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      {SETS[set].map((d) => (
        <div
          key={d.id}
          data-parallax={d.depth}
          className={`dish ${d.pos}`}
          style={{ width: d.size, height: d.size }}
        >
          <span
            className={`dish-drift relative ${d.ring ? "dish-ring" : ""}`}
            style={{ ["--dur" as string]: `${d.dur}s`, ["--lag" as string]: `${d.lag}s`, ["--spin" as string]: `${d.spin}deg` }}
          >
            <span data-spin3d className="dish-3d">
              <Image src={`/images/float/${d.id}.webp`} alt="" width={d.size} height={d.size} className="h-full w-full" />
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
