"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/data";

/**
 * Always-available ordering. Sits bottom-right so it never collides with the
 * order-review button, which lives bottom-left. Appears once the hero is past.
 */
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={BRAND.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp, ${BRAND.phone}`}
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-green py-4 pl-4 pr-4 text-cream shadow-[0_16px_40px_-14px_rgba(17,43,27,0.75)] transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:gap-2.5 hover:bg-gold hover:pr-6 hover:text-green-deep sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0"
      }`}
    >
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
        <MessageCircle size={19} />
        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-gold-light transition-colors group-hover:bg-green" />
      </span>
      <span className="max-w-0 whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.15em] opacity-0 transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[9rem] group-hover:opacity-100">
        Order now
      </span>
    </a>
  );
}
