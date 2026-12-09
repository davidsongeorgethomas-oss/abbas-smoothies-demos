"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-scrubbed image sequence (the Apple-product-page technique).
 * Frames load progressively: first frame, then a coarse pass, then everything,
 * so scrubbing works early and sharpens as frames arrive.
 */
export type SeqState = { progress: number; frame: number };

type Props = {
  name: string; // folder under /media/seq
  count: number;
  heightVh: number; // scroll length
  className?: string;
  /** which frames to load first (e.g. the hero preloads immediately) */
  eager?: boolean;
  onFrame?: (s: SeqState) => void;
  onReady?: () => void;
  /** frame panel layout */
  panelClassName?: string;
  ambient?: boolean;
  vignette?: boolean;
  /** rendered behind the frame panel */
  backdrop?: React.ReactNode;
  children?: React.ReactNode; // overlays inside the sticky stage
  label: string;
};

function pad(n: number) {
  return String(n).padStart(3, "0");
}

export function ScrollSequence({
  name,
  count,
  heightVh,
  className = "",
  eager = false,
  onFrame,
  onReady,
  panelClassName = "",
  ambient = true,
  vignette = true,
  backdrop,
  children,
  label,
}: Props) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const amb = useRef<HTMLCanvasElement>(null);
  const cbs = useRef({ onFrame, onReady });
  cbs.current = { onFrame, onReady };

  useEffect(() => {
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const mobile = window.innerWidth < 768;
    const dir = `/media/seq/${name}/${mobile ? "m" : "d"}`;

    const imgs: (HTMLImageElement | null)[] = new Array(count).fill(null);
    const ok: boolean[] = new Array(count).fill(false);
    let target = 0;
    let shown = -1;
    let current = 0;
    let raf = 0;
    let alive = true;
    const ctx = cv.getContext("2d")!;
    const actx = amb.current?.getContext("2d") ?? null;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      shown = -1;
    };

    const nearest = (i: number) => {
      if (ok[i]) return i;
      for (let d = 1; d < count; d++) {
        if (i - d >= 0 && ok[i - d]) return i - d;
        if (i + d < count && ok[i + d]) return i + d;
      }
      return -1;
    };

    const draw = (i: number) => {
      const n = nearest(i);
      if (n < 0 || n === shown) return;
      const img = imgs[n]!;
      const cw = cv.width;
      const ch = cv.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      if (actx && amb.current) actx.drawImage(img, 0, 0, amb.current.width, amb.current.height);
      shown = n;
    };

    const load = (i: number) =>
      new Promise<void>((res) => {
        if (imgs[i]) return res();
        const im = new Image();
        im.decoding = "async";
        im.src = `${dir}/${pad(i + 1)}.webp`;
        imgs[i] = im;
        const done = () => {
          ok[i] = im.naturalWidth > 0;
          if (Math.abs(i - Math.round(current)) < 3 || shown < 0) shown = -1;
          res();
        };
        im.decode().then(done, done);
      });

    // Phones load every 2nd frame (half the data); the eased playhead hides the gap.
    const stride = mobile ? 2 : 1;
    const afterPageLoad = () =>
      new Promise<void>((res) => {
        const idle = () => {
          const w = window as Window;
          if (typeof w.requestIdleCallback === "function") w.requestIdleCallback(() => res(), { timeout: 1200 });
          else setTimeout(res, 200);
        };
        if (document.readyState === "complete") idle();
        else window.addEventListener("load", idle, { once: true });
      });

    const loadAll = async () => {
      await load(0);
      if (!alive) return;
      draw(0);
      cbs.current.onReady?.();
      // keep the first paint uncontested: the rest waits for page load + idle
      await afterPageLoad();
      if (!alive) return;
      // coarse pass, then fill
      const coarse = [];
      for (let i = 6; i < count; i += 6) coarse.push(i);
      coarse.push(count - 1);
      for (let k = 0; k < coarse.length; k += 4) await Promise.all(coarse.slice(k, k + 4).map(load));
      const rest = [];
      for (let i = stride; i < count; i += stride) if (!imgs[i]) rest.push(i);
      for (let k = 0; k < rest.length; k += 6) {
        if (!alive) return;
        await Promise.all(rest.slice(k, k + 6).map(load));
      }
    };

    // Hero loads immediately; later sequences wait until close to the viewport.
    let io: IntersectionObserver | null = null;
    if (eager) loadAll();
    else {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io?.disconnect();
            loadAll();
          }
        },
        { rootMargin: "150% 0px" },
      );
      io.observe(el);
    }

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    const trig = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        target = self.progress * (count - 1);
        cbs.current.onFrame?.({ progress: self.progress, frame: Math.round(target) });
      },
    });

    const tick = () => {
      // ease the playhead toward the scroll target for a buttery scrub
      current += (target - current) * 0.22;
      if (Math.abs(target - current) < 0.01) current = target;
      draw(Math.round(current));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      trig.kill();
      ro.disconnect();
      io?.disconnect();
    };
  }, [name, count, eager]);

  return (
    <section ref={section} className={`relative ${className}`} style={{ height: `${heightVh}svh` }} aria-label={label}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {ambient && (
          <canvas
            ref={amb}
            width={36}
            height={64}
            aria-hidden
            className="absolute inset-0 h-full w-full scale-125 opacity-60 blur-[60px] saturate-150"
          />
        )}
        {backdrop}
        {vignette && <div className="vignette pointer-events-none absolute inset-0" aria-hidden />}
        <div className={panelClassName}>
          {/* poster underneath for instant paint / LCP, canvas on top */}
          <picture>
            <source media="(max-width: 767px)" srcSet={`/media/seq/${name}/m/001.webp`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/media/seq/${name}/d/001.webp`}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority={eager ? "high" : "auto"}
              loading={eager ? "eager" : "lazy"}
            />
          </picture>
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        </div>
        {children}
      </div>
    </section>
  );
}
