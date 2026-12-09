const ITEMS = ["Za best in za west", "Abbas is genius", "Fifty fifty", "Open late", "Ice cream in za middle", "Don't be 3abeet", "Zis guy is out of control"];

/** A plain, level ticker: small caps text, generous spacing, no icons. */
export function Marquee({ className = "", reverse = false }: { className?: string; reverse?: boolean; tilt?: number }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className={`relative z-10 overflow-hidden border-y border-current/20 py-3.5 ${className}`} aria-hidden>
      <div className={`marquee-track flex w-max ${reverse ? "reverse" : ""}`} style={{ animationDuration: "60s" }}>
        {row.map((t, i) => (
          <span key={i} className="whitespace-nowrap px-10 text-xs font-bold uppercase tracking-[0.28em] md:text-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
