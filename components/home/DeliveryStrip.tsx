import Link from "next/link";
import { Clock, MapPin, Truck } from "lucide-react";
import { BRAND, DELIVERY } from "@/lib/data";
import { SectionHead } from "@/components/Bits";

const STEPS = [
  { t: "Pick your food", d: "Browse the menu and choose your items and size, or pick a meal plan." },
  { t: "Message us", d: "Send the item names, size, quantity and delivery day on WhatsApp." },
  { t: "Share your address", d: "We deliver Monday to Saturday, free within 5 km of the kitchen." },
  { t: "We confirm & cook", d: "We confirm your order, time and total, then prepare it fresh." },
];

export default function DeliveryStrip() {
  return (
    <section className="stage-white section">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <SectionHead
              eyebrow="Delivery & ordering"
              title={
                <>
                  Fresh to your door,
                  <br />
                  six days a week.
                </>
              }
              blurb="No app, no account. You message us, we cook, we deliver."
            />

            <ul data-stagger className="mt-12 space-y-7">
              <li data-anim="fade-up" className="flex gap-4">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-semibold text-green">Delivery timings</p>
                  <div className="mt-2 space-y-1.5">
                    {DELIVERY.slots.map((s) => (
                      <p key={s.meal} className="flex max-w-xs items-baseline gap-2 text-[0.88rem] text-muted">
                        <span>{s.meal}</span>
                        <span className="leader" />
                        <span className="font-medium text-green">{s.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </li>

              <li data-anim="fade-up" className="flex gap-4">
                <Truck size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-semibold text-green">Delivery charge</p>
                  <p className="mt-2 max-w-xs text-[0.88rem] leading-relaxed text-muted">
                    Free within {DELIVERY.freeRadiusKm} km. Beyond that, ₹{DELIVERY.perExtraKm} for every
                    additional kilometre &mdash; so 8 km away is ₹30.
                  </p>
                </div>
              </li>

              <li data-anim="fade-up" className="flex gap-4">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-semibold text-green">Our kitchen</p>
                  <p className="mt-2 text-[0.88rem] text-muted">{BRAND.kitchen}</p>
                </div>
              </li>
            </ul>

            <Link href="/delivery/" className="btn btn-outline mt-11">
              Check your delivery charge
            </Link>
          </div>

          {/* ------------------------------------------------- the 4 steps */}
          <ol data-stagger className="grid content-start gap-px bg-green/10 sm:grid-cols-2 [&>*]:bg-white">
            {STEPS.map((s, i) => (
              <li key={s.t} data-anim="fade-up" className="p-7 sm:p-8">
                <span aria-hidden="true" className="numeral text-[2.6rem] leading-none text-gold-deep/75">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-[1.22rem] text-green">{s.t}</h3>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
