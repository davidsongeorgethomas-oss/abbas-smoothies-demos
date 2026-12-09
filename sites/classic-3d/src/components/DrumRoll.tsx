"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterLoadIdle } from "./Loader";
import { AddButton } from "./OrderSheet";

gsap.registerPlugin(ScrollTrigger);

const POLAROIDS = [
  { src: "/media/img/bistachio-outdoor.webp", cap: "Bistachio shake", cls: "left-[3%] top-[8%] md:left-[6%] md:top-[10%]", rot: -12 },
  { src: "/media/img/croffle-pistachio.webp", cap: "Bistachio croffle", cls: "right-[3%] top-[6%] md:right-[7%] md:top-[12%]", rot: 9 },
  { src: "/media/img/bistachio-wall.webp", cap: "Spotted downtown", cls: "right-[6%] bottom-[5%] md:right-[14%] md:bottom-[6%]", rot: -6 },
];

// Running joke: Abbas's favourite nut is... ZA BISTACHIO. Scroll-scrubbed comedy beat.
export function DrumRoll() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return afterLoadIdle(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=240%", scrub: 0.6, pin: ".dr-stage" },
        });
        tl.from(".dr-q", { y: 80, opacity: 0, duration: 1 })
          .from(".dr-roll", { opacity: 0, scale: 0.6, duration: 0.6 })
          .to(".dr-roll", { rotate: 6, yoyo: true, repeat: 5, duration: 0.12, ease: "none" })
          .to(".dr-q, .dr-roll", { y: -60, opacity: 0, duration: 0.6 })
          .fromTo(".dr-flood", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(150% at 50% 50%)", duration: 1.2, ease: "power2.in" }, "<")
          .from(".dr-letter", { y: "120%", rotate: () => gsap.utils.random(-25, 25), stagger: 0.07, ease: "back.out(3)", duration: 0.7 }, "-=0.4")
          .from(".dr-pol", { y: "60vh", rotate: (i: number) => (i % 2 ? 40 : -40), stagger: 0.15, ease: "back.out(1.4)", duration: 0.9 }, "-=0.3")
          .from(".dr-cta", { y: 30, opacity: 0, duration: 0.4 }, "-=0.2")
          .to({}, { duration: 0.6 });
      }, el);
      return () => ctx.revert();
    });
  }, []);

  return (
    <section ref={root} aria-label="Abbas's favourite nut" className="relative bg-ink text-cream">
      <div className="dr-stage relative flex h-svh items-center justify-center overflow-hidden">
        <div className="relative z-10 px-6 text-center">
          <p className="dr-q font-display text-4xl md:text-7xl">
            Abbas&apos;s favourite nut is<span className="text-mango">…</span>
          </p>
          <p className="dr-roll font-display mt-6 text-2xl text-mango md:text-4xl">*drum roll*</p>
        </div>
        <div className="dr-flood absolute inset-0 flex flex-col items-center justify-center bg-pista text-ink">
          {POLAROIDS.map((p) => (
            <figure
              key={p.src}
              className={`dr-pol absolute w-28 rounded-lg bg-white p-1.5 pb-6 shadow-[0_16px_32px_-14px_rgba(22,18,14,0.45)] md:w-48 md:p-2 md:pb-8 ${p.cls}`}
              style={{ transform: `rotate(${p.rot}deg)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.cap} loading="lazy" className="aspect-[4/5] w-full rounded object-cover" />
              <figcaption className="absolute inset-x-0 bottom-1 text-center text-[10px] font-black italic md:bottom-2 md:text-sm">{p.cap}</figcaption>
            </figure>
          ))}
          <h2 className="font-display relative z-10 flex flex-wrap justify-center gap-x-[0.25em] px-4 text-center text-[18vw] leading-none md:text-[12vw]">
            {["ZA", "BISTACHIO"].map((w) => (
              <span key={w} className="inline-flex overflow-hidden whitespace-nowrap">
                {w.split("").map((c, i) => (
                  <span key={i} className="dr-letter inline-block">
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className="relative z-10 mt-3 text-lg font-bold md:text-2xl">Of course. Wiz a B. Always.</p>
          <div className="dr-cta relative z-10 mt-6 flex flex-wrap justify-center gap-3">
            <AddButton id="shakes:Bistachio" name="Bistachio Shake" label="Add Bistachio shake +" />
            <AddButton id="signature-croffles:Bistachio" name="Bistachio Croffle" label="Add Bistachio croffle +" className="bg-cream text-ink" />
          </div>
        </div>
      </div>
    </section>
  );
}
