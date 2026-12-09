"use client";

import { useRef, useState } from "react";
import { MENU, PRICE_PLACEHOLDER } from "@/lib/data";
import { QtyControl } from "./OrderSheet";

// Real photos only where we have the actual product.
const PHOTOS: Record<string, { src: string; fit?: "contain" }> = {
  "favourite:Abbas Mix": { src: "/media/cut/jar-abbas-mix.webp", fit: "contain" },
  "favourite:Abbas Mango Chunks": { src: "/media/img/mango-chunks.webp" },
  "favourite:Mango Dragon": { src: "/media/img/lineup.webp" },
  "shakes:Bistachio": { src: "/media/cut/jar-bistachio.webp", fit: "contain" },
  "shakes:Lotus Biscoff": { src: "/media/cut/jar-biscoff.webp", fit: "contain" },
  "signature-croffles:Bistachio": { src: "/media/img/croffle-pistachio.webp" },
  "signature-croffles:Brownie": { src: "/media/img/croffle-nutella.webp" },
};

/** A printed menu: plain tabs, ruled rows, dotted leaders to the price. */
export function Menu() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = MENU[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowRight: (i + 1) % MENU.length, ArrowLeft: (i - 1 + MENU.length) % MENU.length, Home: 0, End: MENU.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    setActive(map[e.key]);
    tabs.current[map[e.key]]?.focus();
  };

  return (
    <section id="menu" className="relative bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <h2 className="font-display text-6xl md:text-8xl">What are we having?</h2>
          <p className="max-w-xs text-ink/70 md:pb-3">Tap Add to build a pickup order, then show it at za counter. Prices coming soon.</p>
        </div>

        <div className="no-scrollbar -mx-5 mt-10 overflow-x-auto border-b border-ink/20 px-5 md:mx-0 md:px-0" data-lenis-prevent>
          <div role="tablist" aria-label="Menu categories" className="flex w-max gap-7">
            {MENU.map((m, i) => (
              <button
                key={m.id}
                ref={(b) => void (tabs.current[i] = b)}
                role="tab"
                id={`tab-${m.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${m.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`-mb-px whitespace-nowrap border-b-[3px] pb-3 text-[15px] font-semibold transition-colors ${
                  i === active ? "border-dragon text-ink" : "border-transparent text-ink/55 hover:text-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} className="mt-8">
          <p className="text-lg text-ink/70">{cat.blurb}</p>
          <ul className="mt-6 grid gap-x-14 md:grid-cols-2">
            {cat.items.map((it) => {
              const key = `${cat.id}:${it.name}`;
              const photo = PHOTOS[key];
              return (
                <li key={it.name} className="flex items-center gap-4 border-b border-ink/15 py-5">
                  {photo && (
                    <div className="grid h-20 w-16 shrink-0 place-items-center overflow-hidden rounded-md bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photo.src} alt="" loading="lazy" className={photo.fit === "contain" ? "h-[90%] w-auto object-contain" : "h-full w-full object-cover"} />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-display shrink-0 text-2xl leading-tight">{it.name}</h3>
                      <span className="mb-1 flex-1 border-b-2 border-dotted border-ink/25" aria-hidden />
                      <span className="shrink-0 text-sm font-semibold text-ink/70" title="Price coming soon">
                        {PRICE_PLACEHOLDER}
                      </span>
                    </div>
                    {it.desc && <p className="mt-1 text-sm text-ink/70">{it.desc}</p>}
                    {it.quote && <p className="mt-1 text-sm font-semibold italic text-dragon">&ldquo;{it.quote}&rdquo;</p>}
                  </div>
                  <QtyControl id={key} name={it.name} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
