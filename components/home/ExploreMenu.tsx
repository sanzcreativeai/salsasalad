import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

const NOTE: Record<string, string> = {
  "veg-bowls": "750 mL • From ₹299",
  "non-veg-bowls": "750 mL • From ₹329",
  breakfast: "Before 9 AM • ₹199",
  wraps: "9 wraps • From ₹139",
};

export default function ExploreMenu() {
  const tiles = CATEGORIES.filter((c) => c.id in NOTE);

  return (
    <section className="border-b border-warmgrey bg-sage">
      <div className="shell py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div data-reveal>
            <h2 className="t-headline text-olive">Explore our menu</h2>
            <p className="t-body mt-2 max-w-2xl text-charcoal">
              750 mL bowls for lunch and dinner, overnight oats before nine, and wraps you can eat with one hand.
            </p>
          </div>
          <Link href="/menu/" className="btn btn-primary">Explore full menu</Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((c, i) => (
            <Link
              key={c.id}
              href={`/menu/#${c.id}`}
              data-reveal
              data-reveal-delay={i * 60}
              className="card card-hover group overflow-hidden"
            >
              <Image
                src={c.image} alt={c.title} width={600} height={450}
                sizes="(min-width: 1024px) 282px, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full border-b border-warmgrey object-cover"
              />
              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <h3 className="t-title text-charcoal">{c.title}</h3>
                  <span className="t-label-sm text-subtle">{NOTE[c.id]}</span>
                </div>
                <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-olive" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
