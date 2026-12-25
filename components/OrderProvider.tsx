"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { BRAND, rupees } from "@/lib/data";
import { composeOrderMessage, linesTotal, waLink, type OrderLine } from "@/lib/whatsapp";

type Ctx = {
  lines: OrderLine[];
  count: number;
  add: (line: Omit<OrderLine, "qty"> & { qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: () => void;
  /** Opens the review panel pre-loaded with a message that isn't a line order. */
  review: (message: string, heading?: string) => void;
};

const OrderCtx = createContext<Ctx | null>(null);

export function useOrder() {
  const ctx = useContext(OrderCtx);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [custom, setCustom] = useState<string | null>(null);
  const [heading, setHeading] = useState("Your order");
  const [flash, setFlash] = useState(0);

  const add: Ctx["add"] = useCallback((line) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.key === line.key);
      if (i > -1) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + (line.qty ?? 1) };
        return next;
      }
      return [...prev, { ...line, qty: line.qty ?? 1 }];
    });
    setFlash((n) => n + 1);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => setLines((p) => p.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const open = useCallback(() => {
    setCustom(null);
    setHeading("Your order");
    setIsOpen(true);
  }, []);

  const review = useCallback((message: string, h = "Your meal plan") => {
    setCustom(message);
    setHeading(h);
    setDraft(message);
    setIsOpen(true);
  }, []);

  // Keep the editable draft in step with the lines while the panel is open.
  useEffect(() => {
    if (isOpen && custom === null) setDraft(composeOrderMessage(lines));
  }, [isOpen, custom, lines]);

  // Escape closes; body scroll locks while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);
  const { total, complete } = useMemo(() => linesTotal(lines), [lines]);

  const value = useMemo<Ctx>(
    () => ({ lines, count, add, setQty, remove, clear, open, review }),
    [lines, count, add, setQty, remove, clear, open, review],
  );

  const showLines = custom === null;
  const canSend = draft.trim().length > 0;

  return (
    <OrderCtx.Provider value={value}>
      {children}

      {/* Floating order button — only once something is in the order */}
      {count > 0 && (
        <button
          onClick={open}
          key={flash}
          className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full bg-olive px-5 py-3.5 text-white shadow-[0_14px_34px_-14px_rgba(17,43,27,0.7)] transition hover:bg-terracotta hover:text-[color:var(--color-olive-hover)] sm:bottom-7 sm:left-7"
          aria-label={`Review your order, ${count} item${count === 1 ? "" : "s"}`}
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-terracotta text-[0.7rem] font-bold text-[color:var(--color-olive-hover)]">
            {count}
          </span>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em]">Review order</span>
        </button>
      )}

      {/* Review panel */}
      <div
        className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-[color:var(--color-olive-hover)]/55 backdrop-blur-[2px] transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={heading}
          className={`border-l border-warmgrey bg-surface absolute right-0 top-0 flex h-full w-full max-w-[30rem] flex-col transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <header className="flex items-center justify-between border-b border-olive/10 px-6 py-5">
            <div>
              <p className="eyebrow">Step 1 of 2</p>
              <h2 className="h3 mt-1">{heading}</h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-olive/15 text-olive transition hover:bg-olive hover:text-white"
              aria-label="Close"
            >
              <X size={17} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {showLines && lines.length === 0 && (
              <p className="body">Nothing added yet. Browse the menu and add what you'd like.</p>
            )}

            {showLines && lines.length > 0 && (
              <ul className="mb-7 space-y-3">
                {lines.map((l) => (
                  <li key={l.key} className="card flex items-start gap-3 p-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-snug text-olive">{l.name}</p>
                      <p className="mt-0.5 text-[0.78rem] text-subtle">
                        {[l.size, l.day].filter(Boolean).join(" · ")}
                        {l.unitPrice != null && <> · {rupees(l.unitPrice)} each</>}
                      </p>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <button
                          onClick={() => setQty(l.key, l.qty - 1)}
                          className="grid h-7 w-7 place-items-center rounded border border-olive/15 text-olive transition hover:bg-olive hover:text-white"
                          aria-label={`Fewer ${l.name}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold tabular-nums">{l.qty}</span>
                        <button
                          onClick={() => setQty(l.key, l.qty + 1)}
                          className="grid h-7 w-7 place-items-center rounded border border-olive/15 text-olive transition hover:bg-olive hover:text-white"
                          aria-label={`More ${l.name}`}
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => remove(l.key)}
                          className="ml-1 grid h-7 w-7 place-items-center rounded text-subtle transition hover:text-nonveg"
                          aria-label={`Remove ${l.name}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    {l.unitPrice != null && (
                      <span className="numeral text-lg text-olive">{rupees(l.unitPrice * l.qty)}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {showLines && lines.length > 0 && (
              <div className="mb-7 flex items-baseline justify-between border-t border-olive/12 pt-4">
                <span className="eyebrow">Items total</span>
                <span className="numeral text-2xl text-olive">{rupees(total)}</span>
              </div>
            )}
            {showLines && lines.length > 0 && !complete && (
              <p className="-mt-5 mb-6 text-[0.78rem] text-subtle">
                Some items are not priced yet — {BRAND.founder} will confirm those with you.
              </p>
            )}

            {(!showLines || lines.length > 0) && (
              <>
                <label htmlFor="order-message" className="eyebrow mb-2 block">
                  Step 2 — check your message
                </label>
                <textarea
                  id="order-message"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={12}
                  className="w-full resize-y rounded-sm border border-olive/15 bg-white p-4 font-sans text-[0.86rem] leading-relaxed text-charcoal outline-none transition focus:border-warmgrey"
                />
                <p className="mt-2.5 text-[0.78rem] leading-relaxed text-subtle">
                  Edit anything above — add your address, change the day. It opens in WhatsApp ready to send.
                  Your order is confirmed once {BRAND.founder} replies.
                </p>
              </>
            )}
          </div>

          <footer className="border-t border-warmgrey px-6 py-5">
            {/* An anchor with no href is not a link — it is an element that
                looks like one, which both crawlers and screen readers get
                wrong. With nothing in the order this is a disabled button,
                which is what it actually is; it becomes a real link only when
                there is something to send. */}
            {canSend ? (
              <a
                href={waLink(draft)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="btn btn-primary w-full"
              >
                Send on WhatsApp
              </a>
            ) : (
              <button type="button" disabled className="btn btn-primary w-full opacity-40">
                Send on WhatsApp
              </button>
            )}
            {showLines && lines.length > 0 && (
              <button
                onClick={clear}
                className="mt-3 w-full text-[0.74rem] uppercase tracking-[0.16em] text-subtle transition hover:text-nonveg"
              >
                Clear order
              </button>
            )}
          </footer>
        </aside>
      </div>
    </OrderCtx.Provider>
  );
}
