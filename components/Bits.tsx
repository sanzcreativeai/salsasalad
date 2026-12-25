import Image from "next/image";
import { ChevronDown } from "lucide-react";

/* ----------------------------------------------------------- section head */
export function SectionHead({
  eyebrow, title, blurb, className = "",
}: { eyebrow?: string; title: string; blurb?: string; className?: string }) {
  return (
    <div data-reveal className={className}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={`t-headline text-charcoal ${eyebrow ? "mt-1" : ""}`}>{title}</h2>
      {blurb && <p className="t-body mt-2 max-w-2xl text-subtle">{blurb}</p>}
    </div>
  );
}

/* ------------------------------------------------------------ diet marker */
export function DietTag({ diet }: { diet: "veg" | "nonveg" }) {
  const veg = diet === "veg";
  return (
    <span className={`tag ${veg ? "text-veg" : "text-nonveg"}`}>
      <span className={`dot ${veg ? "bg-veg" : "bg-nonveg"}`} aria-hidden="true" />
      {veg ? "Veg" : "Non-Veg"}
    </span>
  );
}

/* --------------------------------------------------------------- photo ---
 * 7 of the 34 dishes have a photograph. The rest get the placeholder card
 * from the client's designer's own menu page rather than a stock substitute
 * — their spec: "Use clearly marked placeholders where an existing Salsa
 * Salad photograph is unavailable rather than inventing or substituting
 * unrelated food imagery."
 */
export function DishPhoto({
  src, alt, priority = false,
}: { src?: string | null; alt: string; priority?: boolean }) {
  if (!src) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-warmgrey bg-sage p-6 text-center">
        <span className="t-label text-olive">Photograph coming soon</span>
        <span className="t-label-sm mt-1 text-subtle">Awaiting the kitchen&rsquo;s own photo</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={900}
      height={675}
      priority={priority}
      sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
      className="aspect-[4/3] w-full border-b border-warmgrey object-cover"
    />
  );
}

/* ------------------------------------------------------------- accordion */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          data-reveal
          data-reveal-delay={i * 40}
          className="card group p-5"
          {...(i === 0 ? { open: true } : {})}
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 t-title text-charcoal">
            <span>{item.q}</span>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 text-olive transition-transform duration-150 ease-out group-open:rotate-180"
            />
          </summary>
          <p className="t-body mt-3 border-t border-warmgrey pt-3 text-subtle">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- stat cell */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <span className="block t-headline-sm text-olive">{value}</span>
      <span className="t-label-sm text-subtle">{label}</span>
    </div>
  );
}
