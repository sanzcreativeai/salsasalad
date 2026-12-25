"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * First-visit curtain. The gold ring draws around the mark, the wordmark
 * settles, then the panel splits away. Runs once per session, is skipped
 * entirely under prefers-reduced-motion, and never blocks for more than ~1.3s.
 */
export default function Preloader() {
  const [state, setState] = useState<"hidden" | "in" | "out">("hidden");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("ss-intro") === "1"; } catch { seen = false; }
    if (reduced || seen) return;

    try { sessionStorage.setItem("ss-intro", "1"); } catch {}

    document.documentElement.classList.add("intro-lock");
    setState("in");

    const t1 = setTimeout(() => setState("out"), 1250);
    const t2 = setTimeout(() => {
      document.documentElement.classList.remove("intro-lock");
      setState("hidden");
      // Scroll was locked while this ran, so every scroll position the motion
      // layer measured is wrong until it re-measures.
      window.dispatchEvent(new Event("ss:intro-done"));
    }, 2150);

    return () => {
      clearTimeout(t1); clearTimeout(t2);
      document.documentElement.classList.remove("intro-lock");
    };
  }, []);

  if (state === "hidden") return null;

  return (
    <div ref={root} className={`intro ${state === "out" ? "intro-out" : ""}`} aria-hidden="true">
      <div className="intro-panel intro-panel-t" />
      <div className="intro-panel intro-panel-b" />

      <div className="intro-core">
        <svg viewBox="0 0 200 200" className="intro-ring">
          <circle cx="100" cy="100" r="86" fill="none" stroke="#D9C17A" strokeOpacity=".3" strokeWidth="1" />
          <circle
            cx="100" cy="100" r="86" fill="none"
            stroke="#D9C17A" strokeWidth="1.6" strokeLinecap="round"
            pathLength={100} className="intro-arc"
          />
        </svg>
        <span className="intro-mark">
          <Image src="/images/logo-320.webp" alt="" fill sizes="110px" className="object-cover" priority />
        </span>
        <p className="intro-word">SALSA SALAD</p>
      </div>
    </div>
  );
}
