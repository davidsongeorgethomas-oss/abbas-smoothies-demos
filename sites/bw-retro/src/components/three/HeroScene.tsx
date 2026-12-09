"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { FLAVOURS } from "@/lib/data";
import { heroStore, type Quality } from "@/lib/store";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { makeLabelTexture, makeShadowTexture, makeSpeckleTexture } from "./textures";

const smooth = (t: number) => t * t * (3 - 2 * t);
const FRUIT_FOR: Record<string, FruitKind> = {
  mango: "mango",
  dragon: "dragon",
  strawberry: "strawberry",
  bistachio: "pistachio",
};

type FruitKind = "mango" | "dragon" | "strawberry" | "pistachio";

const tmpA = new THREE.Color();
const tmpB = new THREE.Color();

function flavourAt(p: number, layer: number, out: THREE.Color) {
  const max = FLAVOURS.length - 1;
  const cp = Math.min(Math.max(p, 0), max);
  const i = Math.floor(cp);
  const j = Math.min(i + 1, max);
  const t = smooth(cp - i);
  tmpA.set(FLAVOURS[i].layers[layer]);
  tmpB.set(FLAVOURS[j].layers[layer]);
  return out.copy(tmpA).lerp(tmpB, t);
}

/* ---------------------------------- Jar ---------------------------------- */

function Jar({ quality, intro }: { quality: Quality; intro: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const dripMats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const born = useRef<number | null>(null);

  const glassGeo = useMemo(() => {
    const pts = [
      [0.001, -1.12],
      [0.82, -1.12],
      [0.95, -1.08],
      [1.0, -0.96],
      [1.0, 0.88],
      [0.97, 0.96],
      [0.93, 1.0],
      [0.93, 1.06],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 72);
  }, []);

  const labelTex = useMemo(() => makeLabelTexture(), []);
  const shadowTex = useMemo(() => makeShadowTexture(), []);
  // 60 lid ridges merged into a single draw call
  const ridgeGeo = useMemo(() => {
    const parts = Array.from({ length: 60 }, (_, i) => {
      const a = (i / 60) * Math.PI * 2;
      const g = new THREE.BoxGeometry(0.025, 0.28, 0.03);
      g.rotateY(a);
      g.translate(Math.sin(a) * 1.02, 0, Math.cos(a) * 1.02);
      return g;
    });
    return mergeGeometries(parts)!;
  }, []);
  const LABEL_ARC = 2.5;

  const drips = useMemo(
    () =>
      [
        { a: -0.55, len: 0.55, r: 0.055 },
        { a: -0.2, len: 0.32, r: 0.045 },
        { a: 0.18, len: 0.7, r: 0.06 },
        { a: 0.6, len: 0.4, r: 0.05 },
        { a: 1.4, len: 0.6, r: 0.055 },
        { a: -1.3, len: 0.45, r: 0.05 },
        { a: 2.4, len: 0.5, r: 0.05 },
        { a: -2.4, len: 0.62, r: 0.055 },
      ].map((d) => ({ ...d, x: Math.sin(d.a) * 0.925, z: Math.cos(d.a) * 0.925 })),
    [],
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (born.current === null) born.current = t;
    const age = t - born.current;
    const p = heroStore.progress;
    const m = heroStore.mouse;

    // colours
    mats.current.forEach((mat, i) => mat && flavourAt(p, i, mat.color));
    dripMats.current.forEach((mat) => mat && flavourAt(p, 0, mat.color));

    if (spin.current) {
      // one full turn per flavour change, plus a lazy idle sway
      const target = p * Math.PI * 2 + Math.sin(t * 0.6) * 0.12 + m.x * 0.35;
      spin.current.rotation.y = THREE.MathUtils.damp(spin.current.rotation.y, target, 6, dt);
      const tiltTarget = -m.y * 0.12 + Math.sin(t * 0.8) * 0.03;
      spin.current.rotation.x = THREE.MathUtils.damp(spin.current.rotation.x, tiltTarget, 5, dt);
      spin.current.rotation.z = THREE.MathUtils.damp(spin.current.rotation.z, -m.x * 0.06, 5, dt);
    }
    if (group.current) {
      // elastic pop-in on load
      const k = intro ? Math.min(age / 1.3, 1) : 1;
      const pop = k === 1 ? 1 : 1 - Math.pow(2, -9 * k) * Math.cos(k * 12);
      const bob = Math.sin(t * 1.1) * 0.06;
      group.current.scale.setScalar(Math.max(pop, 0.001));
      group.current.position.y = bob + (1 - k) * -0.6;
    }
  });

  return (
    <group ref={group}>
      <group ref={spin}>
        {/* liquid layers: bottom, middle (ice cream), top */}
        <mesh position={[0, -0.66, 0]}>
          <cylinderGeometry args={[0.93, 0.93, 0.88, 64]} />
          <meshStandardMaterial ref={(m) => void (mats.current[2] = m)} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[0.931, 0.931, 0.38, 64]} />
          <meshStandardMaterial ref={(m) => void (mats.current[1] = m)} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.93, 0.93, 0.68, 64]} />
          <meshStandardMaterial ref={(m) => void (mats.current[0] = m)} roughness={0.3} />
        </mesh>
        {drips.map((d, i) => (
          <mesh key={i} position={[d.x, 0.16 - d.len / 2, d.z]}>
            <capsuleGeometry args={[d.r, d.len, 6, 12]} />
            <meshStandardMaterial ref={(m) => void (dripMats.current[i] = m)} roughness={0.3} />
          </mesh>
        ))}

        {/* label */}
        <mesh position={[0, -0.58, 0]}>
          <cylinderGeometry args={[1.006, 1.006, 0.62, 72, 1, true, -LABEL_ARC / 2, LABEL_ARC]} />
          <meshStandardMaterial map={labelTex} roughness={0.6} side={THREE.FrontSide} />
        </mesh>

        {/* glass */}
        <mesh geometry={glassGeo} renderOrder={2}>
          {quality === "high" ? (
            <meshPhysicalMaterial
              transmission={1}
              thickness={0.25}
              roughness={0.03}
              ior={1.45}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.4}
              color="#ffffff"
              transparent
              opacity={1}
            />
          ) : (
            <meshPhysicalMaterial
              transparent
              opacity={0.22}
              roughness={0.05}
              clearcoat={1}
              envMapIntensity={2}
              color="#ffffff"
              depthWrite={false}
            />
          )}
        </mesh>

        {/* lid */}
        <group position={[0, 1.2, 0]}>
          <mesh>
            <cylinderGeometry args={[1.02, 1.02, 0.34, 72]} />
            <meshStandardMaterial color="#16120e" roughness={0.38} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.17, 0]} rotation-x={-Math.PI / 2}>
            <ringGeometry args={[0.6, 0.98, 64]} />
            <meshStandardMaterial color="#231d17" roughness={0.3} />
          </mesh>
          <mesh geometry={ridgeGeo}>
            <meshStandardMaterial color="#2b241d" roughness={0.5} />
          </mesh>
        </group>
      </group>
      <mesh position={[0, -1.3, 0]} rotation-x={-Math.PI / 2} scale={[3.4, 1.6, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.6} />
      </mesh>
    </group>
  );
}

/* --------------------------------- Fruit --------------------------------- */

function useFruitMaterials() {
  return useMemo(() => {
    const dragonTex = makeSpeckleTexture("#E0157A", "#1a0710", 300);
    const strawTex = makeSpeckleTexture("#E3263C", "#FFD54A", 160);
    strawTex.repeat.set(2, 1);
    return {
      mango: new THREE.MeshPhysicalMaterial({ color: "#FFA90A", roughness: 0.28, clearcoat: 0.6, sheen: 0.4 }),
      dragon: new THREE.MeshStandardMaterial({ map: dragonTex, roughness: 0.35 }),
      dragonSkin: new THREE.MeshStandardMaterial({ color: "#FF2E8E", roughness: 0.4 }),
      straw: new THREE.MeshPhysicalMaterial({ map: strawTex, roughness: 0.3, clearcoat: 0.8 }),
      leaf: new THREE.MeshStandardMaterial({ color: "#3E8E2F", roughness: 0.6, side: THREE.DoubleSide }),
      kernel: new THREE.MeshStandardMaterial({ color: "#8DBA4A", roughness: 0.5 }),
      shell: new THREE.MeshStandardMaterial({ color: "#E2CDA2", roughness: 0.7, side: THREE.DoubleSide }),
    };
  }, []);
}

type FruitDef = {
  kind: FruitKind;
  pos: [number, number, number];
  rot: [number, number, number];
  spd: number;
  phase: number;
  size: number;
};

function makeFruits(count: number): FruitDef[] {
  let s = 42;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const kinds: FruitKind[] = ["mango", "dragon", "strawberry", "pistachio"];
  const out: FruitDef[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rnd() * 0.5;
    const r = 1.85 + rnd() * 1.5;
    let x = Math.cos(a) * r * 1.35;
    let y = Math.sin(a) * r * 0.72;
    if (Math.abs(x) < 1.4 && Math.abs(y) < 1.6) x += Math.sign(x || 1) * 1.2;
    y = Math.max(-2.1, Math.min(2.1, y));
    out.push({
      kind: kinds[i % 4],
      pos: [x, y, -1.8 + rnd() * 2.6],
      rot: [rnd() * 6, rnd() * 6, rnd() * 6],
      spd: 0.4 + rnd() * 0.7,
      phase: rnd() * 10,
      size: 0.8 + rnd() * 0.5,
    });
  }
  return out;
}

function Fruit({ def, mats }: { def: FruitDef; mats: ReturnType<typeof useFruitMaterials> }) {
  const ref = useRef<THREE.Group>(null);
  const strawGeo = useMemo(() => {
    const pts = [
      [0.001, -0.24],
      [0.08, -0.2],
      [0.15, -0.1],
      [0.19, 0.02],
      [0.18, 0.12],
      [0.12, 0.18],
      [0.001, 0.19],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const active = FRUIT_FOR[FLAVOURS[Math.round(heroStore.progress)]?.key ?? "mango"] === def.kind;
    g.position.y = def.pos[1] + Math.sin(t * def.spd + def.phase) * 0.14;
    g.rotation.x += dt * def.spd * 0.35;
    g.rotation.y += dt * def.spd * 0.5;
    const target = def.size * (active ? 1.35 : 0.8);
    const s = THREE.MathUtils.damp(g.scale.x, target, 4, dt);
    g.scale.setScalar(s);
  });

  return (
    <group ref={ref} position={def.pos} rotation={def.rot}>
      {def.kind === "mango" && (
        <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.07} smoothness={3} material={mats.mango} />
      )}
      {def.kind === "dragon" && (
        <group>
          <RoundedBox args={[0.4, 0.32, 0.3]} radius={0.06} smoothness={3} material={mats.dragon} />
          <mesh position={[0, 0.17, 0]} material={mats.dragonSkin}>
            <boxGeometry args={[0.4, 0.04, 0.3]} />
          </mesh>
        </group>
      )}
      {def.kind === "strawberry" && (
        <group>
          <mesh geometry={strawGeo} material={mats.straw} />
          <mesh position={[0, 0.2, 0]} material={mats.leaf} rotation-x={Math.PI}>
            <coneGeometry args={[0.14, 0.08, 6, 1, true]} />
          </mesh>
        </group>
      )}
      {def.kind === "pistachio" && (
        <group scale={[1, 0.72, 0.72]}>
          <mesh material={mats.kernel}>
            <sphereGeometry args={[0.13, 20, 16]} />
          </mesh>
          <mesh material={mats.shell} rotation-z={0.3}>
            <sphereGeometry args={[0.145, 20, 16, 0, Math.PI]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function Fruits({ count, spread }: { count: number; spread: number }) {
  const mats = useFruitMaterials();
  const defs = useMemo(
    () => makeFruits(count).map((d) => ({ ...d, pos: [d.pos[0] * spread, d.pos[1] * (spread < 1 ? 1.35 : 1), d.pos[2]] as [number, number, number] })),
    [count, spread],
  );
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, heroStore.mouse.x * 0.45, 3, dt);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, heroStore.mouse.y * 0.25, 3, dt);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, heroStore.progress * 0.5, 3, dt);
  });
  return (
    <group ref={group}>
      {defs.map((d, i) => (
        <Fruit key={i} def={d} mats={mats} />
      ))}
    </group>
  );
}

/* --------------------------------- Scene --------------------------------- */

function Responsive({ children }: { children: React.ReactNode }) {
  const { viewport, size } = useThree();
  const mobile = size.width < 768;
  const s = Math.min(1, viewport.width / (mobile ? 3.4 : 5.2), viewport.height / (mobile ? 6.4 : 5.4));
  return (
    <group scale={s} position={[0, mobile ? 0.55 : 0.32, 0]}>
      {children}
    </group>
  );
}

function FruitsResponsive({ count }: { count: number }) {
  const mobile = useThree((s) => s.size.width < 768);
  return <Fruits count={count} spread={mobile ? 0.5 : 1} />;
}

export default function HeroScene({ quality, intro = true, onReady }: { quality: Quality; intro?: boolean; onReady?: () => void }) {
  const low = quality === "low";
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      heroStore.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      heroStore.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={low ? [1, 1.3] : [1, 1.75]}
      camera={{ position: [0, 0.15, 7], fov: 35 }}
      gl={{ antialias: !low, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
      onCreated={() => requestAnimationFrame(() => onReady?.())}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <directionalLight position={[-4, 2, -2]} intensity={0.6} color="#ffd9a8" />
      <Environment resolution={low ? 64 : 256} frames={1}>
        <Lightformer intensity={2.2} position={[0, 5, -4]} scale={[10, 4, 1]} />
        <Lightformer intensity={3} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[3, 7, 1]} />
        <Lightformer intensity={2.4} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[3, 7, 1]} />
        <Lightformer form="ring" intensity={2} position={[0, 1, 6]} scale={2.5} />
      </Environment>
      <Responsive>
        <Jar quality={quality} intro={intro} />
        <FruitsResponsive count={low ? 14 : 24} />
      </Responsive>
    </Canvas>
  );
}
