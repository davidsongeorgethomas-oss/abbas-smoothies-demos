"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterLoadIdle } from "./Loader";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    n: "01",
    h: "It started at Shelby's.",
    p: "Years of hard work behind za counter at Shelby's Shawarma. Long shifts, big smiles, a lot of garlic sauce. Abbas earned his stripes.",
  },
  {
    n: "02",
    h: "Za secret experiments.",
    p: "In his spare time, Abbas played wiz smoothie recipes. Layer by layer, flavour by flavour, until every jar was berfect. He always dreamed of his own shop.",
  },
  {
    n: "03",
    h: "Za dream came true.",
    p: "Wiz Shelby's behind him, Abbas' Smoothies opened in downtown London, Ontario. Za plan? Every Shelby's location. Abbas is za hero of zis story, my friend.",
  },
];

const STICKERS = [
  {
    t: "From Shelby's, wiz love",
    c: "bg-dragon text-cream",
    pos: "-left-4 top-6 -rotate-12",
  },
  { t: "Mango certified", c: "bg-mango", pos: "-right-6 top-1/3 rotate-6" },
  { t: "Bistachio fan #1", c: "bg-pista", pos: "left-6 -bottom-5 rotate-3" },
];

export function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    return afterLoadIdle(() => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".story-word",
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".story-h",
              start: "top 80%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
        gsap.from(".story-badge", {
          scale: 0.6,
          rotate: -14,
          opacity: 0,
          ease: "back.out(2)",
          duration: 1,
          scrollTrigger: { trigger: ".story-badge", start: "top 80%" },
        });
        gsap.from(".story-sticker", {
          scale: 0,
          stagger: 0.15,
          ease: "back.out(3)",
          duration: 0.6,
          scrollTrigger: { trigger: ".story-badge", start: "top 70%" },
        });
        gsap.utils
          .toArray<HTMLElement>(".story-ch")
          .forEach((c) =>
            gsap.from(c, {
              y: 60,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: c, start: "top 85%" },
            }),
          );
      }, el);
      return () => ctx.revert();
    });
  }, []);

  const intro =
    "Abbas is not just a guy who makes smoothies. Abbas is a legend. Zis is his story.";

  return (
    <section
      ref={root}
      id="story"
      className="relative bg-cream px-5 py-24 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="story-h font-display max-w-5xl text-5xl md:text-8xl">
          {intro.split(" ").map((w, i) => (
            <span key={i} className="story-word inline-block pr-[0.25em]">
              {w}
            </span>
          ))}
        </h2>

        <div className="mt-20 grid items-start gap-16 md:mt-28 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div className="relative md:sticky md:top-28">
            <div className="story-badge sticker relative mx-auto aspect-[4/5] max-w-sm rounded-[2.5rem] bg-mango p-4">
              <div className="relative h-full overflow-hidden rounded-[1.8rem] border-[3px] border-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/img/store-counter.webp" alt="Za Abbas counter on Richmond St" loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-16 text-cream">
                  <p className="font-display text-3xl">Abbas is genius!</p>
                  <p className="text-sm font-semibold text-cream/85">Za shop · 531 Richmond St</p>
                </div>
              </div>
              {STICKERS.map((s) => (
                <span
                  key={s.t}
                  className={`story-sticker sticker-sm absolute ${s.pos} ${s.c} rounded-full px-4 py-2 text-sm font-black uppercase tracking-wide`}
                >
                  {s.t}
                </span>
              ))}
            </div>
          </div>
          <ol className="grid gap-14 md:gap-24">
            {CHAPTERS.map((c) => (
              <li key={c.n} className="story-ch">
                <span className="font-display text-outline text-7xl text-dragon md:text-8xl">
                  {c.n}
                </span>
                <h3 className="font-display mt-2 text-4xl md:text-5xl">
                  {c.h}
                </h3>
                <p className="mt-4 max-w-lg text-lg font-medium leading-relaxed text-ink/80 md:text-xl">
                  {c.p}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
