"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { CROFFLE_TOPPINGS } from "@/lib/data";
import type { Quality } from "@/lib/store";
import { makeShadowTexture, makeWaffleTexture } from "./textures";

type Topping = (typeof CROFFLE_TOPPINGS)[number];

function croffleShape() {
  // croissant-ish lozenge: wide belly, tapered rounded ends
  const s = new THREE.Shape();
  const N = 64;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const c = Math.cos(a);
    const sn = Math.sin(a);
    const x = 1.75 * Math.sign(c) * Math.pow(Math.abs(c), 0.85);
    const bend = 0.18 * (1 - c * c); // slight crescent
    const y = 0.95 * Math.sign(sn) * Math.pow(Math.abs(sn), 0.75) * (1 - 0.32 * c * c) + bend;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  return s;
}

function Croffle({ topping, dropKey }: { topping: Topping; dropKey: number }) {
  const { map, bump } = useMemo(() => makeWaffleTexture(), []);
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(croffleShape(), {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.12,
      bevelSegments: 6,
      curveSegments: 48,
    });
    g.center();
    return g;
  }, []);
  map.repeat.set(0.42, 0.42);
  bump.repeat.set(0.42, 0.42);

  const drizzleMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const drizzle = useRef<THREE.Mesh>(null);
  const tube = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const zig = 7;
    for (let i = 0; i <= zig * 12; i++) {
      const t = i / (zig * 12);
      const x = -1.45 + t * 2.9;
      const z = Math.sin(t * Math.PI * zig) * 0.62 * (1 - Math.pow(2 * t - 1, 4) * 0.6);
      pts.push(new THREE.Vector3(x, 0, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 400, 0.045, 10, false);
  }, []);
  const totalIdx = tube.index!.count;

  // toppings: falling bits
  const BITS = 34;
  const bits = useMemo(() => {
    let s = 11;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: BITS }, () => {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      return {
        x: Math.cos(a) * r * 1.35,
        z: Math.sin(a) * r * 0.62,
        delay: rnd() * 0.7,
        size: 0.05 + rnd() * 0.07,
        spin: rnd() * 6,
        shape: rnd() > 0.5 ? 0 : 1,
        col: rnd() > 0.45 ? 0 : 1,
      };
    });
  }, []);
  const bitRefs = useRef<(THREE.Mesh | null)[]>([]);
  const bitMats = useMemo(
    () => [new THREE.MeshStandardMaterial({ roughness: 0.6 }), new THREE.MeshStandardMaterial({ roughness: 0.6 })],
    [],
  );
  const start = useRef(0);
  const clock = useThree((s) => s.clock);
  useEffect(() => {
    start.current = clock.elapsedTime;
    bitMats[0].color.set(topping.bits[0]);
    bitMats[1].color.set(topping.bits[1]);
  }, [dropKey, topping, clock, bitMats]);

  const top = 0.28 / 2 + 0.14; // top surface y after centering
  const group = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime - start.current;
    // drizzle pours in, then bits drop
    const d = Math.min(Math.max(t / 1.1, 0), 1);
    tube.setDrawRange(0, Math.floor((1 - Math.pow(1 - d, 3)) * totalIdx));
    if (drizzleMat.current) drizzleMat.current.color.lerp(new THREE.Color(topping.drizzle), Math.min(1, dt * 8));

    bits.forEach((b, i) => {
      const m = bitRefs.current[i];
      if (!m) return;
      const lt = t - 0.5 - b.delay;
      const restY = top + 0.06;
      if (lt <= 0) {
        m.visible = false;
        return;
      }
      m.visible = true;
      // gravity fall with one bounce
      const fallT = 0.55;
      let y: number;
      if (lt < fallT) {
        const k = lt / fallT;
        y = restY + 2.6 * (1 - k * k);
      } else {
        const k = Math.min((lt - fallT) / 0.3, 1);
        y = restY + Math.sin(k * Math.PI) * 0.12 * (1 - k);
      }
      m.position.set(b.x, y, b.z);
      m.rotation.set(b.spin + lt * (lt < fallT ? 6 : 0), b.spin * 2, 0);
    });

    if (group.current) {
      const g = group.current;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, Math.sin(state.clock.elapsedTime * 0.35) * 0.35 + state.pointer.x * 0.4, 3, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.12, 3, dt);
    }
  });

  return (
    <group ref={group} scale={0.74}>
      {/* plate */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[2.35, 2.1, 0.12, 64]} />
        <meshStandardMaterial color="#16120e" roughness={0.35} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} geometry={geo} position={[0, 0, 0]}>
        <meshStandardMaterial map={map} bumpMap={bump} bumpScale={4} roughness={0.55} color="#ffffff" />
      </mesh>
      <mesh ref={drizzle} geometry={tube} position={[0, top + 0.02, 0]}>
        <meshPhysicalMaterial ref={drizzleMat} color={topping.drizzle} roughness={0.18} clearcoat={1} />
      </mesh>
      {bits.map((b, i) => (
        <mesh key={i} ref={(m) => void (bitRefs.current[i] = m)} material={bitMats[b.col]} scale={b.size}>
          {b.shape === 0 ? <icosahedronGeometry args={[1, 0]} /> : <boxGeometry args={[1.4, 0.7, 1.1]} />}
        </mesh>
      ))}
    </group>
  );
}

function ShadowBlob() {
  const tex = useMemo(() => makeShadowTexture(), []);
  return (
    <mesh position={[0, -0.36, 0.1]} rotation-x={-Math.PI / 2} scale={[4.6, 3.6, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

export default function CroffleScene({
  quality,
  topping,
  dropKey,
}: {
  quality: Quality;
  topping: Topping;
  dropKey: number;
}) {
  const low = quality === "low";
  return (
    <Canvas
      dpr={low ? [1, 1.3] : [1, 1.75]}
      camera={{ position: [0, 4.4, 6.4], fov: 32 }}
      gl={{ antialias: !low, alpha: true }}
      onCreated={({ camera }) => camera.lookAt(0, -0.1, 0)}
      aria-hidden
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 6, 3]} intensity={2} color="#fff1d6" />
      <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#ffb870" />
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer intensity={1.5} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[3, 4, 1]} color="#ffd9a8" />
      </Environment>
      <Croffle topping={topping} dropKey={dropKey} />
      <ShadowBlob />
    </Canvas>
  );
}
