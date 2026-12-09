"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND } from "@/lib/data";
import { OrderProvider as CartProvider, useOrder as useCart } from "@/lib/cart";

export const useOrder = useCart;

/** Small reusable "Add +" button that pops when tapped. */
export function AddButton({
  id,
  name,
  price,
  className = "bg-ink text-cream",
  label = "Add +",
}: {
  id: string;
  name: string;
  price?: string;
  className?: string;
  label?: string;
}) {
  const o = useCart();
  const [pop, setPop] = useState(false);
  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      animate={pop ? { rotate: [0, -8, 8, 0] } : {}}
      onClick={() => {
        o.add({ id, name, price });
        setPop(true);
        setTimeout(() => setPop(false), 600);
      }}
      className={`btn !px-4 !py-2 !text-base ${className}`}
      aria-label={`Add ${name} to order`}
    >
      {pop ? "Added!" : label}
    </motion.button>
  );
}

/** +/- stepper once an item is in the order, otherwise an Add button. */
export function QtyControl({ id, name, invert = false }: { id: string; name: string; invert?: boolean }) {
  const o = useCart();
  const qty = o.lines.find((l) => l.id === id)?.qty ?? 0;
  if (qty === 0) return <AddButton id={id} name={name} className={invert ? "!border-cream bg-cream text-ink" : "bg-ink text-cream"} />;
  return (
    <div className={`flex items-center gap-1 rounded-[4px] border p-1 ${invert ? "border-cream text-cream" : "border-ink"}`}>
      <button onClick={() => o.setQty(id, qty - 1)} className="grid h-8 w-8 place-items-center font-black" aria-label={`Remove one ${name}`}>
        −
      </button>
      <span className="w-6 text-center font-bold tabular-nums">{qty}</span>
      <button onClick={() => o.setQty(id, qty + 1)} className="grid h-8 w-8 place-items-center font-black" aria-label={`Add one ${name}`}>
        +
      </button>
    </div>
  );
}

function Chrome() {
  const o = useCart();
  const [showFab, setShowFab] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setShowFab(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!o.isOpen) return;
    window.__lenis?.stop();
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && o.close();
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      window.__lenis?.start();
    };
  }, [o.isOpen, o]);

  const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapsQuery)}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `My Abbas order:\n${o.lines.map((l) => `${l.qty} × ${l.name}`).join("\n")}\n\nPickup at ${BRAND.address.street}, ${BRAND.address.city}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <>
      {/* floating order button with live count */}
      <AnimatePresence>
        {(showFab || o.count > 0) && !o.isOpen && (
          <motion.button
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 20 }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
            onClick={o.open}
            className="btn fixed bottom-4 right-4 z-40 bg-dragon text-cream md:bottom-6 md:right-6 md:text-xl"
          >
            <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-mango text-mango" aria-hidden />
            Order
            {o.count > 0 && (
              <motion.span key={o.count} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="grid h-7 min-w-7 place-items-center rounded-full bg-mango px-1 text-ink">
                {o.count}
              </motion.span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* added toast */}
      <AnimatePresence>
        {o.lastAdded && !o.isOpen && (
          <motion.button
            onClick={o.open}
            initial={{ y: 40, opacity: 0, rotate: -3 }}
            animate={{ y: 0, opacity: 1, rotate: -2 }}
            exit={{ y: 40, opacity: 0 }}
            className="sticker fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-pista px-5 py-2.5 md:bottom-8"
            role="status"
          >
            <span className="font-display text-lg">In za bag: {o.lastAdded}</span>
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-black uppercase text-cream">View</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* drawer */}
      <AnimatePresence>
        {o.isOpen && (
          <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close" className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={o.close} tabIndex={-1} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-title"
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute bottom-0 right-0 top-0 flex w-full max-w-md flex-col border-l-[3px] border-ink bg-cream"
              data-lenis-prevent
            >
              <div className="flex items-center justify-between bg-mango px-6 py-5">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest">Pickup · {BRAND.address.street}</p>
                  <h2 id="order-title" className="font-display text-4xl">
                    Your order
                  </h2>
                </div>
                <button ref={closeRef} onClick={o.close} aria-label="Close order" className="sticker-sm grid h-11 w-11 place-items-center rounded-full bg-cream text-2xl font-bold">
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {o.lines.length === 0 ? (
                  <div className="py-14 text-center">
                    <p className="font-display text-4xl">Empty bag, my friend.</p>
                    <p className="mt-2 font-semibold text-ink/70">Tap “Add +” on anything legendary.</p>
                    <a href="#menu" onClick={o.close} className="btn mt-6 bg-dragon text-cream">
                      See za menu
                    </a>
                  </div>
                ) : (
                  <ul className="grid gap-3">
                    {o.lines.map((l) => (
                      <li key={l.id} className="sticker-sm flex items-center justify-between gap-3 rounded-2xl bg-white p-3">
                        <div className="min-w-0">
                          <p className="font-display truncate text-xl">{l.name}</p>
                          <p className="text-xs font-bold text-ink/60">{l.price ?? "Price at za counter"}</p>
                        </div>
                        <QtyControl id={l.id} name={l.name} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="border-t-[3px] border-ink px-6 py-5">
                {o.lines.length > 0 && (
                  <div className="mb-4 grid grid-cols-2 gap-2">
                    <button onClick={copy} className="btn justify-center bg-cream !py-2">
                      {copied ? "Copied!" : "Copy order"}
                    </button>
                    <a href={dir} target="_blank" rel="noopener noreferrer" className="btn justify-center bg-ink !py-2 text-cream">
                      Directions
                    </a>
                  </div>
                )}
                <p className="mb-2 text-xs font-black uppercase tracking-widest text-ink/60">Delivery apps</p>
                <ul className="grid gap-2">
                  {BRAND.delivery.map((d) => (
                    <li key={d.name}>
                      {d.url ? (
                        <a href={d.url} target="_blank" rel="noopener noreferrer" className="btn w-full justify-between bg-mango">
                          {d.name} <span aria-hidden>→</span>
                        </a>
                      ) : (
                        <span className="flex w-full items-center justify-between rounded-full border-[3px] border-dashed border-ink/35 px-5 py-2.5 font-display text-lg text-ink/60">
                          {d.name}
                          <span className="font-sans text-xs font-bold uppercase tracking-wider">Link coming soon</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs font-semibold text-ink/60">Show zis at za counter or copy it into your delivery app.</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      {children}
      <Chrome />
    </CartProvider>
  );
}
