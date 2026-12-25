import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/data";

export default function Hero() {
  return (
    <section className="border-b border-warmgrey">
      <div className="shell grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        <div data-reveal className="flex flex-col gap-5">
          <h1 className="t-display">Good food makes good days.</h1>
          <p className="t-body-lg max-w-prose text-charcoal">
            Fresh salad bowls, wholesome wraps and breakfast, made with care in {BRAND.city}.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/menu/" className="btn btn-primary">Explore our menu</Link>
            <Link href="/story/" className="btn btn-outline">Our story</Link>
          </div>
        </div>

        <figure data-reveal data-reveal-delay="80" className="overflow-hidden rounded-md border border-warmgrey bg-surface">
          <Image
            src="/images/items/grilled-paneer-card.webp"
            alt="A 750 mL Salsa Salad grilled paneer bowl with sweetcorn, olives, carrot and peppers"
            width={900} height={675} priority
            sizes="(min-width: 1024px) 576px, 100vw"
            className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[420px]"
          />
        </figure>
      </div>
    </section>
  );
}
