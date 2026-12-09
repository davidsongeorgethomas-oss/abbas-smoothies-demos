"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND, CROFFLE_CHAPTERS, FEATURED, HOURS, MENU, PRICE_PLACEHOLDER, fmtTime } from "@/lib/data";
import { useOrder } from "@/lib/order";
import { LoopVideo } from "./LoopVideo";
import { ScrollSequence } from "./ScrollSequence";
import { useStatus } from "./Chrome";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;

/* ------------------------------ helpers ------------------------------ */

/** Headline that rises line by line when scrolled into view. */
function Reveal({ text, className = "", as: Tag = "h2", id }: { text: string; className?: string; as?: "h2" | "h3" | "p"; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <Tag ref={ref} className={className} id={id}>
      {text.split("\n").map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={inView ? { y: "0%" } : {}}
            transition={{ duration: 1, ease, delay: i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

function AddButton({ id, name, price, className = "" }: { id: string; name: string; price?: string; className?: string }) {
  const o = useOrder();
  const [pop, setPop] = useState(false);
  return (
    <button
      onClick={() => {
        o.add({ id, name, price });
        setPop(true);
        setTimeout(() => setPop(false), 700);
      }}
      className={`btn btn-bone !h-10 !px-4 ${className}`}
      aria-label={`Add ${name} to order`}
      data-cursor="Add"
    >
      {pop ? "Added ✓" : "Add +"}
    </button>
  );
}

/* ------------------------------ ticker ------------------------------ */

export function Ticker() {
  const items = ["531 Richmond St", "London · Ontario", "Open till 2am Thu–Sat", "Every community deserves legendary smoozies", "A Shelby's brozer company"];
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="flip relative z-10 overflow-hidden border-y-[3px] border-[#16120e] bg-[#FF5A1F] py-4" aria-hidden>
      <div className="ticker flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} className="mono flex items-center gap-10 whitespace-nowrap text-bone/85">
            {t}
            <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-flame" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ lineup ------------------------------ */
// Products land one by one, like hands placing jars on a table (stop-motion feel).

export function Lineup() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".lu-card").forEach((c, i) => {
        gsap.from(c, {
          y: 90,
          rotate: i % 2 ? 2.5 : -2.5,
          opacity: 0,
          duration: 0.9,
          ease: "steps(6)", // stepped = stop-motion
          scrollTrigger: { trigger: c, start: "top 88%" },
        });
        const img = c.querySelector(".lu-img");
        if (img)
          gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="lineup" className="flip relative bg-[var(--lineup-bg)] transition-colors duration-500 px-4 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Reveal text={"Real jars.\nReal fruit.\nNo filters."} className="display mt-6 text-[17vw] md:text-[9.5rem]" />
          </div>
          <p className="serif max-w-sm text-2xl text-bone/85 md:pb-4 md:text-3xl">Everything here is made at za counter on Richmond St. Tap add, show us at za till.</p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((f, i) => (
            <article key={f.id} className="lu-card group" data-cursor="Add">
              <div className="noflip relative aspect-[4/5] overflow-hidden rounded-[18px] border-[3px] border-[#16120e] bg-coal shadow-[8px_10px_0_#16120e] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.img}
                  alt={f.name}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: f.pos ?? "50% 50%" }}
                  className={`lu-img absolute inset-0 h-[116%] w-full -translate-y-[8%] ${f.cutout ? "object-contain p-[12%] drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]" : "object-cover"}`}
                  
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <span className="mono absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1 text-bone backdrop-blur">{f.tag}</span>
                <span className="mono absolute right-3 top-3 text-bone/85">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="display text-3xl md:text-4xl">{f.name}</h3>
                  <p className="mt-2 text-sm text-bone/85">{f.desc}</p>
                  <p className="mono mt-3 text-bone">
                    {f.price ?? PRICE_PLACEHOLDER}
                    {f.note && <span className="mt-1 block normal-case tracking-normal text-bone/85">{f.note}</span>}
                  </p>
                </div>
                <AddButton id={f.id} name={f.name} price={f.price} className="mt-1 shrink-0" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ brand film ------------------------------ */

export function Film() {
  const panels = [
    { name: "film-iron", t: "Pressed", s: "Croissant into za waffle iron" },
    { name: "film-pour", t: "Poured", s: "Soft serve, then za chocolate" },
    { name: "film-bite", t: "Devoured", s: "Usually before za door" },
  ];
  return (
    <section className="band-film flip relative overflow-hidden bg-[var(--film-bg)] transition-colors duration-500 px-4 py-28 md:px-8 md:py-36" aria-labelledby="film-h">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-bone/10 pt-10">
          <Reveal as="h2" id="film-h" text={"Made in-house.\nEvery jar. Every croffle."} className="display text-[12vw] md:text-[6.5rem]" />
          <p className="mono max-w-xs text-bone/85">Footage from za shop · @abbassmoothies</p>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0" data-lenis-prevent-touch>
          {panels.map((p, i) => (
            <figure key={p.name} className="noflip relative aspect-[9/16] border-[3px] border-[#16120e] shadow-[10px_12px_0_#16120e] rounded-[18px] w-[78vw] shrink-0 snap-center overflow-hidden bg-coal md:w-auto">
              <LoopVideo name={p.name} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" />
              <span className="mono absolute left-4 top-4 text-bone/80">0{i + 1} / 03</span>
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="display text-6xl">{p.t}</p>
                <p className="serif mt-1 text-2xl text-bone/80">{p.s}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ favourite colour ------------------------------ */

export function Colour() {
  return (
    <section className="flip relative overflow-hidden bg-[#6FCBF2] px-4 py-28 md:px-8 md:py-40" aria-labelledby="colour-h">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <div>
          <Reveal as="h2" id="colour-h" text={"“What's your\nfavourite colour?”"} className="display mt-6 text-[13vw] md:text-[7.5rem]" />
          <p className="display mt-8 text-[9vw] text-flame md:text-7xl">Me:</p>
          <p className="serif mt-6 max-w-md text-2xl text-bone/85 md:text-3xl">Dragonfruit pink. Mango gold. Vanilla in za middle. Why pick one, my friend?</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <AddButton id="feat:mango-dragon" name="Mango Dragon" className="!h-12 !px-6" />
            <a href="#menu" className="btn btn-ghost">
              All fifty fifties
            </a>
          </div>
        </div>
        <div className="noflip relative mx-auto aspect-[4/5] w-full max-w-[560px] rotate-2 overflow-hidden rounded-[22px] border-[3px] border-[#16120e] shadow-[14px_16px_0_#16120e]">
          <LoopVideo name="colour" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <span className="mono absolute bottom-4 left-4 flex items-center gap-2 text-bone/80">
            <span className="blink h-2 w-2 rounded-full bg-flame" /> Live from za counter
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ croffles ------------------------------ */

const crChapterAt = (f: number) => Math.max(0, CROFFLE_CHAPTERS.findIndex((c) => f >= c.from && f <= c.to));

export function Croffles() {
  const [ch, setCh] = useState(0);
  const c = CROFFLE_CHAPTERS[ch];
  const signature = MENU.find((m) => m.id === "signature-croffles")!;
  const classic = MENU.find((m) => m.id === "classic-croffles")!;
  const cheese = MENU.find((m) => m.id === "cheesecake-croffles")!;

  return (
    <div id="croffles" className="bg-[#F2A93B]">
      <ScrollSequence
        name="croffle"
        count={86}
        heightVh={200}
        label="Croffles, drizzled"
        onFrame={({ frame }) => {
          const i = crChapterAt(frame);
          setCh((p) => (p === i ? p : i));
        }}
        className="flip"
        ambient={false}
        vignette={false}
        panelClassName="absolute inset-0 overflow-hidden md:inset-y-[7svh] md:left-auto md:right-[7vw] md:w-[min(48svh,40vw)] md:rotate-[2deg] md:rounded-[22px] md:border-[3px] md:border-[#16120e] md:shadow-[14px_16px_0_#16120e]"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F2A93B] via-[#F2A93B]/50 to-transparent md:hidden" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-24 md:inset-y-0 md:left-[6vw] md:right-auto md:flex md:w-[46vw] md:flex-col md:justify-center md:p-0">
          <p className="display mt-6 text-[19vw] md:text-[10rem]">Croffles</p>
          <AnimatePresence mode="wait">
            <motion.div key={c.n} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease }}>
              <p className="serif mt-4 text-4xl md:text-6xl">
                <span className="mono mr-3 align-middle not-italic text-flame">{c.n}</span>
                {c.title}
              </p>
              <p className="mt-3 max-w-md text-lg text-bone/85">{c.line}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap gap-3">
            <AddButton id="signature-croffles:Bistachio" name="Bistachio Croffle" className="!h-12 !px-6" />
            <a href="#croffle-list" className="btn btn-ghost">
              All 15 croffles
            </a>
          </div>
        </div>
      </ScrollSequence>

      <section id="croffle-list" className="flip bg-[#FFF1DD] px-4 py-24 md:px-8 md:py-32" aria-label="Croffle menu">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="noflip relative aspect-[4/5] overflow-hidden rounded-[22px] border-[3px] border-[#16120e] shadow-[12px_14px_0_#16120e] lg:sticky lg:top-24 lg:aspect-auto lg:h-[80svh]">
            <LoopVideo name="croffle-table" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <p className="serif absolute bottom-5 left-5 text-3xl">Fifteen ways. All legendary.</p>
          </div>
          <div className="grid gap-12">
            {[signature, classic, cheese].map((cat) => (
              <div key={cat.id}>
                <div className="flex items-baseline justify-between border-b border-bone/15 pb-3">
                  <h3 className="display text-5xl">{cat.label}</h3>
                  <span className="mono text-bone/85">{cat.items.length} options</span>
                </div>
                <ul>
                  {cat.items.map((it) => (
                    <li key={it.name} className="group flex items-center justify-between gap-4 border-b border-bone/10 py-4">
                      <div>
                        <p className="text-xl font-semibold transition-colors group-hover:text-flame">{it.name}</p>
                        {it.desc && <p className="text-sm text-bone/80">{it.desc}</p>}
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="mono text-bone/85">{PRICE_PLACEHOLDER}</span>
                        <AddButton id={`${cat.id}:${it.name}`} name={`${it.name} ${cat.id.includes("cheese") ? "Cheesecake Croffle" : "Croffle"}`} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ bistachio ------------------------------ */

export function Bistachio() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 65%", end: "center 45%", scrub: 0.8 } })
        .from(".bi-q", { opacity: 0, y: 40 })
        .from(".bi-dots span", { opacity: 0, stagger: 0.2 })
        .from(".bi-word span", { yPercent: 110, stagger: 0.06, ease: "back.out(2)" });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="flip relative overflow-hidden bg-[#A8D45E] px-4 py-28 md:px-8 md:py-40" aria-labelledby="bi-h">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-[1fr_1.1fr]">
        <div className="noflip relative order-2 mx-auto aspect-[9/16] w-full max-w-[420px] -rotate-2 overflow-hidden rounded-[22px] border-[3px] border-[#16120e] shadow-[14px_16px_0_#16120e] md:order-1">
          <LoopVideo name="bistachio" className="absolute inset-0 h-full w-full object-cover" />
          <span className="mono absolute left-4 top-4 text-bone/80">Hand-drawn jar · Bistachio milkshake</span>
        </div>
        <div className="order-1 md:order-2">
          <p className="bi-q serif text-4xl text-bone/85 md:text-6xl">
            Abbas&apos;s favourite nut is
            <span className="bi-dots">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          </p>
          <h2 id="bi-h" aria-label="Za Bistachio" className="display mt-6 flex flex-wrap gap-x-[0.22em] overflow-hidden text-[19vw] text-bone md:text-[clamp(5rem,8.5vw,9.5rem)]">
            {["ZA", "BISTACHIO"].map((w) => (
              <span key={w} className="bi-word inline-flex whitespace-nowrap" aria-hidden>
                {w.split("").map((c, i) => (
                  <span key={i} className="inline-block">
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-md text-lg text-bone/85">Premium pistachios, milk, cream and house-made pistachio drizzle. It runs thick. Only 3abeets use a sboon. Don&apos;t be 3abeet.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AddButton id="feat:bistachio-shake" name="Bistachio Milkshake" className="!h-12 !px-6" />
            <AddButton id="signature-croffles:Bistachio" name="Bistachio Croffle" className="!h-12 !px-6 !bg-transparent !text-bone border border-bone/35" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ menu ------------------------------ */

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
    <section id="menu" className="relative bg-bone px-4 py-28 text-ink md:px-8 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Reveal text={"What are we\nhaving, my friend?"} className="display mt-6 text-[13vw] md:text-[8rem]" />
          </div>
          <p className="mono max-w-[16rem] text-ink/60">Prices confirmed at za counter. Add items to build your pickup order.</p>
        </div>

        <div className="no-scrollbar -mx-4 mt-12 overflow-x-auto px-4 md:mx-0 md:px-0" data-lenis-prevent>
          <div role="tablist" aria-label="Menu categories" className="flex w-max gap-2 md:w-auto md:flex-wrap">
            {MENU.map((m, i) => (
              <button
                key={m.id}
                ref={(b) => void (tabs.current[i] = b)}
                role="tab"
                id={`t-${m.id}`}
                aria-selected={i === active}
                aria-controls={`p-${m.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`mono relative h-11 whitespace-nowrap rounded-full border px-5 transition-colors ${i === active ? "border-ink text-bone" : "border-ink/25 text-ink/70 hover:border-ink"}`}
              >
                {i === active && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease }} />}
                <span className="relative">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" id={`p-${cat.id}`} aria-labelledby={`t-${cat.id}`} className="mt-10">
          <p className="serif text-3xl text-ink/70 md:text-4xl">{cat.blurb}</p>
          <ul className="mt-8 border-t border-ink/15">
            {cat.items.map((it, i) => (
              <motion.li
                key={cat.id + it.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03, duration: 0.5, ease }}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-ink/15 py-5 md:grid-cols-[3rem_1fr_auto_auto] md:gap-8"
              >
                <span className="mono hidden text-ink/40 md:block">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">{it.name}</h3>
                  {it.desc && <p className="mt-1 text-ink/65">{it.desc}</p>}
                  {it.quote && <p className="serif mt-1 text-xl text-[#b3360a]">“{it.quote}”</p>}
                </div>
                <span className="mono hidden text-ink/50 md:block">{PRICE_PLACEHOLDER}</span>
                <MenuAdd id={`${cat.id}:${it.name}`} name={it.name} />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function MenuAdd({ id, name }: { id: string; name: string }) {
  const o = useOrder();
  const qty = o.lines.find((l) => l.id === id)?.qty ?? 0;
  return qty > 0 ? (
    <div className="flex items-center gap-1 rounded-full border border-ink/30 p-1">
      <button onClick={() => o.setQty(id, qty - 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/10" aria-label={`Remove one ${name}`}>
        −
      </button>
      <span className="mono w-5 text-center">{qty}</span>
      <button onClick={() => o.setQty(id, qty + 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/10" aria-label={`Add one ${name}`}>
        +
      </button>
    </div>
  ) : (
    <button onClick={() => o.add({ id, name })} className="btn !h-11 !px-5 bg-ink text-bone [&::before]:bg-flame hover:text-ink" aria-label={`Add ${name} to order`} data-cursor="Add">
      Add +
    </button>
  );
}

/* ------------------------------ visit ------------------------------ */

export function Visit() {
  const s = useStatus();
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapsQuery)}`;
  const map = `https://www.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&z=16&output=embed`;
  return (
    <section id="visit" className="relative overflow-hidden bg-ink" aria-labelledby="visit-h">
      <div className="relative h-[70svh] min-h-[480px] overflow-hidden md:h-[85svh]">
        <LoopVideo name="store" className="absolute inset-0 h-full w-full object-cover" label="Inside Abbas' Smoothies" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1500px] px-4 pb-10 md:px-8 md:pb-16">
          <Reveal as="h2" id="visit-h" text={"Open late.\nCome through."} className="display mt-6 text-[17vw] md:text-[10rem]" />
          {s && (
            <p className="mono mt-6 inline-flex items-center gap-3 rounded-full border border-bone/20 bg-ink/50 px-4 py-2 backdrop-blur">
              <span className={`h-2 w-2 rounded-full ${s.open ? "blink bg-[#3ddc84]" : "bg-flame"}`} />
              {s.open ? "Open now" : "Closed"} · {s.label}
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-20 md:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <address className="not-italic">
            <p className="display text-6xl">{BRAND.address.street}</p>
            <p className="serif mt-2 text-3xl text-bone/85">
              Downtown {BRAND.address.city}, {BRAND.address.region} {BRAND.address.postal}
            </p>
          </address>
          <table className="mt-10 w-full">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                const h = HOURS[d];
                const today = s?.today === d;
                return (
                  <tr key={d} className={`border-b border-bone/10 ${today ? "text-bone" : "text-bone/85"}`}>
                    <th scope="row" className="mono py-3 text-left font-normal">
                      {h.day}
                      {today && <span className="ml-3 text-flame">Today</span>}
                    </th>
                    <td className="mono py-3 text-right">
                      {fmtTime(h.open)} – {fmtTime(h.close)}
                      {h.close > 1440 && <span className="ml-2 text-flame">late</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={dir} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
              Get directions ↗
            </a>
            <a href={`mailto:${BRAND.email}`} className="btn btn-ghost">
              Email us
            </a>
            {BRAND.phone ? (
              <a href={`tel:${BRAND.phone.tel}`} className="btn btn-ghost">
                Call {BRAND.phone.display}
              </a>
            ) : (
              <span className="mono inline-flex h-[3.25rem] items-center rounded-full border border-dashed border-bone/20 px-5 text-bone/85">Phone · coming soon</span>
            )}
          </div>
        </div>
        <div className="hud relative min-h-[420px] overflow-hidden rounded-[4px]">
          <iframe
            title={`Map of ${BRAND.mapsQuery}`}
            src={map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full [filter:invert(0.92)_hue-rotate(180deg)_grayscale(0.4)_contrast(0.9)]"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ footer ------------------------------ */

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const pics = ["/media/img/mix-final.webp", "/media/img/croffle-nutella.webp", "/media/img/bistachio-wall.webp", "/media/img/store-counter.webp", "/media/img/lineup.webp", "/media/img/croffle-pistachio.webp"];
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 md:pb-10">
      <div className="mx-auto max-w-[1500px] px-4 pt-24 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-bone/10 pt-10">
          <div>
            <p className="mono text-bone/85">Seen by millions on Instagram</p>
            <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="display link-u mt-3 inline-block text-[11vw] md:text-[7rem]" data-cursor="Follow">
              {BRAND.instagramHandle}
            </a>
          </div>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-flame">
            Follow ↗
          </a>
        </div>
        <ul className="no-scrollbar mt-10 flex gap-3 overflow-x-auto md:grid md:grid-cols-6" data-lenis-prevent-touch>
          {pics.map((p) => (
            <li key={p} className="shrink-0">
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square w-40 overflow-hidden rounded-[4px] md:w-auto" data-cursor="View">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="sr-only">Abbas&apos; Smoothies on Instagram</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/img/logo-white.png" alt="Abbas Legendary Smoothies" className="w-56 md:w-72" loading="lazy" />
          <div className="mono grid content-start gap-2 text-bone/85">
            <a href="#top" className="link-u w-fit">Za Mix</a>
            <a href="#lineup" className="link-u w-fit">Lineup</a>
            <a href="#croffles" className="link-u w-fit">Croffles</a>
            <a href="#menu" className="link-u w-fit">Menu</a>
            <a href="#visit" className="link-u w-fit">Visit</a>
          </div>
          <div className="mono grid content-start gap-2 text-bone/85">
            <span>{BRAND.address.street}, {BRAND.address.city}</span>
            <a href={`mailto:${BRAND.email}`} className="link-u w-fit normal-case">{BRAND.email}</a>
            <a href={BRAND.shelbys} target="_blank" rel="noopener noreferrer" className="link-u w-fit">A Shelby&apos;s Shawarma brozer company ↗</a>
          </div>
        </div>
        <div className="mono mt-16 flex flex-wrap justify-between gap-4 border-t border-bone/10 pt-6 text-bone/85">
          <span>© {year ?? ""} Abbas&apos; Smoothies</span>
          <span>No sboons were harmed</span>
        </div>
      </div>
    </footer>
  );
}
