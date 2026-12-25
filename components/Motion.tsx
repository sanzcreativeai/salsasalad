"use client";

import { useEffect } from "react";

/**
 * The whole motion system, which is now one idea.
 *
 * The previous version ran GSAP, ScrollTrigger, Lenis and three.js to drive
 * a bowl-assembly sequence, a looping hero cross-dissolve, drifting
 * medallions and a WebGL scene. The client's design system rules all of that
 * out: "Nothing loops, bounces, or animates purely for decoration."
 *
 * What is left is a single entrance fade, which is purposeful rather than
 * decorative: it tells you a section has arrived. Everything else — hovers,
 * accordions, the order drawer — is a CSS transition on the element itself,
 * at the durations the spec gives (150ms state change, 240ms surfaces).
 *
 * IntersectionObserver, not a scroll listener: it costs nothing when nothing
 * is entering the viewport, and it needs no library.
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const show = (el: Element) => el.classList.add("is-in");

    if (reduced.matches) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          // A group can stagger its children by index without any JS timeline.
          const delay = Number(el.dataset.revealDelay ?? 0);
          if (delay) window.setTimeout(() => show(el), delay);
          else show(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const watch = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));

    watch();

    // Client-rendered lists (the filtered menu grid) add nodes after mount.
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
