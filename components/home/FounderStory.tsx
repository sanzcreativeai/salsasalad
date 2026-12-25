import Image from "next/image";
import Link from "next/link";
import { BRAND, DIETITIAN } from "@/lib/data";

export default function FounderStory() {
  return (
    <section className="border-b border-warmgrey">
      <div className="shell grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[0.8fr_1fr] lg:py-16">
        <figure data-reveal className="overflow-hidden rounded-md border border-warmgrey bg-surface">
          <Image
            src="/images/founder-jemima.webp"
            alt={`${BRAND.founder}, founder of ${BRAND.name}, with bowls in the Karapakkam kitchen`}
            width={800} height={1000}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="h-full w-full object-cover"
          />
        </figure>

        <div data-reveal data-reveal-delay="80" className="flex flex-col gap-5">
          <span className="eyebrow">From the founder • {BRAND.city}, {BRAND.founded}</span>
          <blockquote className="t-headline text-olive">
            &ldquo;{BRAND.philosophy}&rdquo;
          </blockquote>
          <p className="t-body text-charcoal">
            Hi, I&rsquo;m {BRAND.founder}. I started {BRAND.name} in {BRAND.founded} in {BRAND.city} with one simple
            idea: clean, honest food that people can trust. Most of us eat without really knowing what is on our
            plate. We wanted to take the guesswork out of it — not with a 30-day diet, but with food you would want
            to eat every day.
          </p>
          <p className="t-body text-subtle">
            Our menus are curated alongside clinical dietitian {DIETITIAN.name} ({DIETITIAN.practice}) for balanced
            protein, fibre and everyday nourishment.
          </p>
          <div className="pt-1">
            <Link href="/story/" className="btn btn-outline">Get to know us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
