"use client";

import { useEffect, useRef } from "react";

/** Muted, inline loop that only downloads and plays while near the viewport. */
export function LoopVideo({ name, className = "", label }: { name: string; className?: string; label?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (el.preload !== "auto") {
            el.preload = "auto";
            el.src = `/media/video/${name}.mp4`;
          }
          if (!reduce) el.play().catch(() => {});
        } else el.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [name]);
  return (
    <video
      ref={v}
      className={className}
      poster={`/media/video/${name}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
