"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MENU, PRICE_PLACEHOLDER } from "@/lib/data";
import { afterLoadIdle } from "./Loader";
import { QtyControl } from "./OrderSheet";

gsap.registerPlugin(ScrollTrigger);

const SIGNATURE = MENU.find((m) => m.id === "signature-croffles")!.items;
const CLASSIC = MENU.find((m) => m.id === "classic-croffles")!.items.map((i) => i.name);
const CHEESE = MENU.find((m) => m.id === "cheesecake-croffles")!.items.map((i) => i.name);

const CREPES = [
  { id: "crepes:Large Mix with Strawberries", name: "Large Mix with Strawberries", desc: "Chocolate, caramel and bistachio drizzles, crowned wiz strawberries.", img: "/media/cut/crepe-large-mix.webp" },
  { id: "crepes:Nutella & White Chocolate", name: "Nutella & White Chocolate", desc: "Folded crepe under Nutella and white chocolate drizzle.", img: "/media/cut/crepe-nutella.webp" },
];

export function Croffles() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return afterLoadIdle(() => {
      const ctx = gsap.context(() => {
        // plates tilt in 3D and drift as they pass, like being slid across the counter
        gsap.utils.toArray<HTMLElement>(".plate").forEach((p, i) => {
          gsap.fromTo(
            p,
            { rotateX: 38, rotateZ: i ? 9 : -9, y: 70, scale: 0.92 },
            { rotateX: 0, rotateZ: i ? -3 : 3, y: -30, scale: 1, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "center 40%", scrub: true } },
          );
        });
        gsap.fromTo(".croffle-photo", { yPercent: 8 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      }, el);
      return () => ctx.revert();
    });
  }, []);

  return (
    <div ref={root} id="croffles" className="bg-cream">
      {/* croffles */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32" aria-labelledby="croffles-h">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="grid grid-cols-2 gap-3">
            <figure className="overflow-hidden border border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/img/croffle-nutella.webp" alt="Brownie croffle with chocolate drizzle" loading="lazy" className="croffle-photo aspect-[3/4] w-full scale-110 object-cover" />
            </figure>
            <figure className="mt-12 overflow-hidden border border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/media/img/croffle-pistachio.webp" alt="Bistachio croffle with white drizzle" loading="lazy" className="croffle-photo aspect-[3/4] w-full scale-110 object-cover" />
            </figure>
            <figcaption className="col-span-2 text-xs font-bold uppercase tracking-[0.2em] text-ink/60">Brownie and Bistachio croffles, photographed at za shop</figcaption>
          </div>

          <div>
            <h2 id="croffles-h" className="font-display mt-4 text-7xl md:text-8xl">
              Za Croffles
            </h2>
            <p className="mt-5 max-w-md text-lg text-ink/80">A buttery croissant pressed in a waffle iron until it shatters. Then Abbas loads it up.</p>
            <ul className="mt-8 border-t border-ink">
              {SIGNATURE.map((it) => (
                <li key={it.name} className="flex items-center justify-between gap-4 border-b border-ink/25 py-3.5">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold">{it.name}</h3>
                    {it.desc && <p className="text-sm text-ink/65">{it.desc}</p>}
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-sm font-bold text-ink/50 sm:block">{PRICE_PLACEHOLDER}</span>
                    <QtyControl id={`signature-croffles:${it.name}`} name={`${it.name} Croffle`} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink/70">
              <strong>Classic:</strong> {CLASSIC.join(", ")}. <strong>Cheesecake:</strong> {CHEESE.join(", ")}.{" "}
              <a href="#menu" className="underline underline-offset-4">
                See za full menu
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* crepes */}
      <section className="border-t-[3px] border-double border-ink bg-ink text-cream" aria-labelledby="crepes-h">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <h2 id="crepes-h" className="font-display text-7xl md:text-8xl">
            Crepes
          </h2>
          <p className="mt-4 max-w-lg text-lg text-cream/75">Thin, warm and loaded. Built for sharing, or not.</p>
          <div className="mt-14 grid gap-16 md:grid-cols-2 md:gap-10">
            {CREPES.map((c) => (
              <article key={c.id}>
                <div className="grid aspect-[4/3] place-items-center [perspective:1000px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.name} loading="lazy" className="plate w-[92%] drop-shadow-[0_30px_30px_rgba(0,0,0,0.55)]" />
                </div>
                <div className="mt-6 flex items-start justify-between gap-6 border-t border-cream/30 pt-5">
                  <div>
                    <h3 className="font-display text-3xl">{c.name}</h3>
                    <p className="mt-1 max-w-md text-cream/70">{c.desc}</p>
                    <p className="mt-2 text-sm font-bold text-cream/60">{PRICE_PLACEHOLDER}</p>
                  </div>
                  <QtyControl id={c.id} name={`${c.name} Crepe`} invert />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
