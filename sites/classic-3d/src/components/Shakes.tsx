"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterLoadIdle } from "./Loader";
import { PRICE_PLACEHOLDER } from "@/lib/data";
import { LoopVideo } from "./LoopVideo";
import { QtyControl } from "./OrderSheet";

gsap.registerPlugin(ScrollTrigger);

const SHAKES = [
  { name: "Bistachio", bits: "Pistachios, milk, cream, house-made pistachio drizzle", note: "Abbas's favourite" },
  { name: "Lotus Biscoff", bits: "Biscoff cookies, milk, cream, Lotus drizzle" },
  { name: "Cookies & Cream", bits: "Oreo chunks, chocolate sauce, Oreo drizzle" },
  { name: "Red Velvet", bits: "Raspberry syrup, chocolate, cream, red velvet swirl", note: "Don't be 3abeet" },
];

function Drips({ color, className = "" }: { color: string; className?: string }) {
  const drips = [
    [0, 30], [6, 70], [11, 40], [17, 110], [24, 55], [30, 85], [37, 35], [43, 130],
    [50, 60], [57, 95], [63, 45], [70, 120], [77, 50], [83, 80], [90, 40], [96, 100],
  ];
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="none" className={`drips-svg ${className}`} aria-hidden>
      <rect x="0" y="0" width="100" height="22" fill={color} />
      {drips.map(([x, h], i) => (
        <g key={i} className="drip" style={{ transformOrigin: `${x}px 20px` }}>
          <rect x={x} y="10" width="4.2" height={h * 0.9} rx="2.1" fill={color} />
          <circle cx={x + 2.1} cy={10 + h * 0.9} r="2.9" fill={color} />
        </g>
      ))}
    </svg>
  );
}

export function Shakes() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    return afterLoadIdle(() => {
      const ctx = gsap.context(() => {
        gsap.from(".drip", {
          scaleY: 0.15,
          ease: "none",
          stagger: { each: 0.02, from: "random" },
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 20%", scrub: 1 },
        });
        const path = el.querySelector<SVGPathElement>(".drizzle-path");
        if (path) {
          const len = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".shake-title", start: "top 80%", end: "bottom 30%", scrub: 1 } },
          );
        }
        gsap.utils.toArray<HTMLElement>(".shake-jar").forEach((j, i) =>
          gsap.fromTo(j, { rotateY: i ? 24 : -24, y: 30 }, { rotateY: i ? -6 : 6, y: -10, ease: "none", scrollTrigger: { trigger: ".shake-jars", start: "top bottom", end: "bottom top", scrub: true } }),
        );
        gsap.fromTo(".shake-video", { rotate: -6, y: 60 }, { rotate: 2, y: -40, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      }, el);
      return () => ctx.revert();
    });
  }, []);

  return (
    <section ref={root} id="shakes" className="relative overflow-hidden bg-choc pb-24 text-cream md:pb-36">
      <Drips color="#FFF3D6" className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full md:h-44" />
      <div className="relative mx-auto max-w-7xl px-5 pt-40 md:px-8 md:pt-56">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* real footage */}
          <div className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:sticky lg:top-24">
            <div className="shake-video relative aspect-[9/16] overflow-hidden rounded-[2rem] border-[4px] border-cream shadow-[0_28px_56px_-24px_rgba(22,18,14,0.6)]">
              <LoopVideo name="film-pour" className="absolute inset-0 h-full w-full object-cover" label="A shake being made at Abbas: soft serve, then a chocolate pour" />
              <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1 text-xs font-black uppercase tracking-wider backdrop-blur">
                <span className="pulse-dot h-2 w-2 rounded-full bg-straw text-straw" /> Made right now
              </span>
            </div>
            <div className="absolute -bottom-8 -right-4 w-36 rotate-6 overflow-hidden rounded-2xl border-[4px] border-cream shadow-[0_16px_32px_-14px_rgba(22,18,14,0.5)] md:-right-10 md:w-44">
              <div className="relative aspect-[9/16]">
                <LoopVideo name="bistachio" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="shake-title relative">
              <h2 className="font-display relative z-10 mt-2 text-[22vw] leading-[0.85] md:text-[9rem]">Za Shakes</h2>
              <svg viewBox="0 0 800 120" className="pointer-events-none absolute -bottom-6 left-0 z-20 w-[95%] md:w-[620px]" aria-hidden>
                <path
                  className="drizzle-path"
                  d="M10 60 C 80 10, 120 110, 190 60 S 300 10, 360 70 S 470 120, 530 50 S 640 0, 700 70 S 770 100, 790 60"
                  fill="none"
                  stroke="#C98A45"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="mt-14 max-w-xl text-xl font-semibold leading-relaxed text-cream/85">
              It runs thick, but zat doesn&apos;t mean we use a sboon. Only 3abeets do zat.{" "}
              <span className="font-display text-mango">Don&apos;t be 3abeet.</span>
            </p>

            {/* the two shakes we have studio photos of */}
            <div className="shake-jars mt-12 flex items-end gap-6 [perspective:900px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/cut/jar-bistachio.webp" alt="Bistachio shake" loading="lazy" className="shake-jar h-56 w-auto drop-shadow-[0_24px_24px_rgba(0,0,0,0.45)] md:h-72" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/cut/jar-biscoff.webp" alt="Lotus Biscoff shake" loading="lazy" className="shake-jar h-48 w-auto drop-shadow-[0_24px_24px_rgba(0,0,0,0.45)] md:h-64" />
            </div>
            <ul className="mt-10 border-t border-cream/25">
              {SHAKES.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-5 border-b border-cream/25 py-5">
                  <div className="min-w-0">
                    {s.note && <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mango">{s.note}</p>}
                    <h3 className="font-display text-3xl">{s.name}</h3>
                    <p className="mt-1 text-sm text-cream/70">{s.bits}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden text-sm font-semibold text-cream/60 sm:block">{PRICE_PLACEHOLDER}</span>
                    <QtyControl id={`shakes:${s.name}`} name={`${s.name} Shake`} invert />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
