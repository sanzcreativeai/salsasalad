"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import FloatingDishes from "@/components/FloatingDishes";

/**
 * Chooses how the hero's dishes are drawn.
 *
 * The CSS version renders immediately and is what most visitors keep. If the
 * WebGL scene decides it can run, it loads in the background and reports back,
 * and only then does the CSS layer fade out — so there is never a frame with
 * no dishes, and never a frame with two sets of them.
 */
const DishScene = dynamic(() => import("@/components/DishScene"), { ssr: false });

export default function HeroDishes() {
  const [webgl, setWebgl] = useState(false);
  const onReady = useCallback((ok: boolean) => setWebgl(ok), []);

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ opacity: webgl ? 0 : 1, transition: "opacity 0.9s ease" }}
      >
        <FloatingDishes set="hero" />
      </div>
      <DishScene onReady={onReady} />
    </>
  );
}
