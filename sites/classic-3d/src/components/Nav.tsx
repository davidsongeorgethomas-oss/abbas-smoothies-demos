"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";
import { useOrder } from "./OrderSheet";

const LINKS = [
  { href: "#story", label: "Meet Abbas" },
  { href: "#signatures", label: "Favourites" },
  { href: "#shakes", label: "Shakes" },
  { href: "#croffles", label: "Croffles" },
  { href: "#menu", label: "Menu" },
  { href: "#visit", label: "Visit" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const order = useOrder();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 md:px-5 ${
          scrolled ? "sticker-sm bg-cream/95 backdrop-blur" : "bg-transparent"
        }`}
      >
        <a href="#top" className="shrink-0">
          <Logo className="h-12 w-auto md:h-14" />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-sm font-bold uppercase tracking-wide transition hover:bg-ink hover:text-cream"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={order.open} className="btn hidden bg-dragon !py-2 text-cream sm:inline-flex">
            Order now
          </button>
          <button
            className="sticker-sm grid h-11 w-11 place-items-center rounded-full bg-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[3px] w-5 rounded bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[3px] w-5 rounded bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="sticker mx-auto mt-3 max-w-7xl rounded-3xl bg-cream p-4 lg:hidden"
          >
            <ul className="grid gap-1">
              {LINKS.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display block rounded-2xl px-4 py-3 text-3xl hover:bg-mango"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <button
              onClick={() => {
                setOpen(false);
                order.open();
              }}
              className="btn mt-3 w-full justify-center bg-dragon text-cream"
            >
              Order now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
