const ITEMS = ["Za best in za west", "Abbas is genius", "Fifty fifty", "Open late", "Ice cream in za middle", "Don't be 3abeet", "Zis guy is out of control"];

export function Marquee({ className = "", reverse = false, tilt = -2 }: { className?: string; reverse?: boolean; tilt?: number }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className={`relative z-10 overflow-hidden border-y-[3px] border-ink py-3 ${className}`} style={{ transform: `rotate(${tilt}deg) scale(1.04)` }} aria-hidden>
      <div className={`marquee-track flex w-max gap-8 ${reverse ? "reverse" : ""}`}>
        {row.map((t, i) => (
          <span key={i} className="font-display flex items-center gap-8 whitespace-nowrap text-3xl md:text-5xl">
            {t}
            <svg viewBox="0 0 24 24" className="h-7 w-7 md:h-9 md:w-9" fill="currentColor">
              <path d="M12 0l3 8.5 9 .5-7 5.6 2.4 8.9L12 18.4 4.6 23.5 7 14.6 0 9l9-.5z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
