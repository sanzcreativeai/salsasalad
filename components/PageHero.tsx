import type { ReactNode } from "react";
import Split from "@/components/Split";

export default function PageHero({
  eyebrow, title, lead, aside, index,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  index?: string;
}) {
  return (
    <section className="stage-cream relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div data-stagger>
            <div data-anim="fade-up" className="flex items-center gap-4">
              {index && <span aria-hidden="true" className="numeral text-[0.78rem] text-gold-deep">{index}</span>}
              <p className="eyebrow">{eyebrow}</p>
            </div>
            <h1 data-split className="h1 mt-6"><Split>{title}</Split></h1>
            <div data-anim="fade-up" className="mt-7 h-px w-16 bg-gold/60" />
            {lead && <p data-anim="fade-up" className="lead mt-7 max-w-xl">{lead}</p>}
          </div>
          {aside && <div data-anim="fade-up" className="lg:pb-2">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
