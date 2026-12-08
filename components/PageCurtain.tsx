"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

type Phase = "idle" | "in" | "out";

/**
 * Page transition. Internal link clicks are intercepted so the curtain closes
 * first, then the route changes, then it lifts — otherwise the new page
 * flashes before the curtain arrives.
 */
export default function PageCurtain() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef<string | null>(null);
  const first = useRef(true);

  const reduced = useCallback(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  /* ------------------------------------------- close before navigating */
  useEffect(() => {
    if (reduced()) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;

      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      if (a.hasAttribute("download")) return;
      const target = a.getAttribute("target");
      if (target && target !== "_self") return;

      const url = new URL(href, window.location.origin);
      if (url.pathname === window.location.pathname) return; // same page or anchor

      e.preventDefault();
      pending.current = href;
      setPhase("in");
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduced]);

  /* ------------------------------- navigate once the curtain has closed */
  useEffect(() => {
    if (phase !== "in") return;
    const go = setTimeout(() => {
      if (pending.current) {
        router.push(pending.current);
        pending.current = null;
      }
    }, 420);
    // never leave the curtain stuck if a route fails to resolve
    const bail = setTimeout(() => setPhase("idle"), 3000);
    return () => { clearTimeout(go); clearTimeout(bail); };
  }, [phase, router]);

  /* ----------------------------------------- lift once the page changed */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduced()) return;
    setPhase("out");
    const t = setTimeout(() => setPhase("idle"), 860);
    return () => clearTimeout(t);
  }, [pathname, reduced]);

  if (phase === "idle") return null;

  return (
    <div className={`curtain curtain-${phase}`} aria-hidden="true">
      <span className="curtain-mark">
        <Image src="/images/logo-320.webp" alt="" fill sizes="72px" className="object-cover" />
      </span>
    </div>
  );
}
