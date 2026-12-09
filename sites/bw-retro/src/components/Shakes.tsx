"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterLoadIdle } from "./Loader";
import { PRICE_PLACEHOLDER } from "@/lib/data";
import { QtyControl } from "./OrderSheet";

gsap.registerPlugin(ScrollTrigger);

const SHAKES = [
  { name: "Bistachio", bits: "Pistachios, milk, cream, house-made pistachio drizzle", note: "Abbas's favourite" },
  { name: "Lotus Biscoff", bits: "Biscoff cookies, milk, cream, Lotus drizzle" },
  { name: "Cookies & Cream", bits: "Oreo chunks, chocolate sauce, Oreo drizzle" },
  { name: "Red Velvet", bits: "Raspberry syrup, chocolate, cream, red velvet swirl", note: "Don't be 3abeet" },
];

export function Shakes() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return afterLoadIdle(() => {
      const ctx = gsap.context(() => {
        // the two jars drift and turn in 3D as you scroll past
        gsap.fromTo(".jar-a", { y: 80, rotateY: -28, rotateZ: -6 }, { y: -60, rotateY: 8, rotateZ: -2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".jar-b", { y: 160, rotateY: 30, rotateZ: 7 }, { y: -20, rotateY: -6, rotateZ: 3, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      }, el);
      return () => ctx.revert();
    });
  }, []);

  return (
    <section ref={root} id="shakes" className="relative overflow-hidden bg-ink text-cream" aria-labelledby="shakes-h">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        {/* real jars */}
        <div className="relative mx-auto h-[62svh] w-full max-w-md [perspective:1100px] lg:order-1">
          <div className="pattern pointer-events-none absolute inset-0 rounded-full opacity-[0.07] invert" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/cut/jar-biscoff.webp" alt="Lotus Biscoff shake" loading="lazy" className="jar-b absolute bottom-[4%] right-[2%] h-[78%] w-auto drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/cut/jar-bistachio.webp" alt="Bistachio shake" loading="lazy" className="jar-a absolute bottom-0 left-[2%] h-[88%] w-auto drop-shadow-[0_30px_30px_rgba(0,0,0,0.55)]" />
        </div>

        <div className="lg:order-2">
          <h2 id="shakes-h" className="font-display mt-4 text-7xl md:text-8xl">
            Za Shakes
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/80">
            It runs thick, but zat doesn&apos;t mean we use a sboon. Only 3abeets do zat. <em className="font-display not-italic text-cream">Don&apos;t be 3abeet.</em>
          </p>
          <ul className="mt-10 border-t border-cream/30">
            {SHAKES.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-5 border-b border-cream/30 py-5">
                <div className="min-w-0">
                  {s.note && <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/60">{s.note}</p>}
                  <h3 className="font-display text-3xl md:text-4xl">{s.name}</h3>
                  <p className="mt-1 text-sm text-cream/70">{s.bits}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="hidden text-sm font-bold text-cream/60 sm:block">{PRICE_PLACEHOLDER}</span>
                  <QtyControl id={`shakes:${s.name}`} name={`${s.name} Shake`} invert />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
