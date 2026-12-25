"use client";

import { CATEGORIES, singleItemPrice } from "@/lib/data";
import { useOrder } from "@/components/OrderProvider";

/**
 * The "Add to order" button on a dish card. It resolves the item from the
 * single source of truth rather than taking a price as a prop, so a card can
 * never show one number and send another to WhatsApp.
 */
export default function AddToOrder({
  categoryId, itemId, sizeLabel, compact = false,
}: { categoryId: string; itemId: string; sizeLabel?: "Small" | "Large"; compact?: boolean }) {
  const { add } = useOrder();

  const category = CATEGORIES.find((c) => c.id === categoryId);
  const item = category?.items.find((i) => i.id === itemId);
  if (!item) return null;

  const size = sizeLabel ? item.sizes?.find((s) => s.label === sizeLabel) : item.sizes?.[0];
  const unitPrice = item.sizes ? (size?.price ?? null) : singleItemPrice(categoryId, item);

  return (
    <button
      type="button"
      onClick={() =>
        add({
          key: size ? `${item.id}:${size.label}` : item.id,
          name: item.name,
          size: size?.label,
          day: String(item.day),
          unitPrice,
        })
      }
      className={`btn btn-primary ${compact ? "min-h-10 px-4 py-2 text-[13px]" : ""}`}
    >
      Add to order
    </button>
  );
}
