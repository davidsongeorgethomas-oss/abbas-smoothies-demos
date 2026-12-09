"use client";

import { useEffect, useState } from "react";

/**
 * Colour chooser for the owner demo. A small pill bottom-left opens a list of
 * palettes; each one sets html[data-palette] and the CSS in globals.css does
 * the rest. The choice is remembered (localStorage) and ?palette=<key> in the
 * URL applies one directly. ?nocolours hides the chooser.
 */
type Opt = { key: string; name: string; sw: string[]; dark?: boolean };
const OPTIONS: Opt[] = [
  { key: "current", name: "Current (bright)", sw: ["#ffb000", "#ff4f9a"] },
  { key: "diner", name: "50s Diner", sw: ["#e8b23a", "#e06b5b"] },
  { key: "sunset", name: "70s Sunset", sw: ["#e5a04a", "#d08a62"] },
  { key: "sage", name: "Sage & Rose", sw: ["#b9c49a", "#e3a8a0"] },
  { key: "teal", name: "Retro Teal", sw: ["#7fb8ae", "#f0b65e"] },
  { key: "cola", name: "Cream & Cola", sw: ["#efe3c8", "#e06b4e"] },
  { key: "mustard", name: "Mustard & Mint", sw: ["#d9a441", "#8fae9b"] },
  { key: "oxblood", name: "Oxblood & Forest", sw: ["#5b1f24", "#1f3a2e"], dark: true },
  { key: "midnight", name: "Midnight & Mustard", sw: ["#1b2638", "#3a2a14"], dark: true },
];
const STORE = "abbas-cin-palette";

function apply(key: string) {
  if (key === OPTIONS[0].key) document.documentElement.removeAttribute("data-palette");
  else document.documentElement.setAttribute("data-palette", key);
}

function Swatch({ o }: { o: Opt }) {
  return (
    <span className="flex shrink-0 overflow-hidden rounded-full border border-black/15">
      {o.sw.map((c, i) => (
        <span key={i} className="h-5 w-3.5" style={{ background: c }} />
      ))}
    </span>
  );
}

function Row({ o, on, choose }: { o: Opt; on: boolean; choose: (k: string) => void }) {
  return (
    <li>
      <button
        onClick={() => choose(o.key)}
        aria-pressed={on}
        className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left text-[13px] font-semibold transition-colors duration-150 active:scale-[0.98] ${on ? "bg-black/[0.08]" : "hover:bg-black/[0.04]"}`}
      >
        <Swatch o={o} />
        {o.name}
        {on && <span className="ml-auto text-xs" aria-hidden>✓</span>}
      </button>
    </li>
  );
}

export function ColourChooser() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(OPTIONS[0].key);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    let p = q.get("palette");
    if (!p) try { p = localStorage.getItem(STORE); } catch {}
    if (p && OPTIONS.some((o) => o.key === p)) {
      setSel(p);
      apply(p);
    }
    setShow(!q.has("nocolours"));
    setOpen(q.has("review"));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!show) return null;

  const choose = (key: string) => {
    setSel(key);
    apply(key);
    try { localStorage.setItem(STORE, key); } catch {}
    const u = new URL(window.location.href);
    u.searchParams.set("palette", key);
    window.history.replaceState(null, "", u);
  };
  const cur = OPTIONS.find((o) => o.key === sel) ?? OPTIONS[0];
  const light = OPTIONS.filter((o) => !o.dark);
  const dark = OPTIONS.filter((o) => o.dark);

  return (
    <div className="bottom-20 left-3 md:bottom-6 md:left-6 fixed z-[60] font-sans text-[#16120e]" style={{ fontFamily: "system-ui, sans-serif" }}>
      {open && (
        <div id="colour-panel" role="region" aria-label="Colour options" className="mb-2 w-60 origin-bottom-left animate-[ccIn_180ms_cubic-bezier(0.23,1,0.32,1)] rounded-2xl border border-black/10 bg-white/95 p-2.5 shadow-2xl backdrop-blur">
          <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-black/55">Light</p>
          <ul className="grid gap-0.5">{light.map((o) => <Row key={o.key} o={o} on={sel === o.key} choose={choose} />)}</ul>
          {dark.length > 0 && (
            <>
              <p className="px-2 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-black/55">Dark</p>
              <ul className="grid gap-0.5">{dark.map((o) => <Row key={o.key} o={o} on={sel === o.key} choose={choose} />)}</ul>
            </>
          )}
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="colour-panel"
        className="flex items-center gap-2 rounded-full border border-black/10 bg-white/95 py-1.5 pl-1.5 pr-3.5 text-[13px] font-bold shadow-xl backdrop-blur transition-transform duration-150 active:scale-[0.97]"
      >
        <Swatch o={cur} />
        Colours
      </button>
    </div>
  );
}
