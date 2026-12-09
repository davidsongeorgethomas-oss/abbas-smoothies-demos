"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND } from "@/lib/data";
import { useOrder } from "@/lib/order";
import { getStatus, type Status } from "@/lib/status";

/* ------------------------------- Status pill ------------------------------- */

export function useStatus() {
  const [s, setS] = useState<Status | null>(null);
  useEffect(() => {
    setS(getStatus());
    const iv = setInterval(() => setS(getStatus()), 60_000);
    return () => clearInterval(iv);
  }, []);
  return s;
}

function StatusPill() {
  const s = useStatus();
  if (!s) return <span className="mono text-bone/60">London · ON</span>;
  return (
    <span className="mono flex items-center gap-2 text-bone/80">
      <span className={`h-1.5 w-1.5 rounded-full ${s.open ? "blink bg-[#3ddc84]" : "bg-flame"}`} />
      {s.short}
    </span>
  );
}

/* ----------------------------------- Nav ----------------------------------- */

const LINKS = [
  { href: "#top", n: "01", label: "Za Mix" },
  { href: "#lineup", n: "02", label: "Lineup" },
  { href: "#croffles", n: "03", label: "Croffles" },
  { href: "#menu", n: "04", label: "Menu" },
  { href: "#visit", n: "05", label: "Visit" },
];

export function Nav() {
  const order = useOrder();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setHidden(y > 200 && y > last.current && !open);
      last.current = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] ${hidden ? "-translate-y-full" : ""}`}
      >
        <nav aria-label="Main" className="mx-3 mt-3 flex items-center justify-between gap-4 rounded-full bg-[#16120e]/85 py-2 pl-4 pr-2 backdrop-blur-md md:mx-6 md:mt-4 md:pl-6">
          <a href="#top" className="shrink-0" aria-label="Abbas Legendary Smoothies, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/img/logo-white.png" alt="" className="h-10 w-auto md:h-12" width={780} height={675} />
          </a>
          <ul className="hidden items-center gap-7 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="mono group flex items-center gap-2 text-bone/70 transition-colors hover:text-bone">
                  <span className="link-u">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 md:gap-5">
            <span className="hidden sm:block">
              <StatusPill />
            </span>
            <button onClick={order.open} className="btn btn-flame !h-10 !px-4 md:!h-11 md:!px-5">
              Order
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] text-bone">{order.count}</span>
              <span className="sr-only"> items in your order</span>
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-bone/30 lg:hidden"
              aria-expanded={open}
              aria-controls="mnav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-px w-4 bg-bone transition ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-4 bg-bone transition ${open ? "top-1 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mnav"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-5 pb-28 pt-24 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="grid gap-1">
              {LINKS.map((l, i) => (
                <motion.li key={l.href} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.05 }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-bone/10 py-3">
                    <span className="display text-6xl">{l.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8">
              <StatusPill />
              <p className="mt-2 text-bone/60">
                {BRAND.address.street}, {BRAND.address.city}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------- Mobile bar -------------------------------- */

export function MobileBar() {
  const order = useOrder();
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapsQuery)}`;
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 rounded-full border border-bone/15 bg-ink/80 p-1 backdrop-blur-md md:hidden">
      <a href="#menu" className="mono grid h-11 place-items-center rounded-full text-bone">
        Menu
      </a>
      <a href={dir} target="_blank" rel="noopener noreferrer" className="mono grid h-11 place-items-center rounded-full text-bone">
        Directions
      </a>
      <button onClick={order.open} className="mono grid h-11 place-items-center rounded-full bg-flame font-semibold text-ink">
        Order {order.count > 0 ? `(${order.count})` : ""}
      </button>
    </div>
  );
}

/* ------------------------------ Toast on add ------------------------------- */

export function AddedToast() {
  const { lastAdded, open, isOpen } = useOrder();
  return (
    <AnimatePresence>
      {lastAdded && !isOpen && (
        <motion.button
          onClick={open}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-bone py-2 pl-4 pr-2 text-ink shadow-2xl md:bottom-8"
          role="status"
        >
          <span className="mono">Added · {lastAdded}</span>
          <span className="mono rounded-full bg-ink px-3 py-1.5 text-bone">View order</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* --------------------------------- Cursor ---------------------------------- */

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      setLabel(t ? (t.dataset.cursor ?? "") : null);
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  const active = label !== null;
  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] hidden mix-blend-difference [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={dot} className="absolute -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-white" />
      <div ref={ring} className="absolute">
        <div
          className={`mono -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full border border-white text-[9px] text-white transition-all duration-300 ${
            active ? (label ? "h-20 w-20 bg-white !text-black" : "h-12 w-12") : "h-8 w-8"
          }`}
        >
          {label}
        </div>
      </div>
    </div>
  );
}
