"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/data";
import { Logo } from "./Logo";
import { Marquee } from "./Marquee";

// Real posts from @abbassmoothies.
const TILES: { label: string; bg: string; img: string; pos?: string }[] = [
  { label: "Za Abbas Mix", bg: "#121110", img: "/media/img/mix-final.webp", pos: "50% 60%" },
  { label: "Fifty fifty", bg: "#121110", img: "/media/img/lineup.webp" },
  { label: "Tornado", bg: "#121110", img: "/media/cut/jar-tornado.webp", pos: "50% 50%" },
  { label: "Za shakes", bg: "#121110", img: "/media/img/bistachio-wall.webp" },
  { label: "Za croffles", bg: "#121110", img: "/media/img/croffle-nutella.webp" },
  { label: "Za shop", bg: "#121110", img: "/media/img/store-counter.webp" },
];

function IgIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function InstaStrip() {
  return (
    <section aria-labelledby="ig-title" className="overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 md:px-8">
        <div>
          <h2 id="ig-title" className="font-display text-6xl md:text-8xl">
            {BRAND.instagramHandle}
          </h2>
        </div>
        <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="btn bg-dragon text-cream">
          <IgIcon className="h-5 w-5" /> Follow on Instagram
        </a>
      </div>
      <ul className="no-scrollbar mt-10 flex gap-4 overflow-x-auto px-5 pb-4 md:grid md:grid-cols-6 md:overflow-visible md:px-8" data-lenis-prevent-touch>
        {TILES.map((t, i) => (
          <li key={t.label} className="shrink-0">
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker-sm group relative flex w-44 flex-col overflow-hidden rounded-3xl p-2 transition-transform duration-300 hover:!rotate-0 hover:-translate-y-1 md:w-auto"
              style={{ background: t.bg, transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
            >
              <span className="block aspect-[4/5] overflow-hidden rounded-2xl border-[3px] border-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt="" loading="lazy" style={{ objectPosition: t.pos ?? "50% 50%" }} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="font-display mt-2 px-1 pb-1 text-xl">{t.label}</span>
              <span className="sr-only"> on Instagram</span>
              <span className="absolute inset-0 grid place-items-center bg-ink/70 text-cream opacity-0 transition group-hover:opacity-100">
                <IgIcon className="h-10 w-10" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative overflow-hidden bg-ink pt-6 text-cream">
      <Marquee className="bg-dragon text-cream" tilt={0} reverse />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div>
          <Logo invert className="w-48" />
          <p className="mt-6 max-w-sm text-lg font-semibold text-cream/80">Every community deserves legendary smoozies. Za best in za west, on Richmond St.</p>
          <p className="mt-4 text-sm text-cream/60">
            A Brozer Company of{" "}
            <a href={BRAND.shelbys} target="_blank" rel="noopener noreferrer" className="font-bold text-mango underline underline-offset-4">
              Shelby&apos;s Shawarma
            </a>
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-mango">Join za list</h2>
          <p className="mt-2 text-cream/70">New flavours, late-night deals. No spam, my friend.</p>
          {sent ? (
            <p className="font-display mt-4 text-2xl" role="status">
              You&apos;re in, my friend!
            </p>
          ) : (
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                // Demo only: not wired to a mailing list yet.
                setSent(true);
              }}
            >
              <label htmlFor="nl-email" className="sr-only">
                Email address
              </label>
              <input
                id="nl-email"
                type="email"
                required
                placeholder="you@email.com"
                className="min-w-0 flex-1 rounded-full border-[3px] border-cream bg-transparent px-4 py-2.5 font-semibold placeholder:text-cream/40"
              />
              <button className="btn !border-cream bg-mango text-ink !shadow-none">Join</button>
            </form>
          )}
        </div>
        <div>
          <h2 className="font-display text-2xl text-mango">Find us</h2>
          <address className="mt-2 not-italic text-cream/80">
            {BRAND.address.street}
            <br />
            {BRAND.address.city}, {BRAND.address.region} {BRAND.address.postal}
          </address>
          <a href={`mailto:${BRAND.email}`} className="mt-3 block font-semibold underline underline-offset-4">
            {BRAND.email}
          </a>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-bold">
            <IgIcon className="h-6 w-6" /> {BRAND.instagramHandle}
          </a>
        </div>
      </div>
      <div className="font-display pointer-events-none select-none px-2 text-center text-[26vw] leading-[0.75] text-cream/[0.06]" aria-hidden>
        ABBAS
      </div>
      <div className="border-t border-cream/15 px-5 py-5 text-center text-sm text-cream/50">
        © {year ?? ""} Abbas&apos; Smoothies. All rights reserved. No sboons were harmed.
      </div>
    </footer>
  );
}
