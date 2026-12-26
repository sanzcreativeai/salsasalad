"use client";

import Link from "next/link";
import Image from "next/image";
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
        {/* The supplied logo is a circular badge with the brand name set
            inside it. At nav height that lettering would be about three
            pixels tall — unreadable, and the name would read twice beside
            the wordmark. So the badge's bowl is used as the mark and the
            name stays as live text, which also keeps it selectable and
            readable to a screen reader. */}
        <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Image
            src="/images/logo-mark-108.webp" alt="" aria-hidden="true"
            width={130} height={108} priority
            className="h-8 w-auto shrink-0 sm:h-9"
          />
          {/* nowrap: with the mark beside it, "Salsa Salad" broke onto two
              lines at 390px and doubled the header's height. */}
          <span className="t-headline-sm whitespace-nowrap text-olive">{BRAND.name}</span>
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
          <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer"
             aria-label="Order on WhatsApp" className="btn btn-primary">
            <MessageCircle size={18} aria-hidden="true" />
            {/* On a 360px phone the mark, the wordmark, this label and the
                menu button together overran the row by 23px. Below 400px the
                button is the icon alone; its name is carried by aria-label. */}
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="hidden min-[400px]:inline sm:hidden">Order</span>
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
