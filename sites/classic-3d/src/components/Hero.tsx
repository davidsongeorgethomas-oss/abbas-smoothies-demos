"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FLAVOURS } from "@/lib/data";
import { detectQuality, heroStore, type Quality } from "@/lib/store";
import { useOrder } from "./OrderSheet";
import { onLoaded } from "./Loader";
import { scrollToY } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

const N = FLAVOURS.length;
// Each flavour holds still for a while, then transitions through the middle of its segment.
function plateau(raw: number) {
  const i = Math.min(Math.floor(raw), N - 2);
  const t = raw - i;
  const k = Math.min(Math.max((t - 0.3) / 0.4, 0), 1);
  return i + k;
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [quality, setQuality] = useState<Quality | null>(null);
  const [ready, setReady] = useState(false);
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const order = useOrder();
  // Phones: show the illustrated jar first, upgrade to live 3D on first interaction.
  const [wantsGL, setWantsGL] = useState(false);
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    const q = detectQuality();
    setQuality(q);
    if (q === "high") setWantsGL(true);
    if (q === "low") {
      const evs = ["pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
      const go = () => {
        setWantsGL(true);
        evs.forEach((e) => window.removeEventListener(e, go));
      };
      evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
      return () => evs.forEach((e) => window.removeEventListener(e, go));
    }
  }, []);

  useEffect(() => onLoaded(() => setReady(true)), []);

  useEffect(() => {
    const el = section.current;
    const st = stage.current;
    if (!el || !st) return;
    const bg = gsap.utils.interpolate(FLAVOURS.map((f) => f.bg));
    const deep = gsap.utils.interpolate(FLAVOURS.map((f) => f.bgDeep));
    let last = -1;
    const trig = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = plateau(self.progress * (N - 1));
        heroStore.progress = p;
        const n = p / (N - 1);
        st.style.setProperty("--bg", bg(n));
        st.style.setProperty("--bg-deep", deep(n));
        const r = Math.round(p);
        if (r !== last) {
          last = r;
          setIdx(r);
        }
        setStarted(self.progress > 0.02);
      },
    });
    return () => trig.kill();
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    scrollToY(el.offsetTop + (total * i) / (N - 1));
  };

  const f = FLAVOURS[idx];

  return (
    <section ref={section} id="top" className="relative h-[420svh]" aria-label="Flavours">
      <div
        ref={stage}
        className="grain sticky top-0 h-svh overflow-hidden"
        style={
          {
            "--bg": FLAVOURS[0].bg,
            "--bg-deep": FLAVOURS[0].bgDeep,
            background: "var(--bg)",
          } as React.CSSProperties
        }
      >
        {/* giant word behind the jar */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-[34svh] md:pb-[6svh]" aria-hidden>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={f.word}
              className="font-display flex whitespace-nowrap text-white"
              style={{ fontSize: f.word.length > 7 ? "clamp(4rem, 17vw, 17rem)" : "clamp(5rem, 24vw, 22rem)" }}
              initial={{ x: "35%", opacity: 0 }}
              animate={{ x: "0%", opacity: 1 }}
              exit={{ x: "-35%", opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {f.word}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3D */}
        {quality && quality !== "none" && ready && wantsGL && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${glReady ? "opacity-100" : "opacity-0"}`}>
            <HeroScene quality={quality} intro={quality === "high"} onReady={() => setGlReady(true)} />
          </div>
        )}
        {quality !== null && !glReady && (
          <div className="absolute inset-0 flex items-center justify-center pb-[34svh] md:pb-[6svh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.jar} alt={f.name} className="h-[36svh] w-auto drop-shadow-[0_24px_30px_rgba(22,18,14,0.25)] md:h-[56svh]" fetchPriority="high" />
          </div>
        )}

        {/* copy */}
        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl flex-col gap-5 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-8 md:pb-12">
          <div className="max-w-xl" style={{ color: f.ink }}>
            <h1 className="sr-only">Abbas&apos; Smoothies: legendary smoozies, shakes and croffles in downtown London, Ontario</h1>
            <p className="sticker-sm mb-3 inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
              <span className="md:hidden">Legendary smoozies</span>
              <span className="hidden md:inline">Every community deserves legendary smoozies</span>
            </p>
            <AnimatePresence mode="wait">
              <motion.div key={f.key} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.35 }}>
                <p className="font-display text-[2.6rem] leading-[0.95] md:text-7xl">{f.title}</p>
                <p className="mt-3 max-w-md text-base font-semibold opacity-80 md:text-lg">
                  <span className="font-black opacity-100">{f.name}.</span> {f.sub}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex gap-2" role="group" aria-label="Jump to flavour">
              {FLAVOURS.map((fl, i) => (
                <button
                  key={fl.key}
                  onClick={() => goTo(i)}
                  aria-label={`Show ${fl.word.toLowerCase()}`}
                  aria-pressed={i === idx}
                  className={`sticker-sm h-9 rounded-full transition-all duration-300 ${i === idx ? "w-24 bg-cream" : "w-9"}`}
                  style={{ backgroundColor: i === idx ? undefined : fl.bg }}
                >
                  {i === idx && <span className="text-[11px] font-black uppercase tracking-wider text-ink">{fl.key === "bistachio" ? "bistachio" : fl.key}</span>}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <a href="#menu" className="btn whitespace-nowrap bg-cream text-ink">
                See za menu
              </a>
              <button
                className="btn whitespace-nowrap bg-ink text-cream"
                onClick={() => {
                  order.add({ id: `hero:${f.key}`, name: f.name });
                  order.open();
                }}
              >
                <span className="md:hidden">Add to order</span>
                <span className="hidden md:inline">Add {f.name}</span>
              </button>
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div
          className={`pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-center transition-opacity duration-500 md:block ${started ? "opacity-0" : "opacity-100"}`}
          aria-hidden
        >
          <p className="font-display text-lg text-ink/80">Scroll, my friend</p>
          <div className="mx-auto mt-1 h-8 w-5 rounded-full border-[3px] border-ink/70 p-1">
            <div className="mx-auto h-2 w-1.5 animate-bounce rounded-full bg-ink/70" />
          </div>
        </div>
      </div>
    </section>
  );
}
