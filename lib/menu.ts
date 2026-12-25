import {
  BOOSTERS, CATEGORIES, singleItemPrice, type Diet, type MenuItem,
} from "./data";

/**
 * One flat list of everything orderable, which is what the designer's menu
 * page filters and sorts over. Derived from CATEGORIES and BOOSTERS rather
 * than written out again, so a price can still only exist in one place.
 */
export type MenuRow = {
  key: string;
  id: string;
  categoryId: string;
  categoryTitle: string;
  name: string;
  diet: Diet;
  day: string;
  size: string;
  kcal: number | null;
  protein: number | null;
  /** Wraps publish these too; the Dietitian page says so, so the menu must show it. */
  carbs?: number;
  fat?: number;
  price: number | null;
  note?: string;
  image?: string | null;
};

export const MENU_TABS = [
  { id: "all", label: "All Menu" },
  { id: "veg-bowls", label: "Veg Bowls" },
  { id: "non-veg-bowls", label: "Non-Veg Bowls" },
  { id: "breakfast", label: "Breakfast" },
  { id: "wraps", label: "Wraps" },
  { id: "fruit-bowl", label: "Fruit Bowl" },
  { id: "booster-drinks", label: "Booster Drinks" },
] as const;

export const SORTS = [
  { id: "default", label: "Recommended" },
  { id: "protein-desc", label: "Protein: high to low" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "kcal-asc", label: "Calories: low to high" },
] as const;

function rowsFor(categoryId: string, title: string, item: MenuItem): MenuRow[] {
  // Wraps carry two sizes with their own prices and macros — one row each,
  // because a single card cannot honestly show two sets of figures.
  if (item.sizes) {
    return item.sizes.map((s, idx) => ({
      key: `${item.id}:${s.label}`,
      id: item.id, categoryId, categoryTitle: title,
      name: `${item.name} (${s.label})`,
      diet: item.diet, day: String(item.day), size: `${s.label} • ${s.note}`,
      kcal: s.macros.kcal, protein: s.macros.protein,
      carbs: s.macros.carbs, fat: s.macros.fat, price: s.price,
      // Only the first size carries the photograph. Small and Large are the
      // same wrap, so printing the identical picture in two adjacent cards
      // reads as a duplication bug rather than as two sizes.
      image: idx === 0 ? (item.image ?? null) : null,
    }));
  }
  return [{
    key: item.id,
    id: item.id, categoryId, categoryTitle: title,
    name: item.name, diet: item.diet, day: String(item.day),
    size: item.volume ?? "750 mL",
    kcal: item.macros?.kcal ?? null,
    protein: item.macros?.protein ?? null,
    price: singleItemPrice(categoryId, item),
    note: item.note,
    image: item.image ?? null,
  }];
}

export const MENU_ROWS: MenuRow[] = [
  ...CATEGORIES.flatMap((c) => c.items.flatMap((i) => rowsFor(c.id, c.title, i))),
  ...BOOSTERS.map((b) => ({
    key: b.id, id: b.id,
    categoryId: "booster-drinks", categoryTitle: "Booster Drinks",
    name: b.name, diet: "veg" as Diet, day: String(b.day), size: "750 mL",
    kcal: null, protein: null,
    /** Not yet supplied by the client — shown as TBC, never guessed. */
    price: null,
    note: "Cold-pressed the morning it goes out. Price confirmed on WhatsApp.",
    image: null,
  })),
];

/**
 * "Recommended" puts dishes that have a photograph first. 7 of 34 do, and a
 * page that opens on seven photographs then settles into placeholders reads
 * far better than one that opens on a wall of empty cards.
 */
export function sortRows(rows: MenuRow[], sort: string): MenuRow[] {
  const out = [...rows];
  switch (sort) {
    case "protein-desc": return out.sort((a, b) => (b.protein ?? -1) - (a.protein ?? -1));
    case "price-asc":    return out.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    case "kcal-asc":     return out.sort((a, b) => (a.kcal ?? Infinity) - (b.kcal ?? Infinity));
    default:             return out.sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
  }
}
