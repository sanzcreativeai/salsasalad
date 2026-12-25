import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Their page-hero pattern: an uppercase accent eyebrow, a display headline,
 * a lead paragraph and optional actions, with an optional photograph beside
 * it. Split two-up when there is an image, full width when there is not —
 * both shapes appear across their seven pages.
 */
export default function PageHero({
  eyebrow, title, blurb, actions, image, imageAlt, imageWidth, imageHeight,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  actions?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** The photograph's real pixel size. It sets the aspect ratio the browser
   *  reserves, so a wrong value here would stretch the picture. */
  imageWidth?: number;
  imageHeight?: number;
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
      <div className="shell grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[1fr_minmax(0,420px)] lg:py-16">
        {text}
        {/* The photograph keeps its own proportions — height follows width,
            nothing is cropped. Both hero photographs on this site are
            portraits; the previous fixed 420px box letterboxed them, cutting
            the top and bottom off the frame. The image column is capped at
            420px so that a tall portrait cannot run away with the section. */}
        <figure data-reveal data-reveal-delay="80" className="overflow-hidden rounded-md border border-warmgrey bg-surface">
          <Image
            src={image} alt={imageAlt ?? ""} width={imageWidth ?? 900} height={imageHeight ?? 1125} priority
            sizes="(min-width: 1024px) 420px, 100vw"
            className="h-auto w-full"
          />
        </figure>
      </div>
    </section>
  );
}
