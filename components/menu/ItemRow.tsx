"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, Minus, Plus } from "lucide-react";
import { SHOW_ITEM_PHOTOS, hasOwnPhoto, rupees, singleItemPrice, type MenuItem } from "@/lib/data";
import { Mark, Pending } from "@/components/Bits";
import { useOrder } from "@/components/OrderProvider";

export default function ItemRow({ item, categoryId }: { item: MenuItem; categoryId: string }) {
  const hasSizes = !!item.sizes?.length;
  const [sizeIdx, setSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { add } = useOrder();

  const size = hasSizes ? item.sizes![sizeIdx] : null;
  const macros = size ? size.macros : item.macros;
  const price = size ? size.price : singleItemPrice(categoryId, item);

  const onAdd = () => {
    add({
      key: `${item.id}${size ? `-${size.label}` : ""}`,
      name: item.name,
      size: size ? `${size.label} (${size.note})` : item.volume,
      qty,
      day: item.day,
      unitPrice: price,
      meta: categoryId,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article data-anim="fade-up" className={`group grid gap-5 border-b border-green/10 py-7 transition-colors duration-400 last:border-b-0 hover:bg-white/55 md:items-center md:gap-7 md:px-4 ${
        SHOW_ITEM_PHOTOS
          ? "md:grid-cols-[5.5rem_minmax(0,1.35fr)_minmax(0,1.05fr)_auto]"
          : "md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.15fr)_auto]"
      }`}>
      {/* ---------------------------------------------------- the dish */}
      {SHOW_ITEM_PHOTOS && (hasOwnPhoto(item) ? (
        <span className="relative block h-[5.5rem] w-[5.5rem] shrink-0 overflow-hidden rounded-[3px] border border-green/10">
          <Image
            src={item.image!}
            alt={item.name}
            fill
            sizes="88px"
            className="object-cover transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
          />
        </span>
      ) : (
        <span
          className="flex h-[5.5rem] w-[5.5rem] shrink-0 flex-col items-center justify-center gap-1.5 rounded-[3px] border border-dashed border-gold/45 bg-gold/[0.06] text-gold-deep"
          title="Photograph to be supplied"
        >
          <Camera size={15} />
          <span className="text-[0.52rem] font-semibold uppercase tracking-[0.1em]">Photo soon</span>
        </span>
      ))}

      {/* ------------------------------------------------- name & meta */}
      <div className="min-w-0">
        <div className="flex items-start gap-3">
          <Mark diet={item.diet} className="mt-[0.45em]" />
          <div className="min-w-0">
            <h3 className="font-serif text-[1.3rem] leading-tight text-green sm:text-[1.45rem]">
              {item.name}
            </h3>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.74rem] uppercase tracking-[0.13em] text-muted">
              <span>{item.day}</span>
              {item.volume && <span className="text-muted">· {item.volume}</span>}
              {item.note && <span className="text-muted">· {item.note}</span>}
            </p>
          </div>
        </div>

        {item.badge && <span className="chip mt-3.5 ml-[1.6rem]">{item.badge}</span>}
        {item.surcharge && (
          <p className="mt-2 ml-[1.6rem] text-[0.74rem] text-muted">
            +{rupees(item.surcharge)} per bowl on meal plans
          </p>
        )}
      </div>

      {/* ---------------------------------------------- macros & sizes */}
      <div>
        {hasSizes && (
          <div role="group" aria-label={`${item.name} size`} className="mb-3.5 inline-flex rounded-full border border-green/15 p-0.5">
            {item.sizes!.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setSizeIdx(i)}
                aria-pressed={sizeIdx === i}
                className={`rounded-full px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                  sizeIdx === i ? "bg-green text-cream" : "text-muted hover:text-green"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {macros ? (
          <dl className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
            {([["kcal", macros.kcal, ""], ["protein", macros.protein, "g"],
               ...(macros.carbs != null ? [["carbs", macros.carbs, "g"] as const] : []),
               ...(macros.fat != null ? [["fat", macros.fat, "g"] as const] : []),
             ] as [string, number, string][]).map(([l, v, u]) => (
              <div key={l} className="flex items-baseline gap-1.5">
                <dd className="numeral text-[1.3rem] text-green">
                  {v}
                  <span className="text-[0.62em]">{u}</span>
                </dd>
                <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted">{l}</dt>
              </div>
            ))}
          </dl>
        ) : (
          <Pending>Calories and protein to be confirmed</Pending>
        )}

        {hasSizes && (
          <p className="mt-2 text-[0.72rem] text-muted">
            {size!.label === "Large" ? "1.5× the filling" : "Regular size"}
          </p>
        )}
      </div>

      {/* --------------------------------------------- price & actions */}
      <div className="flex items-center justify-between gap-5 md:justify-end">
        <div className="text-right">
          {price != null ? (
            <span className="numeral text-[1.6rem] text-green">{rupees(price)}</span>
          ) : (
            <Pending>Price to be confirmed</Pending>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full border border-green/15">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid h-8 w-8 place-items-center rounded-full text-green transition hover:bg-green hover:text-cream disabled:opacity-30"
              disabled={qty <= 1}
              aria-label={`Fewer ${item.name}`}
            >
              <Minus size={12} />
            </button>
            <span className="w-7 text-center text-[0.82rem] font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="grid h-8 w-8 place-items-center rounded-full text-green transition hover:bg-green hover:text-cream"
              aria-label={`More ${item.name}`}
            >
              <Plus size={12} />
            </button>
          </div>

          <button
            onClick={onAdd}
            className={`btn btn-sm shrink-0 ${added ? "btn-gold" : "btn-solid"}`}
          >
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
