"use client";

import { useState } from "react";
import { DELIVERY, deliveryCharge, rupees } from "@/lib/data";

export default function DeliveryCalculator() {
  const [km, setKm] = useState(8);
  const charge = deliveryCharge(km);
  const free = charge === 0;
  const extra = Math.max(0, Math.ceil(km - DELIVERY.freeRadiusKm));

  return (
    <div className="keyline keyline-inset rounded-[3px] bg-white p-7 sm:p-9">
      <p className="eyebrow">Delivery charge</p>
      <h3 className="h3 mt-4">How far are you from our OMR kitchen?</h3>

      <div className="mt-8">
        <label htmlFor="km" className="flex items-baseline justify-between gap-4">
          <span className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-subtle">
            Distance
          </span>
          <span className="numeral text-[1.5rem] text-olive">
            {km}
            <span className="text-[0.5em] font-semibold"> km</span>
          </span>
        </label>

        <input
          id="km"
          type="range"
          min={1}
          max={25}
          step={1}
          value={km}
          onChange={(e) => setKm(Number(e.target.value))}
          className="mt-4 w-full accent-[#B79836]"
          aria-describedby="km-result"
        />

        <div className="mt-1.5 flex justify-between text-[0.66rem] text-subtle">
          <span>1 km</span>
          <span>{DELIVERY.freeRadiusKm} km — free up to here</span>
          <span>25 km</span>
        </div>
      </div>

      <div id="km-result" aria-live="polite" className="mt-9 border-t border-olive/12 pt-7">
        <span className="numeral block text-[3rem] leading-none text-olive">
          {free ? "Free" : rupees(charge)}
        </span>
        <p className="mt-4 max-w-sm text-[0.86rem] leading-relaxed text-subtle">
          {free ? (
            <>
              You&rsquo;re within {DELIVERY.freeRadiusKm} km of our kitchen, so delivery is included in the
              price.
            </>
          ) : (
            <>
              {extra} km beyond the free {DELIVERY.freeRadiusKm} km × ₹{DELIVERY.perExtraKm} per km. Added
              to your order total.
            </>
          )}
        </p>
      </div>

      <p className="mt-7 text-[0.74rem] leading-relaxed text-subtle">
        An estimate based on the distance you choose. We&rsquo;ll confirm the exact charge for your address
        when you message us.
      </p>
    </div>
  );
}
