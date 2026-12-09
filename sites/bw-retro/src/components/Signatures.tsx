"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRICE_PLACEHOLDER } from "@/lib/data";
import { afterLoadIdle } from "./Loader";
import { AddButton } from "./OrderSheet";

gsap.registerPlugin(ScrollTrigger);

// Real products, real photos from @abbassmoothies.
const FAVES = [
  { id: "fav:abbas-mix", name: "Za Abbas Mix", desc: "Mango chunks, creamy mango, creamy strawberry, sour strawberry.", quote: "Za best in za west!", img: "/media/img/mix-table.webp", pos: "50% 62%", bg: "var(--color-cream)", tag: "Signature" },
  { id: "fav:mango-chunks", name: "Abbas Mango Chunks", desc: "Freshly sliced mango shunks, poured thick.", quote: "Abbas loves his mangoes!", img: "/media/img/mango-chunks.webp", pos: "50% 60%", bg: "var(--color-cream)", tag: "Fifty fifty" },
  { id: "fav:strawberry-vanilla", name: "Strawberry Vanilla", desc: "Strawberry on za bottom, real vanilla on top.", quote: "Zis one? Out of control.", img: "/media/cut/jar-strawberry-vanilla.webp", pos: "50% 50%", bg: "var(--color-cream)", tag: "New" },
  { id: "fav:tornado", name: "Tornado Smoozie", desc: "Dragon Bineabble or Strawberry, swirled wiz blue.", quote: "It spins, my friend.", img: "/media/cut/jar-tornado.webp", pos: "50% 50%", bg: "var(--color-cream)", tag: "New" },
  { id: "fav:mango-dragon", name: "Mango Dragon", desc: "Dragonfruit, vanilla ice cream in za middle, mango at za bottom.", quote: "Abbas is genius!", img: "/media/img/lineup.webp", pos: "50% 55%", bg: "var(--color-cream)", tag: "Ice cream in za middle" },
  { id: "fav:bistachio-shake", name: "Bistachio Milkshake", desc: "Premium pistachios, cream and house-made pistachio drizzle.", quote: "Don't be 3abeet.", img: "/media/img/bistachio-outdoor.webp", pos: "50% 50%", bg: "var(--color-cream)", tag: "Za shakes" },
];

export function Signatures() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    return afterLoadIdle(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const dist = () => tr.scrollWidth - window.innerWidth + 64;
        const tween = gsap.to(tr, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, scrub: 0.8, pin: true, invalidateOnRefresh: true },
        });
        gsap.utils.toArray<HTMLElement>(".fav-photo").forEach((p, i) => {
          gsap.fromTo(
            p,
            { rotate: i % 2 ? 6 : -6, y: 30 },
            { rotate: i % 2 ? -3 : 3, y: -20, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    });
  }, []);

  return (
    <section ref={root} id="signatures" className="relative overflow-hidden bg-vanilla py-20 md:flex md:h-svh md:flex-col md:justify-center md:py-0">
      <div className="mx-auto mb-8 w-full max-w-7xl px-5 md:mb-10 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-6xl md:text-8xl">Abbas&apos; favourites</h2>
          <p className="max-w-sm font-semibold text-ink/70">Real jars from za counter on Richmond St. Tap “Add +” to build your order.</p>
        </div>
      </div>
      <div className="no-scrollbar overflow-x-auto md:overflow-visible" data-lenis-prevent-touch>
        <div ref={track} className="flex w-max snap-x snap-mandatory gap-5 px-5 pb-8 md:snap-none md:gap-8 md:px-8">
          {FAVES.map((s, i) => (
            <article
              key={s.id}
              className="sticker group relative flex w-[80vw] max-w-[390px] shrink-0 snap-center flex-col rounded-[2rem] p-5 transition-transform duration-300 hover:-translate-y-2 md:w-[390px]"
              style={{ backgroundColor: s.bg }}
            >
              {/* polaroid photo */}
              <div className="fav-photo relative mx-auto w-[88%] rounded-xl bg-white p-2.5 pb-9 shadow-[6px_8px_0_rgba(22,18,14,0.25)] transition-transform duration-500 group-hover:!rotate-0 group-hover:scale-[1.03]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.img}
                    alt={s.name}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: s.pos }}
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${s.img.includes("/cut/") ? "bg-white object-contain p-3" : "object-cover"}`}
                  />
                  <span className="sticker-sm absolute left-2 top-2 rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-black uppercase">{s.tag}</span>
                </div>
                <p className="absolute inset-x-0 bottom-2 text-center text-sm font-black italic text-ink/80">“{s.quote}”</p>
              </div>
              <h3 className="font-display mt-5 text-3xl leading-none">{s.name}</h3>
              <p className="mt-2 flex-1 font-semibold text-ink/80">{s.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-display text-2xl" title="Price coming soon">
                  {PRICE_PLACEHOLDER}
                </span>
                <AddButton id={s.id} name={s.name} />
              </div>
            </article>
          ))}
          <div className="flex w-[60vw] max-w-[320px] shrink-0 snap-center flex-col justify-center md:w-[320px]">
            <p className="font-display text-5xl leading-none">Still hungry?</p>
            <a href="#menu" className="btn mt-5 self-start bg-mango">
              Full menu →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
