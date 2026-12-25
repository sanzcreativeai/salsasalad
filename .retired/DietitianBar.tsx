import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DIETITIAN } from "@/lib/data";
import Seal from "@/components/Seal";

/** Credibility strip: the professional behind the menu, named on the homepage. */
export default function DietitianBar() {
  return (
    <section className="stage-deep grain field field-dark relative overflow-hidden">
      <div className="shell relative z-10 py-14 sm:py-16">
        <div
          data-stagger
          className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
        >
          <div data-anim="fade-up" className="hidden shrink-0 sm:block">
            <Seal size={128} light />
          </div>

          <div data-anim="fade-up" className="min-w-0 flex-1">
            <p className="eyebrow eyebrow-light">Menus curated with our dietitian</p>
            <p className="mt-4 font-serif text-[1.65rem] leading-tight text-cream sm:text-[2rem]">
              {DIETITIAN.name}
            </p>
            <p className="mt-2.5 text-[0.9rem] text-cream/75">
              {DIETITIAN.title} · {DIETITIAN.practiceRole}, {DIETITIAN.practice}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {DIETITIAN.focus.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-gold-light/35 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-gold-light"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <Link
            data-anim="fade-up"
            href="/dietitian/"
            className="btn btn-outline-light shrink-0"
          >
            Meet our dietitian
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
