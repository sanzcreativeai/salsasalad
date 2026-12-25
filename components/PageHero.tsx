import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Their page-hero pattern: an uppercase accent eyebrow, a display headline,
 * a lead paragraph and optional actions, with an optional photograph beside
 * it. Split two-up when there is an image, full width when there is not —
 * both shapes appear across their seven pages.
 */
export default function PageHero({
  eyebrow, title, blurb, actions, image, imageAlt,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  actions?: ReactNode;
  image?: string;
  imageAlt?: string;
}) {
  const text = (
    <div data-reveal className="flex max-w-2xl flex-col gap-4">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="t-display">{title}</h1>
      {blurb && <p className="t-body-lg text-charcoal">{blurb}</p>}
      {actions && <div className="flex flex-wrap items-center gap-4 pt-2">{actions}</div>}
    </div>
  );

  if (!image) {
    return (
      <section className="border-b border-warmgrey">
        <div className="shell py-12 lg:py-16">{text}</div>
      </section>
    );
  }

  return (
    <section className="border-b border-warmgrey">
      <div className="shell grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        {text}
        <figure data-reveal data-reveal-delay="80" className="overflow-hidden rounded-md border border-warmgrey bg-surface">
          <Image
            src={image} alt={imageAlt ?? ""} width={900} height={675} priority
            sizes="(min-width: 1024px) 576px, 100vw"
            className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[420px]"
          />
        </figure>
      </div>
    </section>
  );
}
