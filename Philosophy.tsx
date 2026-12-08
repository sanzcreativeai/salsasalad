import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/data";
import { Index } from "@/components/Bits";
import FloatingDishes from "@/components/FloatingDishes";
import Ornament from "@/components/Ornament";

export default function Philosophy() {
  return (
    /* overflow-x-clip, not overflow-hidden: `hidden` creates a scroll container
       and silently kills position:sticky on every descendant. `clip` does not. */
    <section className="stage-white section-sm relative overflow-x-clip">
      <FloatingDishes set="story" />
      <div className="shell relative z-10">
        <div className="grid gap-12 border-y border-green/10 py-14 lg:grid-cols-[0.42fr_1fr] lg:gap-20 lg:py-20">
          {/* Left column. It used to hold the label alone, which left roughly
              500px of dead space under it. Now the label pins and travels, and
              the medallion is anchored to this column's own left edge — it is
              the thing that was floating off-grid before. */}
          <div data-anim="fade-up" className="lg:sticky lg:top-32 lg:self-start">
            <div className="flex items-start gap-4">
              <Index n={1} />
              <p className="eyebrow pt-0.5">Our philosophy</p>
            </div>

            <div
              aria-hidden="true"
              data-parallax="0.07"
              className="dish-inline mt-12 hidden w-[clamp(9rem,12vw,11.5rem)] lg:block"
            >
              <span className="dish-drift dish-ring relative block" style={{ ["--dur" as string]: "10s", ["--lag" as string]: "0.4s", ["--spin" as string]: "-4deg" }}>
                <span data-spin3d className="dish-3d">
                  <Image src="/images/float/caesar-veg.webp" alt="" width={184} height={184} className="h-full w-full" />
                </span>
              </span>
            </div>
          </div>

          <div data-stagger>
            {/* One sentence per line, each balanced on its own. Before this the
                whole quote was one run inside max-w-3xl, so both sentences wrapped
                and stranded a single word ("plate." / "right time.") on a line. */}
            <blockquote data-anim="fade-up" className="h1 max-w-4xl text-green">
              <span className="block text-balance">&ldquo;Know what is on your plate.</span>
              <span className="block text-balance">Eat the right food at the right time.&rdquo;</span>
            </blockquote>

            <Ornament
              variant="sprig"
              className="mt-9 w-[clamp(8rem,18vw,13rem)]"
            />

            <p data-anim="fade-up" className="lead mt-8 max-w-xl">
              Food is not just fuel. It is the foundation of the life you will live tomorrow. What you eat
              every day shapes how you feel, how you perform and how you age &mdash; and the price of not
              knowing often shows up years later.
            </p>

            <p data-anim="fade-up" className="lead mt-5 max-w-xl">
              We are not selling a diet. We are building a lifestyle. Eating clean is not a 30-day
              challenge; it is a daily routine you can keep for life.
            </p>

            <div data-anim="fade-up" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/story/" className="btn btn-outline">
                Read our story
              </Link>
              <p className="text-[0.8rem] text-muted">
                &mdash; {BRAND.founder}, founder · {BRAND.city}, {BRAND.founded}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
