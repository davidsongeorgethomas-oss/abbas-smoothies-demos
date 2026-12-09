"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven jar fill built from the owner's own studio photo:
 *   fill-empty.webp  clear plastic jar (derived from the photo, printed badge kept)
 *   fill-full.webp   the real Abbas Mix, revealed bottom-up behind a moving liquid surface
 *   fill-lid.webp    the real lid, which lands on the jar at the end
 * All three share one canvas, so they stack pixel-perfect.
 * Scrolling down fills it; scrolling up empties it.
 */

export const FRAMES = 139; // keeps the original chapter timing (frame ranges in data.ts)

// Measured from the photo (fraction of the canvas height).
const TOP = 190 / 1352; // liquid top (just below the neck)
const BOTTOM = 1345 / 1352; // inside bottom
// Fill level reached at the end of each chapter, matching the real layer boundaries.
const STOPS: [number, number][] = [
  [10, 0],
  [35, 0.329], // mango chunks
  [58, 0.602], // creamy mango
  [75, 0.889], // creamy strawberry
  [100, 1], // sour strawberry
];
const STREAM = ["#E3870C", "#E3870C", "#F2B200", "#E2869B", "#B01E37", "#B01E37"];

function levelAt(f: number) {
  if (f <= STOPS[0][0]) return 0;
  for (let i = 1; i < STOPS.length; i++) {
    const [f1, l1] = STOPS[i];
    const [f0, l0] = STOPS[i - 1];
    if (f <= f1) return l0 + ((f - f0) / (f1 - f0)) * (l1 - l0);
  }
  return 1;
}
const chapterOf = (f: number) => (f <= 10 ? 0 : f <= 35 ? 1 : f <= 58 ? 2 : f <= 75 ? 3 : f <= 100 ? 4 : 5);
const smooth = (t: number) => t * t * (3 - 2 * t);

type Props = {
  heightVh: number;
  label: string;
  backdrop?: React.ReactNode;
  onFrame?: (s: { frame: number; progress: number }) => void;
  onReady?: () => void;
  jarClassName?: string;
  children?: React.ReactNode;
};

export function JarFillStage({ heightVh, label, backdrop, onFrame, onReady, jarClassName = "", children }: Props) {
  const section = useRef<HTMLElement>(null);
  const full = useRef<HTMLDivElement>(null);
  const meniscus = useRef<HTMLDivElement>(null);
  const stream = useRef<HTMLDivElement>(null);
  const lid = useRef<HTMLImageElement>(null);
  const emptyImg = useRef<HTMLImageElement>(null);
  const cbs = useRef({ onFrame, onReady });
  cbs.current = { onFrame, onReady };

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (emptyImg.current?.complete) cbs.current.onReady?.();

    let target = 0;
    let f = 0;
    let lastLevel = 0;
    let pourAlpha = 0;
    let lastFrame = -1;
    let raf = 0;

    const trig = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        target = self.progress * (FRAMES - 1);
      },
    });

    const tick = (now: number) => {
      f += (target - f) * (reduce ? 1 : 0.14);
      const fr = Math.round(f);
      if (fr !== lastFrame) {
        lastFrame = fr;
        cbs.current.onFrame?.({ frame: fr, progress: f / (FRAMES - 1) });
      }

      const level = levelAt(f);
      const y = BOTTOM - level * (BOTTOM - TOP); // liquid surface, 0..1 of height
      const moving = Math.abs(level - lastLevel) > 0.0004;
      lastLevel = level;
      pourAlpha += ((moving && level < 0.999 ? 1 : 0) - pourAlpha) * (moving ? 0.35 : 0.08);

      // liquid surface: a gentle wave, livelier while pouring
      if (full.current) {
        const amp = (reduce ? 0 : 0.35 + pourAlpha * 0.6) / 100; // fraction of height
        const pts: string[] = [];
        const N = 24;
        for (let i = 0; i <= N; i++) {
          const x = i / N;
          const wave = Math.sin(x * Math.PI * 3 + now / 380) * amp + Math.sin(x * Math.PI * 7 - now / 260) * amp * 0.4;
          pts.push(`${(x * 100).toFixed(2)}% ${((y + wave) * 100).toFixed(3)}%`);
        }
        full.current.style.clipPath = level <= 0.0005 ? "inset(100% 0 0 0)" : `polygon(${pts.join(",")}, 100% 100%, 0% 100%)`;
      }
      if (meniscus.current) {
        meniscus.current.style.top = `${y * 100}%`;
        meniscus.current.style.opacity = level > 0.01 && level < 0.995 ? "1" : "0";
      }

      // pour stream in the colour of the current layer
      if (stream.current) {
        const ch = chapterOf(f);
        stream.current.style.background = `linear-gradient(90deg, ${STREAM[ch]} 0%, ${STREAM[ch]} 35%, rgba(255,255,255,0.45) 50%, ${STREAM[ch]} 65%)`;
        stream.current.style.height = `calc(${y * 100}% + 32svh)`;
        stream.current.style.opacity = String(pourAlpha);
        stream.current.style.transform = `translateX(-50%) scaleX(${0.75 + pourAlpha * 0.25})`;
      }

      // lid: rests beside the jar, then arcs over and lands once full
      if (lid.current) {
        const t = smooth(Math.min(Math.max((f - 101) / 22, 0), 1));
        const x = (1 - t) * 108;
        const yy = (1 - t) * 90 - Math.sin(t * Math.PI) * 30;
        const rot = (1 - t) * 4;
        const sc = 0.85 + t * 0.15;
        lid.current.style.transform = `translate(${x}%, ${yy}%) rotate(${rot}deg) scale(${sc})`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      trig.kill();
    };
  }, []);

  return (
    <section ref={section} className="relative" style={{ height: `${heightVh}svh` }} aria-label={label}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {backdrop}
        <div className={jarClassName}>
          {/* counter shadow */}
          <div className="absolute -bottom-[2%] left-[8%] h-[5%] w-[84%] rounded-[50%] bg-black/35 blur-xl" aria-hidden />
          {/* pour stream from above */}
          <div ref={stream} className="pointer-events-none absolute bottom-auto left-1/2 w-[9%] rounded-b-full opacity-0" style={{ top: "-32svh" }} aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={emptyImg} src="/media/cut/fill-empty.webp" alt="" aria-hidden fetchPriority="high" onLoad={() => cbs.current.onReady?.()} className="absolute inset-0 h-full w-full" />
          <div ref={full} className="absolute inset-0" style={{ clipPath: "inset(100% 0 0 0)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/cut/fill-full.webp" alt="Za Abbas Mix, layered in an Abbas jar" className="h-full w-full" />
          </div>
          {/* soft highlight where the liquid meets the plastic */}
          <div
            ref={meniscus}
            className="pointer-events-none absolute left-[6%] h-[2.4%] w-[88%] -translate-y-1/2 rounded-[50%] opacity-0 mix-blend-screen"
            style={{ background: "radial-gradient(ellipse at center, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)" }}
            aria-hidden
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={lid} src="/media/cut/fill-lid.webp" alt="" aria-hidden className="absolute inset-0 h-full w-full origin-top" />
        </div>
        {children}
      </div>
    </section>
  );
}
