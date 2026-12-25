"use client";

import { useEffect, useRef } from "react";

/**
 * A slow field of drifting light, for the dark sections.
 *
 * This is the "background video" — generated in the browser rather than shipped
 * as a file. A looping clip would be megabytes, would band badly on a flat dark
 * green, and would visibly repeat; this never repeats, weighs nothing, and
 * carries no claim about the food, which a generated video of bowls would.
 *
 * Drawn at a deliberately tiny resolution (160x90) and scaled up by the browser.
 * The upscale IS the blur: it costs a few hundred pixels of fill per frame
 * instead of a few hundred thousand, so it is effectively free even on a phone.
 */
type Blob = { x: number; y: number; vx: number; vy: number; r: number; c: [number, number, number] };

const W = 160;
const H = 90;

/* Gold and two greens off the brand palette. Kept few and large — more, smaller
   blobs read as noise rather than light. */
const COLORS: [number, number, number][] = [
  [183, 152, 54],
  [47, 107, 69],
  [217, 193, 122],
  [29, 73, 46],
];

export default function LightField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const blobs: Blob[] = Array.from({ length: 5 }, (_, i) => ({
      x: rnd(0, W),
      y: rnd(0, H),
      vx: rnd(-0.055, 0.055),
      vy: rnd(-0.035, 0.035),
      r: rnd(38, 74),
      c: COLORS[i % COLORS.length],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        const [r, gr, bl] = b.c;
        g.addColorStop(0, `rgba(${r},${gr},${bl},0.5)`);
        g.addColorStop(1, `rgba(${r},${gr},${bl},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    /* Reduced motion still gets the texture — one frame, never animated. */
    if (reduced) {
      draw();
      return;
    }

    let onScreen = true;
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0.01 });
    io.observe(cv);

    let raf = 0;
    let odd = false;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!onScreen || document.hidden) return;
      /* Half rate. At this speed nobody can tell, and it halves the work. */
      odd = !odd;
      if (odd) return;

      for (const b of blobs) {
        b.x += b.vx;
        b.y += b.vy;
        // Turn at the edges rather than wrapping, which would pop.
        if (b.x < -b.r * 0.5 || b.x > W + b.r * 0.5) b.vx *= -1;
        if (b.y < -b.r * 0.5 || b.y > H + b.r * 0.5) b.vy *= -1;
      }
      draw();
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      width={W}
      height={H}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
