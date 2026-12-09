"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { JarSVG } from "./JarSVG";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Late-created pins add page height; re-measure every trigger once they settle.
let refreshTimer = 0;
function scheduleRefresh() {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.sort(); // measure in page order, not creation order
    ScrollTrigger.refresh();
  }, 120);
}

const LINES = [
  "Blending za magic, my friend…",
  "Slicing za mango shunks…",
  "Hiding za sboons…",
];

export const LOADED_EVENT = "abbas:loaded";

export function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [line, setLine] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const min = reduce ? 200 : 1500;
    const t0 = performance.now();
    let raf = 0;
    let fontsReady = false;
    document.fonts?.ready.then(() => (fontsReady = true));
    window.__lenis?.stop();
    let lastSet = 0;

    const step = () => {
      const k = Math.min((performance.now() - t0) / min, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      const now = performance.now();
      if (now - lastSet > 90 || k >= 1) {
        lastSet = now;
        setPct(Math.round(eased * (fontsReady ? 100 : 92)));
      }
      if (k >= 1 && fontsReady) {
        setTimeout(() => {
          setDone(true);
          window.__lenis?.start();
          (window as Window & { __abbasLoaded?: boolean }).__abbasLoaded = true;
          window.dispatchEvent(new Event(LOADED_EVENT));
        }, 250);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const iv = setInterval(() => setLine((l) => (l + 1) % LINES.length), 900);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(iv);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-mango text-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
        >
          <div className="wobble">
            <JarSVG
              colors={["#E0157A", "#FFF3D6", "#FF8A00"]}
              fill={pct / 100}
              className="h-48 w-auto md:h-60"
              drips={false}
            />
          </div>
          <p className="font-display mt-6 text-6xl md:text-7xl">{pct}%</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={line}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              className="mt-2 text-lg font-semibold"
            >
              {LINES[line]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Run cb once the loader is gone and the main thread is idle. Returns a cleanup. */
export function afterLoadIdle(cb: () => void | (() => void)) {
  let cleanup: void | (() => void);
  let cancelled = false;
  let idleId = 0;
  const off = onLoaded(() => {
    const run = () => {
      if (!cancelled) {
        cleanup = cb();
        scheduleRefresh();
      }
    };
    const w = window as Window;
    if (typeof w.requestIdleCallback === "function")
      idleId = w.requestIdleCallback(run, { timeout: 1500 });
    else idleId = w.setTimeout(run, 300);
  });
  return () => {
    cancelled = true;
    off();
    const w = window as Window;
    if (typeof w.cancelIdleCallback === "function") w.cancelIdleCallback(idleId);
    clearTimeout(idleId);
    cleanup?.();
  };
}

export function onLoaded(cb: () => void) {
  if ((window as Window & { __abbasLoaded?: boolean }).__abbasLoaded) {
    cb();
    return () => {};
  }
  window.addEventListener(LOADED_EVENT, cb, { once: true });
  return () => window.removeEventListener(LOADED_EVENT, cb);
}
