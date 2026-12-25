"use client";

import { useMemo, useState } from "react";
import { rupees } from "@/lib/data";
import { MENU_ROWS, MENU_TABS, SORTS, sortRows, type MenuRow } from "@/lib/menu";
import { DietTag, DishPhoto } from "@/components/Bits";
import { useOrder } from "@/components/OrderProvider";

const DAYS_ALL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function MenuClient() {
  const [category, setCategory] = useState("all");
  const [diet, setDiet] = useState<"all" | "veg" | "nonveg">("all");
  const [day, setDay] = useState("all");
  const [sort, setSort] = useState("default");
  const { add } = useOrder();

  const rows = useMemo(() => {
    const filtered = MENU_ROWS.filter((r) => {
      if (category !== "all" && r.categoryId !== category) return false;
      if (diet !== "all" && r.diet !== diet) return false;
      if (day !== "all" && r.day !== day && r.day !== "Any day") return false;
      return true;
    });
    return sortRows(filtered, sort);
  }, [category, diet, day, sort]);

  /* Split for layout, not for ranking: the chosen sort has already run, and
     each group keeps that order. Mixing the two kinds in one row is what
     produced the uneven card heights. */
  const withPhoto = useMemo(() => rows.filter((r) => r.image), [rows]);
  const withoutPhoto = useMemo(() => rows.filter((r) => !r.image), [rows]);

  const reset = () => { setCategory("all"); setDiet("all"); setDay("all"); };

  return (
    <>
      {/* ------------------------------------------------ category tabs --- */}
      <nav aria-label="Menu categories" className="no-scrollbar scroll-cue flex items-center gap-8 overflow-x-auto border-b border-warmgrey">
        {MENU_TABS.map((t) => {
          const on = t.id === category;
          return (
            <button
              key={t.id} type="button" onClick={() => setCategory(t.id)}
              aria-current={on ? "true" : undefined}
              className={`whitespace-nowrap border-b-2 py-3.5 t-label-lg transition-colors duration-150 ease-out ${
                on ? "border-olive text-olive" : "border-transparent text-subtle hover:text-charcoal"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </nav>

      {/* --------------------------------------------- filters and sort --- */}
      <section aria-label="Filter and sort" className="flex flex-wrap items-center justify-between gap-4 border-b border-warmgrey py-4">
        <div className="flex flex-wrap items-center gap-6">
          <div role="group" aria-label="Dietary filter" className="inline-flex items-center gap-1 rounded border border-warmgrey bg-surface p-1">
            {([["all", "All"], ["veg", "Veg"], ["nonveg", "Non-Veg"]] as const).map(([v, label]) => {
              const on = diet === v;
              return (
                <button
                  key={v} type="button" onClick={() => setDiet(v)} aria-pressed={on}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-sm px-3 t-label-sm transition-colors duration-150 ease-out ${
                    on ? "bg-olive text-white" : "text-charcoal hover:bg-cream"
                  }`}
                >
                  {v !== "all" && (
                    <span className={`dot ${v === "veg" ? "bg-veg" : "bg-nonveg"} ${on ? "opacity-0" : ""}`} aria-hidden="true" />
                  )}
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="day-select" className="t-label-sm text-subtle">Day</label>
            <select
              id="day-select" value={day} onChange={(e) => setDay(e.target.value)}
              className="min-h-11 rounded border border-warmgrey bg-surface px-3 t-label-sm text-charcoal"
            >
              <option value="all">All week (Mon – Sat)</option>
              {DAYS_ALL.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span role="status" className="t-label-sm text-subtle">
            Showing {rows.length} {rows.length === 1 ? "item" : "items"}
          </span>
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="t-label-sm text-subtle">Sort</label>
            <select
              id="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}
              className="min-h-11 rounded border border-warmgrey bg-surface px-3 t-label-sm text-charcoal"
            >
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- the grid --- */}
      {rows.length === 0 ? (
        <div className="card mt-8 flex flex-col items-center gap-4 p-12 text-center">
          <h2 className="t-headline-sm text-charcoal">No dishes match these filters</h2>
          <p className="t-body max-w-md text-subtle">
            Try clearing the day or dietary filter to see every bowl, wrap and breakfast.
          </p>
          <button type="button" onClick={reset} className="btn btn-primary">Reset filters</button>
        </div>
      ) : (
        /* Photographed dishes and typographic ones are laid out as two grids,
           never mixed in one row. Sharing a row forces every card to the
           tallest card's height, which either opens dead space inside the
           short card or — with items-start — leaves ragged bottoms. Split in
           two, every card in a row is the same kind, so heights match and the
           price lines align straight across. The chosen sort is applied
           inside each group. */
        <div className="flex flex-col gap-8 pt-8">
          {withPhoto.length > 0 && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {withPhoto.map((r) => <DishCard key={r.key} r={r} add={add} />)}
            </div>
          )}
          {withoutPhoto.length > 0 && (
            <section aria-label="Dishes without a photograph" className="flex flex-col gap-6">
              {/* Labelled so the second block reads as its own section rather
                  than a sort that has gone wrong: each block is sorted, and
                  the label is what makes that legible. When the kitchen
                  supplies the remaining photographs this block empties and
                  the page collapses back to a single grid on its own. */}
              {withPhoto.length > 0 && (
                <div className="flex items-center gap-4 border-t border-warmgrey pt-6">
                  <span className="eyebrow">Also on the menu</span>
                </div>
              )}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {withoutPhoto.map((r) => <DishCard key={r.key} r={r} add={add} />)}
              </div>
            </section>
          )}
        </div>
      )}
    </>
  );
}

/** One dish. The body is a column with the price pinned to its foot, so that
 *  within a grid of same-kind cards every price sits on one line. */
function DishCard({ r, add }: { r: MenuRow; add: (l: { key: string; name: string; day: string; unitPrice: number | null }) => void }) {
  return (
    <article className="card card-hover flex flex-col overflow-hidden">
      {/* A photograph only where the kitchen has supplied one. The dishes
          without one get no image area at all rather than a placeholder: a
          page of empty boxes reads as broken, a typographic card reads as
          deliberate. */}
      {r.image && <DishPhoto src={r.image} alt={`${r.name} from Salsa Salad`} />}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <DietTag diet={r.diet} />
            <span className="t-label-sm text-subtle">{r.day}</span>
          </div>
          <h2 className="t-title text-charcoal">{r.name}</h2>
          {r.note && <p className="t-body mt-1 text-subtle">{r.note}</p>}
          <div className="mt-3 border-t border-warmgrey pt-3 t-label-sm tabular-nums text-subtle">
            {r.size}
            {r.kcal !== null && ` • ${r.kcal} kcal`}
            {r.protein !== null && ` • ${r.protein}g protein`}
            {r.carbs !== undefined && ` • ${r.carbs}g carbs`}
            {r.fat !== undefined && ` • ${r.fat}g fat`}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="t-title tabular-nums text-olive">
            {r.price !== null ? rupees(r.price) : "Price TBC"}
          </span>
          <button
            type="button"
            onClick={() => add({ key: r.key, name: r.name, day: r.day, unitPrice: r.price })}
            className="btn btn-primary min-h-10 px-4 py-2 text-[13px]"
          >
            Add to order
          </button>
        </div>
      </div>
    </article>
  );
}
