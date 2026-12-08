import Link from "next/link";
import { BRAND } from "@/lib/data";
import { Index } from "@/components/Bits";
import FloatingDishes from "@/components/FloatingDishes";
import Ornament from "@/components/Ornament";

export default function Philosophy() {
  return (
    <section className="stage-white section-sm relative overflow-hidden">
      <FloatingDishes set="story" />
      <div className="shell relative z-10">
        <div className="grid gap-12 border-y border-green/10 py-14 lg:grid-cols-[0.42fr_1fr] lg:gap-20 lg:py-20">
          <div data-anim="fade-up" className="flex items-start gap-4">
            <Index n={1} />
            <p className="eyebrow pt-0.5">Our philosophy</p>
          </div>

          <div data-stagger>
            <blockquote data-anim="fade-up" className="h1 max-w-3xl text-green">
              &ldquo;Know what is on your plate.
              <br className="hidden sm:block" /> Eat the right food at the right time.&rdquo;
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
