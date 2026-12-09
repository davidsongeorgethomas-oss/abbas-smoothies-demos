"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JARS, PRICE_PLACEHOLDER } from "@/lib/data";
import { onLoaded } from "./Loader";
import { scrollToY } from "./SmoothScroll";
import { useOrder } from "./OrderSheet";

gsap.registerPlugin(ScrollTrigger);

const N = JARS.length;
const STEP = (Math.PI * 2) / N;

// Each jar rests for a beat, then the ring turns to the next one.
function plateau(raw: number) {
  const i = Math.min(Math.floor(raw), N - 2);
  const t = raw - i;
  const k = Math.min(Math.max((t - 0.25) / 0.5, 0), 1);
  return i + k * k * (3 - 2 * k);
}
const outExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Real jar photos on a 3D ring that turns as you scroll. */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const pattern = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const order = useOrder();
  const jar = JARS[active];

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let pos = 0;
    let mx = 0,
      my = 0,
      cmx = 0,
      cmy = 0;
    let introStart = reduce ? -1e9 : Infinity;
    let raf = 0;
    let last = -1;
    const off = onLoaded(() => {
      if (introStart === Infinity) introStart = performance.now();
    });

    const trig = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        target = plateau(self.progress * (N - 1));
        if (pattern.current) pattern.current.style.transform = `translate3d(0, ${-self.progress * 12}%, 0)`;
      },
    });
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (now: number) => {
      pos += (target - pos) * 0.12;
      cmx += (mx - cmx) * 0.06;
      cmy += (my - cmy) * 0.06;
      const w = window.innerWidth;
      const mobile = w < 768;
      const R = mobile ? w * 0.5 : Math.min(w * 0.22, 400);
      if (ring.current) ring.current.style.transform = `rotateX(${-cmy * 4}deg) rotateY(${cmx * 7}deg)`;

      items.current.forEach((it, i) => {
        if (!it) return;
        let theta = (i - pos) * STEP;
        theta = Math.atan2(Math.sin(theta), Math.cos(theta)); // keep every jar facing forward
        const c = Math.cos(theta);
        const x = Math.sin(theta) * R;
        const z = (c - 1) * R * 2.1;
        const bob = reduce ? 0 : Math.sin(now / 900 + i * 1.3) * 7;
        const k = outExpo(Math.min(Math.max((now - introStart - i * 110) / 1100, 0), 1));
        const vis = Math.min(Math.max((c + 0.35) / 1.1, 0), 1);
        it.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${bob + (1 - k) * 140}px), ${z + (1 - k) * -1800}px) rotateY(${((theta * 180) / Math.PI) * 0.32}deg)`;
        it.style.opacity = String(vis * k);
        it.style.zIndex = String(Math.round(c * 100) + 100);
        it.style.filter = c < 0.92 ? `grayscale(${((1 - c) * 0.9).toFixed(2)}) blur(${((1 - c) * 2).toFixed(2)}px)` : "none";
      });

      const a = ((Math.round(pos) % N) + N) % N;
      if (a !== last) {
        last = a;
        setActive(a);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      trig.kill();
      off();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    scrollToY(el.offsetTop + ((el.offsetHeight - window.innerHeight) * i) / (N - 1));
  };

  return (
    <section ref={section} id="top" className="relative bg-cream" style={{ height: `${N * 90}svh` }} aria-label="Abbas jars">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div ref={pattern} className="pattern pointer-events-none absolute inset-x-0 top-0 h-[130%] opacity-70 mix-blend-multiply" aria-hidden />

        {/* 3D ring of real jars */}
        <div className="absolute inset-0 [perspective:1500px]">
          <div ref={ring} className="absolute left-1/2 top-[36%] h-0 w-0 [transform-style:preserve-3d] md:left-[66%] md:top-[54%]">
            {JARS.map((j, i) => (
              <div key={j.id} ref={(el) => void (items.current[i] = el)} className="absolute left-0 top-0 will-change-transform" style={{ opacity: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={j.img}
                  alt={j.name}
                  draggable={false}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className={`block w-auto max-w-none select-none drop-shadow-[0_26px_30px_rgba(18,17,16,0.25)] ${
                    j.id === "hot:Karak" ? "h-[25svh] md:h-[38svh]" : "h-[36svh] md:h-[54svh]"
                  }`}
                />
                <div className="mx-auto -mt-2 h-4 w-[70%] rounded-[50%] bg-ink/25 blur-md" aria-hidden />
              </div>
            ))}
          </div>
        </div>

        {/* masthead + copy */}
        <div className="absolute inset-x-0 bottom-0 z-[300] px-5 pb-8 md:inset-y-0 md:left-0 md:right-auto md:flex md:w-[42%] md:flex-col md:justify-center md:pb-0 md:pl-12 lg:pl-16">
          <p className="rule-double hidden max-w-md pt-2 text-xs font-bold uppercase tracking-[0.25em] md:block">Downtown London · 531 Richmond St · Open late</p>
          <h1 className="font-display mt-2 text-[15vw] leading-[0.9] md:mt-5 md:text-[clamp(3.5rem,6.5vw,7rem)]">
            Legendary
            <br />
            <em className="italic">smoozies.</em>
          </h1>
          <div className="mt-4 max-w-md border-t border-ink pt-4 md:mt-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={jar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                aria-live="polite"
              >
                <p className="font-display text-3xl md:text-4xl">{jar.name}</p>
                <p className="mt-1 text-ink/75">{jar.line}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                className="btn bg-ink text-cream"
                onClick={() => {
                  order.add({ id: jar.id, name: jar.name });
                  order.open();
                }}
              >
                Add to order
              </button>
              <a href="#menu" className="btn bg-transparent">
                Full menu
              </a>
              <span className="text-sm font-bold text-ink/60" title="Price coming soon">
                {PRICE_PLACEHOLDER}
              </span>
            </div>
          </div>
          {/* jar picker */}
          <div className="mt-5 flex gap-1.5 md:mt-8" role="group" aria-label="Choose a jar">
            {JARS.map((j, i) => (
              <button
                key={j.id}
                onClick={() => goTo(i)}
                aria-label={`Show ${j.name}`}
                aria-pressed={i === active}
                className={`grid h-12 w-10 place-items-center border transition-colors duration-200 md:h-14 md:w-11 ${
                  i === active ? "border-ink bg-white" : "border-transparent hover:border-ink/40"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={j.img} alt="" className="h-9 w-auto md:h-11" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
