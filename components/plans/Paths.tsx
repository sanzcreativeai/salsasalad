import { PATHS, PATHS_INTRO } from "@/lib/data";
import { SectionHead } from "@/components/Bits";
import Ornament from "@/components/Ornament";

/**
 * The three goal-based paths, placed before the configurator: a customer picks
 * what they are eating *for* before they pick how many days of it.
 *
 * Laid out as three numbered editorial columns rather than three equal cards —
 * the brief ruled out repetitive card grids, and the middle path carries the
 * most copy, so an even 1/1/1 split left ragged whitespace either side of it.
 */
export default function Paths() {
  return (
    <section className="stage-white section relative overflow-hidden">
      <div className="shell">
        <SectionHead
          eyebrow={PATHS_INTRO.eyebrow}
          title={PATHS_INTRO.title}
          blurb={PATHS_INTRO.blurb}
        />

        <ol className="scene mt-16 grid gap-px bg-green/10 lg:grid-cols-3 [&>li]:bg-cream">
          {PATHS.map((path) => (
            <li key={path.id} data-enter3d className="flex flex-col gap-5 p-8 sm:p-10">
              <span className="font-serif text-[0.95rem] tracking-[0.14em] text-gold-deep">
                {path.index}
              </span>
              <h3 className="font-serif text-[1.42rem] leading-tight text-green">
                {path.name}
              </h3>
              <p className="text-[0.9rem] leading-relaxed text-muted">{path.blurb}</p>

              {path.choices && (
                <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                  {path.choices.map((c) => (
                    <li key={c} className="chip">{c}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-center gap-6 text-center">
          <Ornament variant="sprig" className="w-[clamp(7rem,13vw,10rem)]" />
          <h3 className="font-serif text-[1.3rem] text-green">
            {PATHS_INTRO.customise.title}
          </h3>
          <p className="max-w-[34rem] text-[0.9rem] leading-relaxed text-muted">
            {PATHS_INTRO.customise.body}
          </p>
        </div>
      </div>
    </section>
  );
}
