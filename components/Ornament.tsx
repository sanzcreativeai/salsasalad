/**
 * Brand ornaments — hand-authored single-line botanicals in brand gold.
 *
 * Drawn as real <path> geometry rather than imported artwork for three reasons:
 * the gold is the exact token (not a resampled approximation), it stays crisp at
 * any size, and because it is stroked it can be *drawn* on scroll via `data-draw`
 * instead of merely faded in.
 *
 * `vectorEffect="non-scaling-stroke"` keeps the line hairline-thin at every size,
 * so the same markup serves a 40px glyph and a 320px divider.
 */
type Tone = "gold" | "light";

const STROKE: Record<Tone, string> = {
  gold: "color-mix(in srgb, var(--color-gold) 62%, transparent)",
  light: "color-mix(in srgb, var(--color-gold-light) 52%, transparent)",
};

const SPRIG_STEM = ["M18 22H121", "M139 22H242"];
const SPRIG_LEAVES = [
  "M108 22Q94.2 24.79 86.45 36.54Q100.24 33.75 108 22",
  "M152 22Q159.76 33.75 173.55 36.54Q165.8 24.79 152 22",
  "M84 22Q77.15 11.59 64.93 9.14Q71.78 19.55 84 22",
  "M176 22Q188.22 19.55 195.07 9.14Q182.85 11.59 176 22",
  "M60 22Q49.36 24.11 43.42 33.18Q54.06 31.07 60 22",
  "M200 22Q205.94 31.07 216.58 33.18Q210.64 24.11 200 22",
  "M36 22Q31.12 14.49 22.32 12.77Q27.2 20.29 36 22",
  "M224 22Q232.8 20.29 237.68 12.77Q228.88 14.49 224 22",
];
const SPRIG_DIAMOND = "M130 15L135 22L130 29L125 22Z";

const CREST = [
  "M22 104Q10 70 30 26",
  "M22 104Q14.77 98.13 5.58 99.6Q12.81 105.47 22 104",
  "M18 86.38Q12.45 79.95 3.95 79.82Q9.51 86.25 18 86.38",
  "M18 67.5Q14.08 60.9 6.53 59.47Q10.45 66.07 18 67.5",
  "M22 47.38Q19.59 40.95 13.16 38.54Q15.57 44.96 22 47.38",
  "M30 26Q28.91 20.05 23.69 16.99Q24.78 22.94 30 26",
  "M98 104Q110 70 90 26",
  "M98 104Q107.19 105.47 114.42 99.6Q105.23 98.13 98 104",
  "M102 86.38Q110.49 86.25 116.05 79.82Q107.55 79.95 102 86.38",
  "M102 67.5Q109.55 66.07 113.47 59.47Q105.92 60.9 102 67.5",
  "M98 47.38Q104.43 44.96 106.84 38.54Q100.41 40.95 98 47.38",
  "M90 26Q95.22 22.94 96.31 16.99Q91.09 20.05 90 26",
];

const SPROUT = [
  "M32 58Q32 40 32 22",
  "M32 40Q26.64 32.29 17.28 31.5Q22.64 39.21 32 40",
  "M32 33Q40.3 32.37 44.99 25.5Q36.7 26.13 32 33",
  "M32 24Q29.31 17.27 22.34 15.3Q25.03 22.03 32 24",
  "M32 22Q29 14 32 8Q35 14 32 22",
];

type Props = {
  variant?: "sprig" | "crest" | "sprout";
  tone?: Tone;
  /** Draw the line in on scroll instead of appearing with the section. */
  draw?: boolean;
  className?: string;
};

export default function Ornament({
  variant = "sprig",
  tone = "gold",
  draw = true,
  className = "",
}: Props) {
  const common = {
    fill: "none" as const,
    stroke: STROKE[tone],
    strokeWidth: 1.1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    vectorEffect: "non-scaling-stroke" as const,
  };
  const anim = draw ? { "data-draw": "" } : {};

  if (variant === "crest") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        aria-hidden="true"
        focusable="false"
        {...anim}
      >
        {CREST.map((d) => (
          <path key={d} d={d} {...common} />
        ))}
      </svg>
    );
  }

  if (variant === "sprout") {
    return (
      <svg
        viewBox="0 0 64 64"
        className={className}
        aria-hidden="true"
        focusable="false"
        {...anim}
      >
        {SPROUT.map((d) => (
          <path key={d} d={d} {...common} />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 44"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...anim}
    >
      {SPRIG_STEM.map((d) => (
        <path key={d} d={d} {...common} />
      ))}
      {SPRIG_LEAVES.map((d) => (
        <path key={d} d={d} {...common} />
      ))}
      <path d={SPRIG_DIAMOND} {...common} fill={STROKE[tone]} fillOpacity={0.5} />
    </svg>
  );
}

/** Centred section divider: ornament with a hairline rule running out to each side. */
export function Divider({
  tone = "gold",
  className = "",
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-5 ${className}`}
      role="presentation"
    >
      <span
        className="h-px flex-1"
        style={{ background: `linear-gradient(90deg, transparent, ${STROKE[tone]})` }}
      />
      <Ornament variant="sprig" tone={tone} className="w-[clamp(7rem,14vw,11.5rem)] shrink-0" />
      <span
        className="h-px flex-1"
        style={{ background: `linear-gradient(90deg, ${STROKE[tone]}, transparent)` }}
      />
    </div>
  );
}
