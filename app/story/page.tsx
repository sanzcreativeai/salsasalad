import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRAND, DIETITIAN } from "@/lib/data";
import { breadcrumbLd, jsonLd, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { SectionHead, Stat } from "@/components/Bits";

const meta = pageMeta("story");
export const metadata: Metadata = {
  title: meta.title, description: meta.description,
  alternates: meta.alternates, openGraph: meta.openGraph, twitter: meta.twitter,
};

const BEHIND = [
  { src: "/images/items/muesli-card.webp",
    cap: "Overnight-soaked oats and chia bowls, finished fresh before 9 AM." },
  { src: "/images/items/multi-sprouts-card.webp",
    cap: "750 mL salad bowls photographed as they go out — no styling tricks." },
  { src: "/images/photo-wrap.webp",
    cap: "Hand-held wraps in Small and Large for busy Chennai workdays." },
];

export default function StoryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" }, { name: "Our Story", path: "/story/" },
      ]))} />

      <PageHero
        eyebrow={`Our story • ${BRAND.city}, since ${BRAND.founded}`}
        title="Good food, made with a little more love."
        blurb="At Salsa Salad, we believe eating well should feel simple, enjoyable and delicious."
        image="/images/founder-jemima.webp"
        imageWidth={900}
        imageHeight={1125}
        imageAlt={`${BRAND.founder}, founder of ${BRAND.name}, with bowls in the Karapakkam kitchen`}
      />

      <section className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 gap-10 py-12 lg:grid-cols-[0.8fr_1fr] lg:py-16">
          <div data-reveal>
            <h2 className="t-headline text-olive">How Salsa Salad started</h2>
            <p className="mt-2 t-label-sm text-subtle">{BRAND.founder} • Founder, Karapakkam</p>
          </div>
          <div data-reveal data-reveal-delay="60" className="flex flex-col gap-4">
            <p className="t-body-lg text-charcoal">
              Hi, I&rsquo;m {BRAND.founder}. I started {BRAND.name} in {BRAND.founded} in {BRAND.city} with one
              simple idea: clean, honest food that people can trust.
            </p>
            <p className="t-body text-subtle">
              Most of us eat without really knowing what is on our plate. When you order out on a busy weekday it
              is hard to tell how much protein you are getting, what went into the dressing, or why a
              &ldquo;healthy&rdquo; bowl still leaves you hungry an hour later.
            </p>
            <p className="t-body text-subtle">
              I wanted to take the guesswork out of it — not with a strict 30-day diet, and not with bland food you
              have to force yourself to finish, but with fresh bowls, wraps and overnight oats you actually look
              forward to eating every day.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey bg-sage">
        <div className="shell py-12 lg:py-16">
          <h2 data-reveal className="t-headline text-olive">What we believe</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {[
              ["Fresh food.", "Every bowl, wrap and juice is prepared the same morning it goes out — Monday to Saturday, never sitting in cold storage."],
              ["Thoughtful ingredients.", "Generous 750 mL portions built around crisp vegetables, whole grains, soaked oats and chia, and proper servings of protein."],
              ["Everyday nourishment.", "Eating well works best when it fits naturally into your week — whether you order a single wrap or follow a 12-day meal plan."],
            ].map(([t, b], i) => (
              <div key={t} data-reveal data-reveal-delay={i * 60} className="border-t border-olive pt-4">
                <h3 className="t-headline-sm text-olive">{t}</h3>
                <p className="t-body mt-2 text-charcoal">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1fr]">
            <h2 data-reveal className="t-headline text-olive">Behind the food</h2>
            <p data-reveal data-reveal-delay="60" className="t-body-lg text-charcoal">
              Our kitchen in Karapakkam runs on a six-day rhythm, Monday to Saturday, so nothing repeats across the
              week. Breakfast oats are soaked overnight and finished in the morning to reach you before 9 AM; lunch
              and dinner bowls are packed fresh in 750 mL containers.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {BEHIND.map((b, i) => (
              <figure key={b.src} data-reveal data-reveal-delay={i * 60}>
                <Image src={b.src} alt="" width={600} height={450}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="aspect-[4/3] w-full rounded-md border border-warmgrey object-cover" />
                <figcaption className="mt-3 t-label-sm text-subtle">{b.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-warmgrey">
        <div className="shell grid grid-cols-1 items-start gap-10 py-12 lg:grid-cols-2 lg:py-16">
          <div data-reveal className="flex flex-col gap-4">
            <h2 className="t-headline text-olive">Our approach to nutrition</h2>
            <p className="t-body text-charcoal">
              We print calories and protein on every bowl, breakfast and wrap — and carbohydrate and fat on our
              wraps — so you can make informed everyday choices without guessing.
            </p>
            <p className="t-body text-subtle">
              Our menus are curated alongside clinical dietitian {DIETITIAN.name} ({DIETITIAN.practiceRole},{" "}
              {DIETITIAN.practice}) with a focus on balanced protein and fibre-rich vegetables. Values are honest
              everyday estimates, varying slightly with marinades, oils and dressings.
            </p>
            <div className="pt-1">
              <Link href="/dietitian/" className="btn btn-outline">Meet our dietitian</Link>
            </div>
          </div>

          <div data-reveal data-reveal-delay="80" className="card grid grid-cols-2 gap-8 p-8">
            <Stat value="18–61 g" label="Protein per 750 mL bowl" />
            <Stat value="397–766" label="Calories listed per bowl" />
            <Stat value="750 mL" label="Consistent bowl & oats size" />
            <Stat value="Mon – Sat" label="Rotating daily menu" />
          </div>
        </div>
      </section>

      <section className="bg-sage">
        <div className="shell flex flex-col items-center gap-5 py-14 text-center lg:py-20">
          <h2 data-reveal className="t-headline text-olive">Come hungry. Leave happy.</h2>
          <p data-reveal data-reveal-delay="60" className="t-body max-w-xl text-charcoal">
            See what is cooking this week — from fresh 750 mL salad bowls to overnight chia oats and wraps.
          </p>
          <Link data-reveal data-reveal-delay="120" href="/menu/" className="btn btn-primary">Explore our menu</Link>
        </div>
      </section>
    </>
  );
}
