import type { Metadata } from "next";
import { breadcrumbLd, jsonLd, pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/data";
import { Index, SectionHead } from "@/components/Bits";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = pageMeta("story");

const PROMISES = [
  {
    t: "Look after your future health",
    d: "Build good habits early, ideally from your 20s, so you can live strong and healthy for longer.",
  },
  {
    t: "Eat in line with your health goals",
    d: "Balanced meals you can fit alongside the guidance of your doctor and dietitian.",
  },
  {
    t: "Stay strong and energised",
    d: "Protein and fibre keep you full, focused and active through the day.",
  },
  {
    t: "Take control of what you eat",
    d: "Know your food, know your numbers and make every choice an informed one.",
  },
];

export default function StoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Our Story", path: "/story/" },
        ]))}
      />
      <PageHero
        index="02"
        eyebrow="Our story"
        title={
          <>
            A Better Relationship
            <br />
            With Food Starts Here.
          </>
        }
        lead="Clean, honest food that people can trust — made fresh in Chennai since 2024."
        aside={
          <figure className="keyline keyline-inset rounded-[3px] p-2.5">
            <span className="relative block aspect-[785/417] w-full overflow-hidden rounded-[2px]">
              <Image
                src="/images/photo-breakfast.webp"
                alt="A chia oats bowl topped with blueberries, strawberry, grapes and seeds"
                fill
                sizes="(max-width: 1024px) 92vw, 36vw"
                priority
                className="object-cover"
              />
            </span>
            <figcaption className="px-2 pb-1 pt-4 text-[0.76rem] text-muted">
              Breakfast, delivered before 9 AM.
            </figcaption>
          </figure>
        }
      />

      {/* ------------------------------------------------- founder's letter */}
      <section className="stage-white section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.34fr_1fr] lg:gap-20">
            <div data-anim="fade-up">
              <div className="flex items-center gap-4">
                <Index n={1} />
                <p className="eyebrow">From the founder</p>
              </div>

              {/* The founder's own photograph, supplied 6 Dec. Shown at every width —
                  a real founder's face is worth more on a phone than on a desktop. */}
              <figure data-enter3d className="keyline keyline-inset mt-8 rounded-[3px] p-2.5">
                <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                  <Image
                    src="/images/founder-jemima.webp"
                    alt={`${BRAND.founder}, founder of Salsa Salad, with two of her bowls`}
                    fill
                    sizes="(max-width: 1024px) 88vw, 32vw"
                    className="object-cover"
                  />
                </span>
              </figure>
            </div>

            <div data-stagger>
              <p data-anim="fade-up" className="h3 max-w-2xl !leading-[1.45] text-green">
                Hi, I&rsquo;m {BRAND.founder}. I started Salsa Salad in 2024 in Chennai with one simple idea:
                clean, honest food that people can trust.
              </p>

              <div className="mt-8 max-w-xl space-y-5">
                <p data-anim="fade-up" className="body">
                  We make fresh bowls, wraps, breakfast oats and booster juices. Every item comes with its
                  calories and macros, so customers always know exactly what they are eating.
                </p>
                <p data-anim="fade-up" className="body">
                  Most of us eat without really knowing what is on our plate, and the price often shows up
                  years later as health problems nobody saw coming. We wanted to take the guesswork out of
                  it &mdash; not with a diet, but with food you would want to eat anyway.
                </p>
              </div>

              <div data-anim="fade-up" className="mt-10 flex items-center gap-4">
                <span className="h-px w-10 bg-gold/60" />
                <p className="text-[0.82rem] text-muted">
                  <strong className="font-semibold text-green">{BRAND.founder}</strong> &middot; Founder,{" "}
                  {BRAND.city}, {BRAND.founded}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- mission band */}
      <section className="stage-deep grain relative overflow-hidden">
        <div className="shell relative z-10 section">
          <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
            <div data-stagger>
              <p data-anim="fade-up" className="eyebrow eyebrow-light">Our purpose</p>
              <blockquote data-anim="fade-up" className="h1 mt-7 max-w-xl">
                Food is not just fuel. It is the foundation of the life you will live tomorrow.
              </blockquote>
            </div>

            <div data-stagger className="max-w-lg lg:pt-16">
              <p data-anim="fade-up" className="eyebrow eyebrow-light">Our mission</p>
              <p data-anim="fade-up" className="lead mt-6">
                To change the way people eat. We want everyone to eat clean food, to know what is on their
                plate every day, and to understand all their macros &mdash; protein, carbs, fat and fibre
                &mdash; so they can live a healthy life.
              </p>
              <p data-anim="fade-up" className="lead mt-5">
                Every bowl, wrap, oats bowl and booster we make is fresh, clean and transparent. Our meals
                are built around balanced macros, quality protein and fibre-rich vegetables, so you never
                have to guess.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- promises */}
      <section className="stage-cream section">
        <div className="shell">
          <SectionHead
            eyebrow="What eating this way does"
            title={
              <>
                We are not selling a diet.
                <br />
                We are building a lifestyle.
              </>
            }
            blurb="Eating clean is not a 30-day challenge; it is a daily routine you can keep for life. Eaten every day, it helps you to:"
          />

          <ol className="scene mt-16 grid gap-px bg-green/10 sm:grid-cols-2 [&>*]:bg-cream">
            {PROMISES.map((p, i) => (
              <li key={p.t} data-enter3d className="p-8 sm:p-10">
                <span aria-hidden="true" className="numeral text-[2.4rem] leading-none text-gold-deep/75">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="h3 mt-6">{p.t}</h3>
                <p className="body mt-3.5 max-w-sm text-[0.9rem]">{p.d}</p>
              </li>
            ))}
          </ol>

          <div data-anim="fade-up" className="mt-16 max-w-3xl">
            <p className="h3 !leading-[1.5] text-green">
              Start early, stay consistent, and let every meal move you one step closer to a healthier
              life. That is the Salsa Salad promise:{" "}
              <span className="text-gold-deep">Fresh. Bold. Healing.</span>
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link href="/menu/" className="btn btn-solid">See the menu</Link>
              <Link href="/dietitian/" className="btn btn-outline">Meet our dietitian</Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Eat well this week."
        blurb="Pick a few items or start a plan — either way, it begins with a message."
        secondary={{ href: "/plans/", label: "See meal plans" }}
      />
    </>
  );
}
