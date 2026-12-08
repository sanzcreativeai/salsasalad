import type { Metadata } from "next";
import { breadcrumbLd, jsonLd, pageMeta } from "@/lib/seo";
import { AtSign, ArrowUpRight } from "lucide-react";
import { BRAND, DIETITIAN, TBC } from "@/lib/data";
import PageHero from "@/components/PageHero";
import Seal from "@/components/Seal";
import Split from "@/components/Split";
import CTABand from "@/components/CTABand";
import { Pending, SectionHead } from "@/components/Bits";

export const metadata: Metadata = pageMeta("dietitian");

const POINTS = [
  {
    t: "Menus reviewed, not guessed",
    d: "Our weekly menu is put together with a qualified dietitian so the meals support healthy eating goals rather than a fad.",
  },
  {
    t: "Balanced macros on every item",
    d: "Calories and protein are listed on every bowl, breakfast and wrap, with carbohydrate and fat on the wraps too.",
  },
  {
    t: "Built to fit your own guidance",
    d: "Balanced meals you can fit alongside the advice of your own doctor and dietitian — not a replacement for it.",
  },
];

export default function DietitianPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Our Dietitian", path: "/dietitian/" },
        ]))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Person",
          name: DIETITIAN.name,
          jobTitle: DIETITIAN.title,
          knowsAbout: DIETITIAN.focus,
          worksFor: { "@type": "Organization", name: DIETITIAN.practice },
          sameAs: [DIETITIAN.instagram],
        })}
      />
      <PageHero
        index="06"
        eyebrow="Menus curated by our dietitian"
        title={
          <>
            A professional
            <br />
            behind the menu.
          </>
        }
        lead={`Salsa Salad works together with ${DIETITIAN.name}, a clinical dietitian and founder of ${DIETITIAN.practice}, to make sure our meals support healthy eating goals.`}
      />

      {/* ------------------------------------------------------------ profile */}
      <section className="stage-white field scene section-sm relative">
        <div className="shell relative z-10">
          <div data-enter3d className="glass-panel rounded-[4px] px-7 py-12 sm:px-14 sm:py-16">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
              <div>
                <p className="eyebrow">Our dietitian</p>
                <h2 data-split className="h1 mt-5">
                  <Split>{DIETITIAN.name}</Split>
                </h2>
                <div className="mt-6 h-px w-16 bg-gold/60" />

                {/* A clinician's credentials panel, not a bio blob */}
                <dl className="mt-10 divide-y divide-green/12 border-y border-green/12">
                  <div className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.17em] text-muted">
                      Role
                    </dt>
                    <dd className="font-serif text-[1.12rem] text-green">{DIETITIAN.title}</dd>
                  </div>

                  <div className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.17em] text-muted">
                      Practice
                    </dt>
                    <dd className="font-serif text-[1.12rem] text-green">
                      {DIETITIAN.practiceRole}, {DIETITIAN.practice}
                    </dd>
                  </div>

                  <div className="grid gap-2.5 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.17em] text-muted">
                      Areas of focus
                    </dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {DIETITIAN.focus.map((f) => (
                          <li key={f} className="chip">{f}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.17em] text-muted">
                      Qualifications
                    </dt>
                    <dd><Pending>{TBC.dietitianQualifications}</Pending></dd>
                  </div>

                  <div className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.17em] text-muted">
                      Profile
                    </dt>
                    <dd>
                      <a
                        href={BRAND.dietitianInstagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 font-serif text-[1.12rem] text-green transition-colors hover:text-gold-deep"
                      >
                        <AtSign size={16} className="text-gold-deep" />
                        {BRAND.dietitianHandle}
                        <ArrowUpRight size={14} className="transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </dd>
                  </div>
                </dl>

                <p className="mt-8 max-w-xl text-[0.86rem] leading-relaxed text-muted">
                  <Pending>{TBC.dietitianBio}</Pending>
                </p>
              </div>

              {/* The brand mark holds this space rather than an empty photo slot */}
              <div className="flex items-start justify-center lg:justify-end">
                <Seal size={200} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------- how she shapes the menu */}
      <section className="stage-warm section-sm">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHead
              eyebrow="How she shapes the menu"
              title={
                <>
                  Reviewed,
                  <br />
                  not guessed.
                </>
              }
            />
            <ol className="scene grid content-start gap-px bg-green/10 [&>*]:bg-cream-warm">
              {POINTS.map((p, i) => (
                <li key={p.t} data-enter3d className="grid gap-3 p-7 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
                  <span aria-hidden="true" className="numeral text-[1.5rem] leading-none text-gold-deep/75">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.2rem] leading-snug text-green">{p.t}</h3>
                    <p className="body mt-2.5 max-w-lg text-[0.88rem]">{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ caveat */}
      <section className="stage-cream section-sm">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHead eyebrow="Honest food, honest numbers" title="Where our job ends." />
            <div>
              <p className="lead max-w-xl">
                We want you to understand your macros &mdash; protein, carbs, fat and fibre &mdash; so you
                can make an informed choice every day.
              </p>
              <p className="mt-7 max-w-xl border-l-2 border-gold/50 pl-6 text-[0.88rem] leading-relaxed text-muted">
                Our menus are designed to support everyday healthy eating. They are not medical advice or a
                prescribed nutrition plan &mdash; for anything specific to your health, please speak with
                your own doctor or dietitian.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Eat with the numbers in front of you."
        blurb="Every item on our menu lists what's in it. Have a look, then tell us what you'd like."
        secondary={{ href: "/menu/", label: "See the menu" }}
      />
    </>
  );
}
