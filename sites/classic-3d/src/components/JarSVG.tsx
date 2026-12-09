import { useId } from "react";

// Flat illustrated jar used for cards, fallbacks and the loader.
// colors: [top, middle, bottom]. fill: 0..1 how full the jar is.
export function JarSVG({
  colors,
  className = "",
  fill = 1,
  label = true,
  drips = true,
}: {
  colors: readonly [string, string, string] | [string, string, string];
  className?: string;
  fill?: number;
  label?: boolean;
  drips?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const [top, mid, bot] = colors;
  const innerTop = 60;
  const innerBottom = 228;
  const h = innerBottom - innerTop;
  const level = innerBottom - h * Math.max(0, Math.min(1, fill));
  return (
    <svg viewBox="0 0 160 250" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`c${id}`}>
          <path d="M28 58 Q24 58 24 70 L24 222 Q24 236 40 236 L120 236 Q136 236 136 222 L136 70 Q136 58 132 58 Z" />
        </clipPath>
        <linearGradient id={`g${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* liquid */}
      <g clipPath={`url(#c${id})`}>
        <rect x="0" y={level} width="160" height="250" fill={bot} />
        <rect x="0" y={Math.max(level, 118)} width="160" height="70" fill={mid} />
        <path d={`M0 ${Math.max(level, 118)} h160 v-2 H0z`} fill="#000" opacity=".06" />
        <rect x="0" y={level} width="160" height={Math.max(0, 128 - level)} fill={top} />
        {drips && level < 110 && (
          <g fill={top}>
            <rect x="36" y="110" width="9" height="40" rx="4.5" />
            <rect x="62" y="110" width="7" height="26" rx="3.5" />
            <rect x="96" y="110" width="10" height="48" rx="5" />
            <rect x="118" y="110" width="7" height="20" rx="3.5" />
          </g>
        )}
        {label && (
          <g>
            <rect x="24" y="176" width="112" height="44" fill="#fff6e6" />
            <rect x="24" y="176" width="112" height="44" fill="none" stroke="#16120e" strokeWidth="2" />
            <rect x="56" y="186" width="48" height="22" rx="7" fill="#16120e" />
            <text
              x="80"
              y="202"
              textAnchor="middle"
              fill="#fff6e6"
              style={{ fontFamily: "var(--font-lilita), Arial Black", fontSize: 13 }}
            >
              ABBAS
            </text>
          </g>
        )}
        <rect x="0" y="0" width="160" height="250" fill={`url(#g${id})`} />
      </g>
      {/* glass outline */}
      <path
        d="M28 58 Q24 58 24 70 L24 222 Q24 236 40 236 L120 236 Q136 236 136 222 L136 70 Q136 58 132 58 Z"
        fill="none"
        stroke="#16120e"
        strokeWidth="4"
      />
      {/* lid */}
      <rect x="22" y="22" width="116" height="38" rx="9" fill="#16120e" />
      <g stroke="#3a322b" strokeWidth="3">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={32 + i * 8} y1="28" x2={32 + i * 8} y2="54" />
        ))}
      </g>
      <rect x="30" y="26" width="30" height="4" rx="2" fill="#fff" opacity=".18" />
    </svg>
  );
}
