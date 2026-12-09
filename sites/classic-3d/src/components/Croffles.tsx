"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MENU } from "@/lib/data";
import { ScrollSequence } from "./ScrollSequence";
import { LoopVideo } from "./LoopVideo";
import { AddButton, useOrder } from "./OrderSheet";

// Frame ranges of the real drizzle footage (86 frames).
const STAGES = [
  { to: 29, sticker: "Chocolate, poured slow", line: "Za croissant gets pressed in za waffle iron. Then za chocolate." },
  { to: 58, sticker: "Brownie shunks!", line: "Brownie pieces, then white chocolate dropped by hand." },
  { to: 78, sticker: "Za Bistachio. Obviously.", line: "Pistachio cream, white drizzle, crushed bistachio." },
  { to: 85, sticker: "Pick yours, my friend", line: "Fifteen croffles. Tap one to add it to your order." },
];
const stageAt = (f: number) => STAGES.findIndex((s) => f <= s.to);

const TOPPINGS = [
  { name: "Bistachio", color: "#9CC65A" },
  { name: "Brownie", color: "#5B3018" },
  { name: "Nutella", color: "#4A2614" },
  { name: "Lotus Biscoff", color: "#C88A45" },
  { name: "Oreo", color: "#1E1A18" },
  { name: "Salted Caramel", color: "#E8A64A" },
  { name: "Reese's", color: "#F28C28" },
  { name: "Chocolate Flake", color: "#7B4A2A" },
];

const CLASSIC = MENU.find((m) => m.id === "classic-croffles")!.items.map((i) => i.name);
const CHEESE = MENU.find((m) => m.id === "cheesecake-croffles")!.items.map((i) => i.name);

export function Croffles() {
  const [stage, setStage] = useState(0);
  const o = useOrder();
  const s = STAGES[Math.max(0, stage)];

  return (
    <div id="croffles" style={{ background: "radial-gradient(120% 80% at 30% 40%, #FFD68A 0%, #F2B04E 45%, #D9861F 100%)" }}>
      <ScrollSequence
        name="croffle"
        count={86}
        heightVh={320}
        label="Croffles being drizzled"
        ambient={false}
        onFrame={({ frame }) => {
          const i = stageAt(frame);
          setStage((p) => (p === i ? p : i));
        }}
        panelClassName="absolute left-1/2 top-[13svh] h-[42svh] aspect-[9/16] -translate-x-1/2 overflow-hidden rounded-[2rem] border-[4px] border-ink shadow-[0_28px_56px_-24px_rgba(22,18,14,0.55)] md:left-[30%] md:top-1/2 md:h-[80svh] md:-translate-y-1/2"
      >
        {/* stage sticker */}
        <div className="pointer-events-none absolute left-1/2 top-[8svh] z-10 -translate-x-1/2 md:left-[30%] md:top-[8svh]">
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              initial={{ scale: 0.4, rotate: -14, opacity: 0 }}
              animate={{ scale: 1, rotate: -4, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
              className="sticker font-display whitespace-nowrap rounded-2xl bg-cream px-4 py-2 text-xl md:text-2xl"
            >
              {s.sticker}
            </motion.p>
          </AnimatePresence>
        </div>
        {/* progress dots */}
        <div className="absolute bottom-[3.5svh] left-[30%] z-10 hidden -translate-x-1/2 gap-1.5 md:flex" aria-hidden>
          {STAGES.map((_, i) => (
            <span key={i} className={`h-2.5 rounded-full border-2 border-ink transition-all duration-300 ${i <= stage ? "w-8 bg-ink" : "w-2.5 bg-cream"}`} />
          ))}
        </div>

        {/* copy */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-6 md:inset-y-0 md:left-auto md:right-0 md:flex md:w-[46%] md:flex-col md:justify-center md:pb-0 md:pr-10">
          <h2 className="font-display text-6xl text-ink md:text-9xl">Za Croffles</h2>
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="mt-2 max-w-md text-base font-semibold text-ink/85 md:text-lg"
            >
              {s.line}
            </motion.p>
          </AnimatePresence>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Add a signature croffle">
            {TOPPINGS.map((t) => {
              const id = `signature-croffles:${t.name}`;
              const qty = o.lines.find((l) => l.id === id)?.qty ?? 0;
              return (
                <motion.button
                  key={t.name}
                  whileTap={{ scale: 0.85, rotate: -6 }}
                  whileHover={{ y: -3 }}
                  onClick={() => o.add({ id, name: `${t.name} Croffle` })}
                  className={`sticker-sm flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold md:text-base ${qty ? "bg-ink text-cream" : "bg-cream"}`}
                  aria-label={`Add ${t.name} croffle`}
                >
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-ink" style={{ background: t.color }} aria-hidden />
                  {t.name}
                  <span className="font-display">{qty ? `×${qty}` : "+"}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </ScrollSequence>

      {/* classic + cheesecake strip with real table footage */}
      <section className="px-5 pb-24 md:px-8" aria-label="More croffles">
        <div className="sticker mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-cream md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative aspect-[4/5] md:aspect-auto">
            <LoopVideo name="croffle-table" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="grid gap-8 p-6 md:p-10">
            {[
              { t: "Classic", items: CLASSIC, cat: "classic-croffles", suffix: "Croffle" },
              { t: "Cheesecake", items: CHEESE, cat: "cheesecake-croffles", suffix: "Cheesecake Croffle" },
            ].map((g) => (
              <div key={g.t}>
                <h3 className="font-display text-4xl">{g.t}</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {g.items.map((n) => (
                    <li key={n} className="flex items-center justify-between gap-3 rounded-2xl border-2 border-ink/15 bg-white px-4 py-2.5">
                      <span className="font-bold">{n}</span>
                      <AddButton id={`${g.cat}:${n}`} name={`${n} ${g.suffix}`} className="!px-3 !py-1 !text-sm bg-mango" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <a href="#menu" className="btn self-start bg-dragon text-cream">
              All 15 croffles →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
