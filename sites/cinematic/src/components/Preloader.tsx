"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export const HERO_READY = "abbas:hero-ready";

export function Preloader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduce ? 150 : 1300;
    const t0 = performance.now();
    let heroReady = false;
    let fonts = false;
    const onHero = () => (heroReady = true);
    window.addEventListener(HERO_READY, onHero, { once: true });
    document.fonts?.ready.then(() => (fonts = true));
    window.__lenis?.stop();
    // fail-safe: never block longer than 4s
    const hard = setTimeout(() => (heroReady = fonts = true), 4000);
    const iv = setInterval(() => {
      const k = Math.min((performance.now() - t0) / min, 1);
      const ready = heroReady && fonts;
      setPct(Math.round((ready ? k : Math.min(k, 0.9)) * 100));
      if (k >= 1 && ready) {
        clearInterval(iv);
        setTimeout(() => {
          setDone(true);
          window.__lenis?.start();
        }, 200);
      }
    }, 80);
    return () => {
      clearInterval(iv);
      clearTimeout(hard);
      window.removeEventListener(HERO_READY, onHero);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/img/logo-badge.png" alt="Abbas Legendary Smoothies" className="w-40 md:w-52" />
          <div className="mt-10 h-px w-56 overflow-hidden bg-bone/15">
            <div className="h-full bg-flame transition-[width] duration-150" style={{ width: `${pct}%` }} />
          </div>
          <p className="mono mt-4 text-bone/60">
            Blending za frames · <span className="text-bone">{String(pct).padStart(3, "0")}</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
