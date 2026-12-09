"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MIX_CHAPTERS } from "@/lib/data";
import { useOrder } from "@/lib/order";
import { JarFillStage } from "./JarFillStage";
import { HERO_READY } from "./Preloader";

const chapterAt = (f: number) => Math.max(0, MIX_CHAPTERS.findIndex((c) => f >= c.from && f <= c.to));

// Each chapter takes the real colour of the layer being poured.
const LOOK = [
  { bg: "#FF6B2C", ink: "#16120e", word: "Za Abbas Mix" },
  { bg: "#FFA51F", ink: "#16120e", word: "Mango chunks" },
  { bg: "#FFD24A", ink: "#16120e", word: "Creamy mango" },
  { bg: "#FF8DB8", ink: "#16120e", word: "Creamy strawberry" },
  { bg: "#E8203E", ink: "#FFF6E6", word: "Sour strawberry" },
  { bg: "#FF5FB0", ink: "#16120e", word: "Enjoy my friends" },
];

// Jar gauge layers, bottom to top (chapters 1–4), with their share of the jar.
const LAYERS = [
  { ch: 1, color: "#FF9A00", h: 32, label: "Mango chunks" },
  { ch: 2, color: "#FFD24A", h: 24, label: "Creamy mango" },
  { ch: 3, color: "#FF8DB8", h: 20, label: "Creamy strawberry" },
  { ch: 4, color: "#E8203E", h: 18, label: "Sour strawberry" },
];

/* --------------------------- pouring colour backdrop --------------------------- */

function Pour({ ch }: { ch: number }) {
  const [stack, setStack] = useState([{ k: 0, c: LOOK[0].bg, first: true }]);
  const n = useRef(0);
  useEffect(() => {
    setStack((s) => {
      if (s[s.length - 1].c === LOOK[ch].bg) return s;
      n.current += 1;
      return [...s.slice(-1), { k: n.current, c: LOOK[ch].bg, first: false }];
    });
  }, [ch]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {stack.map((l) => (
        <motion.div
          key={l.k}
          className="absolute inset-0"
          initial={{ y: l.first ? "0%" : "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          style={{ background: l.c }}
        >
          {/* liquid edge */}
          {!l.first && (
            <svg className="absolute -top-[46px] left-0 h-[48px] w-[200%] animate-[ticker_3.5s_linear_infinite]" viewBox="0 0 1200 48" preserveAspectRatio="none">
              <path d="M0 24 Q75 0 150 24 T300 24 T450 24 T600 24 T750 24 T900 24 T1050 24 T1200 24 V48 H0Z" fill={l.c} />
            </svg>
          )}
        </motion.div>
      ))}

      {/* giant layer name running behind the footage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={ch}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          style={{ color: LOOK[ch].ink }}
        >
          <div className="display flex w-max animate-[ticker_26s_linear_infinite] gap-[0.3em] whitespace-nowrap text-[30vw] opacity-[0.13] md:text-[19vw]">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>{LOOK[ch].word} ·</span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* rising bubbles */}
      {Array.from({ length: 16 }).map((_, i) => (
        <span
          key={i}
          className="bubble absolute bottom-0 rounded-full border-2 border-white/60 bg-white/15"
          style={{
            left: `${(i * 61) % 100}%`,
            width: 10 + ((i * 7) % 26),
            height: 10 + ((i * 7) % 26),
            animationDelay: `${(i * 0.73) % 7}s`,
            animationDuration: `${7 + ((i * 3) % 6)}s`,
          }}
        />
      ))}
    </div>
  );
}

/* --------------------------------- jar gauge --------------------------------- */

function Gauge({ fills, ch }: { fills: React.RefObject<(HTMLDivElement | null)[]>; ch: number }) {
  const ink = LOOK[ch].ink;
  return (
    <div className="absolute right-[4vw] top-1/2 z-10 hidden -translate-y-1/2 items-center gap-4 lg:flex" aria-hidden>
      {/* labels */}
      <ol className="flex h-[46svh] flex-col-reverse justify-start gap-0 text-right" style={{ color: ink }}>
        {LAYERS.map((l) => (
          <li key={l.ch} className="mono flex items-center justify-end gap-2 transition-opacity duration-500" style={{ height: `${l.h}%`, opacity: ch >= l.ch ? 1 : 0.35 }}>
            {l.label}
            <span className="h-px w-5" style={{ background: ink }} />
          </li>
        ))}
      </ol>
      {/* jar */}
      <div className="relative">
        <motion.div
          className="absolute -top-7 left-1/2 h-7 w-[118px] -translate-x-1/2 rounded-t-lg border-[3px] border-ink bg-ink [background-image:repeating-linear-gradient(90deg,#2b241d_0_3px,transparent_3px_8px)]"
          animate={ch >= 5 ? { y: 0, opacity: 1, rotate: 0 } : { y: -70, opacity: 0, rotate: -12 }}
          transition={{ type: "spring", stiffness: 300, damping: 14 }}
        />
        <div className="relative flex h-[46svh] w-[108px] flex-col-reverse overflow-hidden rounded-b-[28px] rounded-t-[10px] border-[3px] border-ink bg-white/35 shadow-[8px_10px_0_#16120e]">
          {LAYERS.map((l, i) => (
            <div key={l.ch} className="relative w-full" style={{ height: `${l.h}%` }}>
              <div
                ref={(el) => void (fills.current[i] = el)}
                className="absolute inset-x-0 bottom-0 h-0"
                style={{ background: l.color, transition: "height 0.15s linear" }}
              />
            </div>
          ))}
          <div className="pointer-events-none absolute inset-y-0 left-2 w-3 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------- hero ----------------------------------- */

export function Hero() {
  const [ch, setCh] = useState(0);
  const fills = useRef<(HTMLDivElement | null)[]>([]);
  const order = useOrder();
  const c = MIX_CHAPTERS[ch];
  const look = LOOK[ch];

  return (
    <JarFillStage
      heightVh={520}
      label="Za Abbas Mix, layer by layer"
      backdrop={<Pour ch={ch} />}
      onReady={() => window.dispatchEvent(new Event(HERO_READY))}
      onFrame={({ frame }) => {
        const i = chapterAt(frame);
        setCh((p) => (p === i ? p : i));
        LAYERS.forEach((l, k) => {
          const chap = MIX_CHAPTERS[l.ch];
          const t = Math.min(Math.max((frame - chap.from) / (chap.to - chap.from), 0), 1);
          const el = fills.current[k];
          if (el) el.style.height = `${t * 100}%`;
        });
      }}
      jarClassName="absolute left-1/2 top-[10svh] h-[40svh] aspect-[717/1352] -translate-x-1/2 md:left-[54%] md:top-1/2 md:h-[74svh] md:-translate-y-[46%]"
    >
      {/* mobile layer progress */}
      <div className="absolute inset-x-6 top-[5.5svh] z-10 flex gap-1 md:hidden" aria-hidden>
        {MIX_CHAPTERS.map((x, i) => (
          <span key={x.n} className="h-[5px] flex-1 rounded-full border border-ink/60 transition-colors duration-500" style={{ background: i <= ch ? "#16120e" : "transparent" }} />
        ))}
      </div>

      <Gauge fills={fills} ch={ch} />

      {/* copy */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 px-5 pb-24 transition-colors duration-700 md:inset-y-0 md:left-0 md:right-auto md:flex md:w-[36%] md:flex-col md:justify-center md:pb-0 md:pl-10 lg:pl-14"
        style={{ color: look.ink }}
      >
        <p className="mono mb-3 flex items-center gap-3 md:mb-4">
          <span className="h-px w-8" style={{ background: look.ink }} />
          {c.n === "00" ? "Za signature" : c.n === "05" ? "Finished · lid on" : `Layer ${c.n} / 04`}
        </p>
        <h1 className="sr-only">Abbas&apos; Smoothies, legendary smoozies in downtown London, Ontario</h1>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={c.n} initial="h" animate="s" exit="x">
            <p className="display overflow-hidden text-[12.5vw] md:text-[clamp(3.5rem,6.6vw,8rem)]">
              {c.title.split(" ").map((w, i) => (
                <motion.span
                  key={i}
                  className="mr-[0.18em] inline-block"
                  variants={{ h: { y: "105%", rotate: 6 }, s: { y: "0%", rotate: 0 }, x: { y: "-105%" } }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                >
                  {w}
                </motion.span>
              ))}
            </p>
            <motion.p
              className="serif mt-2 max-w-sm text-xl md:mt-4 md:text-3xl"
              variants={{ h: { opacity: 0, y: 12 }, s: { opacity: 0.9, y: 0 }, x: { opacity: 0 } }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {c.line}
            </motion.p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex flex-wrap gap-3 md:mt-8">
          <button
            className="btn bg-ink text-bone shadow-[4px_5px_0_rgba(22,18,14,0.35)] [&::before]:bg-bone hover:text-ink"
            onClick={() => {
              order.add({ id: "feat:abbas-mix", name: "Za Abbas Mix" });
              order.open();
            }}
          >
            Add za Abbas Mix <span aria-hidden>+</span>
          </button>
          <a href="#menu" className="btn border-2 [&::before]:bg-ink hover:!text-bone" style={{ borderColor: look.ink, color: look.ink }}>
            Full menu
          </a>
        </div>
      </div>

      {/* scroll cue */}
      <div
        className={`mono pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 transition-opacity duration-500 md:flex ${ch === 0 ? "opacity-100" : "opacity-0"}`}
        style={{ color: look.ink }}
        aria-hidden
      >
        Scroll to pour it
        <span className="relative block h-8 w-px overflow-hidden bg-ink/25">
          <span className="absolute inset-x-0 top-0 h-3 animate-bounce bg-ink" />
        </span>
      </div>
    </JarFillStage>
  );
}
