import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, rupees, singleItemPrice } from "@/lib/data";
import { DietTag, DishPhoto } from "@/components/Bits";
import AddToOrder from "@/components/AddToOrder";

/** The four dishes whose own photographs the kitchen has supplied. */
const PICKS = [
  { cat: "veg-bowls", id: "grilled-paneer" },
  { cat: "non-veg-bowls", id: "chicken-tikka" },
  { cat: "breakfast", id: "tiramisu-chia" },
  { cat: "wraps", id: "paneer-tikka" },
] as const;

export default function Favourites() {
  const picks = PICKS.map(({ cat, id }) => {
    const category = CATEGORIES.find((c) => c.id === cat)!;
    const item = category.items.find((i) => i.id === id)!;
    const price = item.sizes ? item.sizes[0].price : singleItemPrice(cat, item);
    const macros = item.macros ?? item.sizes?.[0].macros ?? null;
    return { category, item, price, macros };
  });

  return (
    <section className="border-b border-warmgrey">
      <div className="shell py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div data-reveal>
            <h2 className="t-headline text-charcoal">Signature favourites</h2>
            <p className="t-body mt-2 max-w-2xl text-subtle">
              Prepared fresh each morning in our Karapakkam kitchen, with calories and protein listed on every box.
            </p>
          </div>
          <Link href="/menu/" className="t-label inline-flex items-center gap-1.5 text-olive underline underline-offset-4">
            View full menu <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map(({ category, item, price, macros }, i) => (
            <article
              key={item.id}
              data-reveal
              data-reveal-delay={i * 60}
              className="card card-hover flex flex-col justify-between overflow-hidden"
            >
              <DishPhoto src={item.image} alt={`${item.name} from Salsa Salad`} />
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <DietTag diet={item.diet} />
                    <span className="t-label-sm text-subtle">{item.day}</span>
                  </div>
                  <h3 className="t-title text-charcoal">{item.name}</h3>
                  {macros && (
                    <p className="t-label-sm mt-2 tabular-nums text-subtle">
                      {item.volume ?? item.sizes?.[0].label} • {macros.kcal} kcal • {macros.protein}g protein
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-warmgrey pt-3">
                  <span className="t-title tabular-nums text-olive">{price ? rupees(price) : "Price TBC"}</span>
                  <AddToOrder categoryId={category.id} itemId={item.id} compact />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
