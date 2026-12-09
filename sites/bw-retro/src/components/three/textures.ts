"use client";
import * as THREE from "three";

function fontFamily(varName: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

/** Wraparound jar label, drawn at runtime so it stays crisp and editable. */
export function makeLabelTexture() {
  const W = 2048;
  const H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const display = fontFamily("--font-lilita", "Arial Black, sans-serif");
  const sans = fontFamily("--font-dm", "Arial, sans-serif");

  g.fillStyle = "#fff6e6";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#16120e";
  g.lineWidth = 10;
  g.strokeRect(5, 18, W - 10, H - 36);

  // centre badge
  const bw = 620;
  const bh = 270;
  const bx = W / 2 - bw / 2;
  const by = H / 2 - bh / 2;
  g.fillStyle = "#16120e";
  g.beginPath();
  g.roundRect(bx, by, bw, bh, 70);
  g.fill();
  g.strokeStyle = "#fff6e6";
  g.lineWidth = 7;
  g.beginPath();
  g.roundRect(bx + 16, by + 16, bw - 32, bh - 32, 56);
  g.stroke();
  g.fillStyle = "#fff6e6";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `150px ${display}`;
  g.fillText("ABBAS", W / 2, H / 2 - 12);
  g.font = `700 30px ${sans}`;
  g.fillText("L E G E N D A R Y   S M O O T H I E S", W / 2, H / 2 + 82);

  // side copy
  g.fillStyle = "#16120e";
  g.textAlign = "center";
  g.font = `700 42px ${sans}`;
  g.fillText("EVERY", 390, 170);
  g.font = `italic 600 46px ${sans}`;
  g.fillText("community", 390, 228);
  g.font = `92px ${display}`;
  g.fillText("DESERVES", 390, 318);

  g.font = `86px ${display}`;
  g.fillText("LEGENDARY", W - 390, 210);
  g.fillText("SMOOZIES", W - 390, 300);
  g.font = `700 28px ${sans}`;
  g.fillText("ZA BEST IN ZA WEST", W - 390, 362);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Speckled texture for dragonfruit seeds / strawberry seeds. */
export function makeSpeckleTexture(base: string, dot: string, count = 260, size = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.fillStyle = dot;
  for (let i = 0; i < count; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    g.beginPath();
    g.ellipse(x, y, 2.2 + rnd() * 1.5, 3 + rnd() * 2, rnd() * Math.PI, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Soft round shadow, baked once. Much cheaper than a per-frame contact shadow. */
export function makeShadowTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(0,0,0,0.55)");
  grad.addColorStop(0.45, "rgba(0,0,0,0.28)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/** Golden waffle grid for the croffle top. */
export function makeWaffleTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 40, size / 2, size / 2, size * 0.7);
  grad.addColorStop(0, "#E9A946");
  grad.addColorStop(1, "#B86E1E");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const cells = 8;
  const step = size / cells;
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      const x = i * step + step * 0.16;
      const y = j * step + step * 0.16;
      const w = step * 0.68;
      const cg = g.createLinearGradient(x, y, x + w, y + w);
      cg.addColorStop(0, "#9A5514");
      cg.addColorStop(1, "#C77E2C");
      g.fillStyle = cg;
      g.beginPath();
      g.roundRect(x, y, w, w, 8);
      g.fill();
    }
  }
  // flaky streaks
  g.globalAlpha = 0.18;
  g.strokeStyle = "#FFE0A3";
  g.lineWidth = 3;
  for (let k = 0; k < 40; k++) {
    g.beginPath();
    const y = (k / 40) * size;
    g.moveTo(0, y);
    g.bezierCurveTo(size * 0.3, y + 12, size * 0.6, y - 12, size, y + 4);
    g.stroke();
  }
  g.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;

  // matching bump map: grid cells low, ridges high
  const b = document.createElement("canvas");
  b.width = b.height = size;
  const bg = b.getContext("2d")!;
  bg.fillStyle = "#fff";
  bg.fillRect(0, 0, size, size);
  bg.fillStyle = "#222";
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      bg.beginPath();
      bg.roundRect(i * step + step * 0.16, j * step + step * 0.16, step * 0.68, step * 0.68, 8);
      bg.fill();
    }
  }
  const bump = new THREE.CanvasTexture(b);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  return { map: tex, bump };
}
