"use client";

import { ShoppingBag } from "lucide-react";
import { rupees } from "@/lib/data";
import { useOrder } from "@/components/OrderProvider";
import { linesTotal } from "@/lib/whatsapp";

/**
 * The designer's floating order summary bar. It replaces the old generic
 * "Order now" button: once something is in the order it has to show what is
 * in it, otherwise the only way to check a total is to open the drawer.
 *
 * Empty, it is still the way to start an order, so it stays visible — but it
 * says so plainly rather than showing "₹0".
 */
export default function FloatingWhatsApp() {
  const { lines, count, open } = useOrder();
  const { total } = linesTotal(lines);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={open}
        className="inline-flex min-h-[52px] items-center gap-4 rounded-md bg-olive px-5 py-3 text-white shadow-[0_4px_12px_rgb(49_74_56_/_0.18)] transition-colors duration-150 ease-out hover:bg-[color:var(--color-olive-hover)]"
      >
        <ShoppingBag size={20} aria-hidden="true" />
        {count === 0 ? (
          <span className="t-label">Start your order</span>
        ) : (
          <span className="text-left">
            <span className="block t-label-sm leading-tight text-sage">
              Your order • {count} {count === 1 ? "item" : "items"}
            </span>
            <span className="block t-title leading-tight tabular-nums text-white">{rupees(total)}</span>
          </span>
        )}
        <span className="t-label-sm underline underline-offset-4">Review</span>
      </button>
    </div>
  );
}
