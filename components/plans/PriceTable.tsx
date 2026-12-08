import { DURATIONS, DURATION_META, PLANS, rupees, type Diet, type PlanId } from "@/lib/data";
import { Mark } from "@/components/Bits";

function Group({ ids, title, note }: { ids: PlanId[]; title: string; note: string }) {
  const plans = ids.map((id) => PLANS.find((p) => p.id === id)!);

  return (
    <div className="mt-10 first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="h3">{title}</h3>
        <p className="text-[0.72rem] uppercase tracking-[0.14em] text-muted">{note}</p>
      </div>

      <div className="hide-scrollbar scroll-cue mt-5 overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left">
          <caption className="sr-only">{title} prices by duration</caption>
          <thead>
            <tr className="border-b border-green/15">
              <th scope="col" className="py-4 pr-4 text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-muted">
                Plan
              </th>
              {DURATIONS.map((d) => (
                <th
                  key={d}
                  scope="col"
                  className={`px-3 py-4 text-center text-[0.64rem] font-semibold uppercase tracking-[0.14em] ${
                    DURATION_META[d].badge ? "text-green" : "text-muted"
                  }`}
                >
                  <span className="block">{DURATION_META[d].label}</span>
                  {DURATION_META[d].badge && (
                    <span className="mt-1.5 inline-block rounded-full bg-gold px-2 py-0.5 text-[0.52rem] font-bold tracking-[0.08em] text-green-deep">
                      {DURATION_META[d].badge}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {plans.flatMap((p) => {
              const rows: { diet: Diet | null; label: string }[] = p.dietApplies
                ? [{ diet: "veg", label: "Veg" }, { diet: "nonveg", label: "Non-veg" }]
                : [{ diet: null, label: "" }];

              return rows.map((r, ri) => (
                <tr key={`${p.id}-${r.label}`} className="border-b border-green/8 last:border-b-0">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    {ri === 0 && (
                      <span className="block font-serif text-[1.05rem] leading-snug text-green">{p.name}</span>
                    )}
                    {r.diet && (
                      <span className="mt-1 flex items-center gap-2 text-[0.78rem] text-muted">
                        <Mark diet={r.diet} />
                        {r.label}
                      </span>
                    )}
                    {!r.diet && (
                      <span className="mt-1 flex items-center gap-2 text-[0.78rem] text-muted">
                        <Mark diet="veg" />
                        Veg
                      </span>
                    )}
                  </th>

                  {DURATIONS.map((d) => {
                    const value = p.price[r.diet ?? "veg"][d];
                    const highlight = !!DURATION_META[d].badge;
                    return (
                      <td
                        key={d}
                        className={`px-3 py-4 text-center ${highlight ? "bg-gold/[0.07]" : ""}`}
                      >
                        <span className={`numeral text-[1.15rem] ${highlight ? "text-green" : "text-green/80"}`}>
                          {rupees(value)}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function PriceTable() {
  return (
    <div data-anim="fade-up">
      <Group
        ids={["breakfast", "lunch", "dinner"]}
        title="Single meal plans"
        note="One meal a day · total price for the whole plan"
      />
      <Group
        ids={["bld", "bl", "ld"]}
        title="Combo meal plans"
        note="Pick your meals and days · total price for the whole plan"
      />
    </div>
  );
}
