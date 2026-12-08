import type { ReactNode } from "react";
import { Info } from "lucide-react";
import type { Diet, Macros } from "@/lib/data";
import Split from "@/components/Split";

/** The square veg / non-veg mark used throughout Indian menus. */
export function Mark({ diet, className = "" }: { diet: Diet; className?: string }) {
  return (
    <span
      className={`mark ${diet === "veg" ? "mark-veg" : "mark-nonveg"} ${className}`}
      role="img"
      aria-label={diet === "veg" ? "Vegetarian" : "Non-vegetarian"}
    />
  );
}

/** Section heading with eyebrow, rule and optional aside — the page rhythm. */
export function SectionHead({
  eyebrow, title, blurb, align = "left", light = false, children,
}: {
  eyebrow?: string;
  title: ReactNode;
  blurb?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      data-stagger
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      {eyebrow && (
        <p data-anim="fade-up" className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
          {eyebrow}
        </p>
      )}
      <h2 data-split className="h2 mt-4">
        <Split>{title}</Split>
      </h2>
      <div
        data-anim="fade-up"
        className={`mt-5 h-px w-14 ${light ? "bg-gold-light/60" : "bg-gold/60"} ${align === "center" ? "mx-auto" : ""}`}
      />
      {blurb && (
        <p data-anim="fade-up" className="lead mt-6">
          {blurb}
        </p>
      )}
      {children}
    </div>
  );
}

/** Nutrition figure set as display type, the way the catalog treats it. */
export function Stat({
  value, unit, label, size = "md", light = false, count = true,
}: {
  value: number;
  unit?: string;
  label: string;
  size?: "sm" | "md" | "lg";
  light?: boolean;
  count?: boolean;
}) {
  const sizes = { sm: "text-[1.6rem]", md: "text-[2.1rem]", lg: "text-[3.2rem]" };
  return (
    <div className="flex flex-col">
      <span className={`numeral ${sizes[size]} ${light ? "text-cream" : "text-green"}`}>
        {count ? <span data-count={value}>0</span> : value}
        {unit && <span className="text-[0.52em] font-semibold tracking-tight">{unit}</span>}
      </span>
      <span
        className={`mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.19em] ${
          light ? "text-cream/70" : "text-muted"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

/** Full macro strip for items where carbs and fat are supplied (wraps). */
export function MacroRow({ m, light = false }: { m: Macros; light?: boolean }) {
  const items: [string, number, string][] = [
    ["kcal", m.kcal, ""],
    ["protein", m.protein, "g"],
  ];
  if (m.carbs != null) items.push(["carbs", m.carbs, "g"]);
  if (m.fat != null) items.push(["fat", m.fat, "g"]);

  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-2">
      {items.map(([label, v, u]) => (
        <div key={label} className="flex items-baseline gap-1.5">
          <dd className={`numeral text-[1.05rem] ${light ? "text-cream" : "text-green"}`}>
            {v}
            {u}
          </dd>
          <dt className={`text-[0.6rem] font-semibold uppercase tracking-[0.15em] ${light ? "text-cream/70" : "text-muted"}`}>
            {label}
          </dt>
        </div>
      ))}
    </dl>
  );
}

/**
 * Anything the client has not supplied yet. Deliberately visible so nothing
 * gets invented and nothing ships looking finished when it isn't.
 */
export function Pending({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-dashed border-gold/55 bg-gold/8 px-2.5 py-1 text-[0.72rem] font-medium text-gold-deep ${className}`}
    >
      <Info size={12} className="shrink-0" />
      {children}
    </span>
  );
}

/** A numbered editorial index mark, e.g. 01 — used down the left of sections. */
export function Index({ n, light = false }: { n: number | string; light?: boolean }) {
  return (
    <span className={`numeral text-[0.8rem] tracking-[0.1em] ${light ? "text-gold-light" : "text-gold-deep"}`}>
      {typeof n === "number" ? String(n).padStart(2, "0") : n}
    </span>
  );
}
