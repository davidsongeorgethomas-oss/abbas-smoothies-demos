"use client";

// Mutable store read inside useFrame (no React re-renders per scroll tick).
export const heroStore = {
  progress: 0, // 0..FLAVOURS.length-1
  mouse: { x: 0, y: 0 }, // -1..1
};

export type Quality = "high" | "low" | "none";

let cached: Quality | null = null;

export function detectQuality(): Quality {
  if (cached) return cached;
  if (typeof window === "undefined") return "none";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gl = false;
  try {
    const c = document.createElement("canvas");
    gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    gl = false;
  }
  if (!gl || reduce) return (cached = "none");
  // Software-only WebGL (no GPU): show the static illustration instead of burning the CPU.
  try {
    const c = document.createElement("canvas");
    const ctx = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    const ext = ctx?.getExtension("WEBGL_debug_renderer_info");
    const renderer = ext && ctx ? String(ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) return (cached = "none");
  } catch {}
  const nav = navigator as Navigator & { deviceMemory?: number };
  const weak =
    window.innerWidth < 768 ||
    (nav.hardwareConcurrency ?? 8) <= 4 ||
    (nav.deviceMemory ?? 8) <= 4;
  return (cached = weak ? "low" : "high");
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
