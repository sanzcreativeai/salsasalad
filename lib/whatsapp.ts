import { BRAND, rupees } from "./data";

export type OrderLine = {
  key: string;
  name: string;
  size?: string;
  qty: number;
  day: string;
  unitPrice: number | null;
  meta?: string;
};

export function waLink(text: string): string {
  return `${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function linesTotal(lines: OrderLine[]): { total: number; complete: boolean } {
  let total = 0;
  let complete = true;
  for (const l of lines) {
    if (l.unitPrice == null) complete = false;
    else total += l.unitPrice * l.qty;
  }
  return { total, complete };
}

/** Composes the order message. The customer edits this before sending. */
export function composeOrderMessage(lines: OrderLine[]): string {
  if (!lines.length) return "";
  const { total, complete } = linesTotal(lines);

  const items = lines.map((l, i) => {
    const bits = [l.name];
    if (l.size) bits.push(l.size);
    const price = l.unitPrice != null ? ` — ${rupees(l.unitPrice * l.qty)}` : "";
    return `${i + 1}. ${bits.join(" · ")} × ${l.qty} (${l.day})${price}`;
  });

  return [
    `Hi Salsa Salad! I'd like to place an order.`,
    ``,
    ...items,
    ``,
    complete ? `Items total: ${rupees(total)}` : `Items total: ${rupees(total)} (plus items still to be priced)`,
    `Delivery: free within 5 km of Karapakkam, ₹10 per extra km.`,
    ``,
    `My delivery address:`,
    `(please add)`,
    ``,
    `Thank you!`,
  ].join("\n");
}

/** Composes the meal-plan enquiry message from the configurator. */
export function composePlanMessage(opts: {
  planName: string;
  diet?: string;
  days: number;
  price: number;
  validity: string;
  startDay?: string;
  boosters?: boolean;
}): string {
  const lines = [
    `Hi Salsa Salad! I'd like to start a meal plan.`,
    ``,
    `Plan: ${opts.planName}`,
  ];
  if (opts.diet) lines.push(`Diet: ${opts.diet}`);
  lines.push(`Duration: ${opts.days} ${opts.days === 1 ? "day" : "days"}`);
  lines.push(`Plan price: ${rupees(opts.price)} (delivery included)`);
  lines.push(`Validity: ${opts.validity}`);
  if (opts.startDay) lines.push(`Preferred start: ${opts.startDay}`);
  if (opts.boosters) lines.push(`Please add booster drinks — let me know the price.`);
  lines.push(``, `My delivery address:`, `(please add)`, ``, `Thank you!`);
  return lines.join("\n");
}
