"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageCircle, Menu as MenuIcon, X } from "lucide-react";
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
  const [open, setOpen] = useState(false);

  // Close the panel on navigation, and stop the page scrolling behind it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 border-b border-warmgrey bg-surface">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="t-headline-sm text-olive">
          {BRAND.name}
        </Link>

        {/* Desktop navigation. Their design shows all seven links inline;
            below 1024px there is not room, so it collapses. */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={
                isActive(l.href)
                  ? "t-label text-olive underline decoration-2 underline-offset-8"
                  : "t-label text-charcoal transition-colors duration-150 ease-out hover:text-olive"
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <MessageCircle size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">Order</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded border border-warmgrey text-charcoal lg:hidden"
          >
            {open ? <MenuIcon size={20} aria-hidden="true" style={{ display: "none" }} /> : null}
            {open ? <X size={20} aria-hidden="true" /> : <MenuIcon size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main navigation"
          className="border-t border-warmgrey bg-surface lg:hidden"
        >
          <ul className="shell flex flex-col py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`block min-h-11 py-3 t-label-lg ${
                    isActive(l.href) ? "text-olive" : "text-charcoal"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
