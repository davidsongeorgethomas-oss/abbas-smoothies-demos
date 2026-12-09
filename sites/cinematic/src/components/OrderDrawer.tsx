"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND } from "@/lib/data";
import { useOrder } from "@/lib/order";

export function OrderDrawer() {
  const o = useOrder();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!o.isOpen) return;
    window.__lenis?.stop();
    closeBtn.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && o.close();
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      window.__lenis?.start();
    };
  }, [o.isOpen, o]);

  const text = () =>
    `My Abbas order:\n${o.lines.map((l) => `${l.qty} × ${l.name}`).join("\n")}\n\nPickup at ${BRAND.address.street}, ${BRAND.address.city}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapsQuery)}`;

  return (
    <AnimatePresence>
      {o.isOpen && (
        <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute inset-0 bg-ink/70 backdrop-blur-sm" aria-label="Close order" tabIndex={-1} onClick={o.close} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-h"
            className="absolute bottom-0 right-0 top-0 flex w-full max-w-md flex-col border-l border-bone/10 bg-coal"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-bone/10 px-6 py-5">
              <div>
                <p className="mono text-flame">Pickup · {BRAND.address.street}</p>
                <h2 id="order-h" className="display mt-1 text-4xl">
                  Your order
                </h2>
              </div>
              <button ref={closeBtn} onClick={o.close} className="grid h-11 w-11 place-items-center rounded-full border border-bone/25 text-xl" aria-label="Close order">
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {o.lines.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="serif text-4xl">Empty jar, my friend.</p>
                  <p className="mt-2 text-bone/60">Add something legendary from za menu.</p>
                  <a href="#menu" onClick={o.close} className="btn btn-ghost mt-6">
                    Browse menu
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-bone/10">
                  {o.lines.map((l) => (
                    <li key={l.id} className="flex items-center justify-between gap-4 py-4">
                      <div className="min-w-0">
                        <p className="truncate text-lg font-semibold">{l.name}</p>
                        <p className="mono text-bone/60">{l.price ?? "Price at counter"}</p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full border border-bone/20 p-1">
                        <button onClick={() => o.setQty(l.id, l.qty - 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-bone/10" aria-label={`Remove one ${l.name}`}>
                          −
                        </button>
                        <span className="mono w-6 text-center" aria-label="quantity">
                          {l.qty}
                        </span>
                        <button onClick={() => o.setQty(l.id, l.qty + 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-bone/10" aria-label={`Add one ${l.name}`}>
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-bone/10 px-6 py-5">
              {o.lines.length > 0 && (
                <div className="mb-4 grid grid-cols-2 gap-2">
                  <button onClick={copy} className="btn btn-ghost !h-11">
                    {copied ? "Copied" : "Copy order"}
                  </button>
                  <a href={dir} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !h-11">
                    Directions
                  </a>
                </div>
              )}
              <p className="mono mb-2 text-bone/60">Delivery</p>
              <div className="grid gap-2">
                {BRAND.delivery.map((d) =>
                  d.url ? (
                    <a key={d.name} href={d.url} target="_blank" rel="noopener noreferrer" className="btn btn-flame w-full !justify-between">
                      {d.name} <span aria-hidden>↗</span>
                    </a>
                  ) : (
                    <span key={d.name} className="mono flex h-11 items-center justify-between rounded-full border border-dashed border-bone/20 px-5 text-bone/60">
                      {d.name} <span>Link soon</span>
                    </span>
                  ),
                )}
              </div>
              <p className="mt-4 text-xs text-bone/60">Show zis order at za counter, or copy it into your delivery app. Prices confirmed in store.</p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
