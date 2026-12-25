"use client";

import { useEffect, useRef } from "react";

/**
 * Editorial ticker. Drifts slowly on its own and is pushed along by scroll
 * velocity, so it feels connected to the page rather than merely looping.
 */
export default function Marquee({
  items,
  light = false,
}: {
  items: string[];
  light?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0;
    let vel = 0;
    let last = window.scrollY;
    let raf = 0;
    const half = () => el.scrollWidth / 2;

    const onScroll = () => {
      const now = window.scrollY;
      vel += (now - last) * 0.35;
      last = now;
    };

    const tick = () => {
      vel *= 0.92;
      x -= 0.42 + vel * 0.06;
      const h = half();
      if (h > 0) {
        if (x <= -h) x += h;
        if (x > 0) x -= h;
      }
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {items.map((t, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span
            className={`whitespace-nowrap font-serif text-[clamp(1.5rem,3.1vw,2.6rem)] leading-none ${
              light ? "text-cream" : "text-green"
            }`}
          >
            {t}
          </span>
          <span
            className={`mx-[clamp(1.1rem,2.6vw,2.4rem)] inline-block h-[7px] w-[7px] shrink-0 rotate-45 ${
              light ? "bg-gold-light" : "bg-gold"
            }`}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden border-y py-6 sm:py-8 ${light ? "border-cream/15" : "border-green/12"}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
