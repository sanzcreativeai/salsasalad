"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/lib/data";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/story/", label: "Our Story" },
  { href: "/menu/", label: "Menu" },
  { href: "/plans/", label: "Meal Plans" },
  { href: "/delivery/", label: "Delivery" },
  { href: "/dietitian/", label: "Dietitian" },
  { href: "/contact/", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The home hero is a dark stage, so the nav starts light there only.
  const overDark = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-green focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "glass-nav py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3">
            <span
              className={`relative block overflow-hidden rounded-[9px] transition-all duration-500 ${
                scrolled ? "h-10 w-10" : "h-12 w-12"
              }`}
            >
              <Image src="/images/logo-320.webp" alt="" fill sizes="48px" className="object-cover" priority />
            </span>
            <span className="leading-none">
              <span
                className={`block font-serif text-[1.02rem] font-semibold tracking-[0.07em] transition-colors duration-500 ${
                  overDark ? "text-cream" : "text-green"
                }`}
              >
                SALSA SALAD
              </span>
              <span
                className={`mt-1 block text-[0.56rem] font-semibold uppercase tracking-[0.3em] transition-colors duration-500 ${
                  overDark ? "text-gold-light" : "text-gold-deep"
                }`}
              >
                Fresh · Bold · Healing
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {LINKS.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-[0.78rem] font-medium tracking-[0.03em] transition-colors duration-300 ${
                  overDark ? "text-cream/85 hover:text-gold-light" : "text-green/80 hover:text-gold-deep"
                } ${isActive(l.href) ? (overDark ? "!text-gold-light" : "!text-gold-deep") : ""}`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                    isActive(l.href) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-sm hidden sm:inline-flex ${overDark ? "btn-outline-light" : "btn-solid"}`}
            >
              Order on WhatsApp
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full border transition lg:hidden ${
                overDark ? "border-cream/30 text-cream" : "border-green/20 text-green"
              }`}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-green-deep/50 transition-opacity duration-400 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`glass-dark absolute right-0 top-0 flex h-full w-full max-w-sm flex-col text-cream transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5">
            <span className="eyebrow eyebrow-light">Menu</span>
            <button
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 transition hover:bg-cream hover:text-green"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Mobile">
            {LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`font-serif text-[1.85rem] leading-[1.9] transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                } ${isActive(l.href) ? "text-gold-light" : "text-cream hover:text-gold-light"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="px-6 pb-8">
            <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">
              Order on WhatsApp
            </a>
            <p className="mt-4 text-center text-[0.72rem] text-cream/70">{BRAND.phone}</p>
          </div>
        </div>
      </div>
    </>
  );
}
