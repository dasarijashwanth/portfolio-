"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motionStore } from "@/lib/motionStore";

const COUNT = 360;

const seeded = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

function generateFormations() {
  // 0: Precision Clipper Blade / Architecture Array
  const blade = new Float32Array(COUNT * 3);
  const cols = 36;
  const rows = 10;
  for (let i = 0; i < COUNT; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const isTooth = c % 4 < 2;
    const rr = r >= 4 && !isTooth ? r % 4 : r;
    const taper = r >= 4 && isTooth ? 1 - (r - 4) * 0.016 : 1;
    blade[i * 3] = ((c / (cols - 1)) - 0.5) * 4.8 * taper;
    blade[i * 3 + 1] = ((rr / (rows - 1)) - 0.45) * 2.1;
    blade[i * 3 + 2] = (seeded(i) - 0.5) * 0.42;
  }

  // 1: Precision Analytics Bars
  const bars = new Float32Array(COUNT * 3);
  const heights = [0.35, 0.52, 0.45, 0.7, 0.62, 0.85, 0.72, 0.96, 0.8, 0.9, 0.68, 1.0];
  for (let i = 0; i < COUNT; i++) {
    const b = Math.floor(i / 30);
    const k = i % 30;
    const col = k % 3;
    const row = Math.floor(k / 3);
    const h = heights[b % heights.length] * 2.9;
    bars[i * 3] = (b - 5.5) * 0.38 + col * 0.075;
    bars[i * 3 + 1] = -1.45 + (row / 9) * h;
    bars[i * 3 + 2] = (seeded(i + 19) - 0.5) * 0.35;
  }

  // 2: CraftLens Concentric Aperture
  const lens = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const inner = i < 160;
    const a = (i / COUNT) * Math.PI * 2 * (inner ? 5 : 13);
    const b = seeded(i + 7) * Math.PI * 2;
    const R = inner ? 0.55 + seeded(i + 3) * 0.35 : 1.85;
    const r = inner ? 0.08 : 0.34;
    lens[i * 3] = (R + r * Math.cos(b)) * Math.cos(a);
    lens[i * 3 + 1] = (R + r * Math.cos(b)) * Math.sin(a);
    lens[i * 3 + 2] = r * Math.sin(b) * 1.4;
  }

  // 3: Neural Node Lattice
  const lattice = new Float32Array(COUNT * 3);
  const N = 18;
  const nodes: [number, number, number][] = [];
  for (let n = 0; n < N; n++) {
    const y = 1 - (n / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = n * 2.399963;
    nodes.push([Math.cos(th) * rad * 1.95, y * 1.95, Math.sin(th) * rad * 1.95]);
  }
  for (let i = 0; i < COUNT; i++) {
    const a = nodes[i % N];
    if (i % 2 === 0) {
      lattice[i * 3] = a[0] + (seeded(i) - 0.5) * 0.28;
      lattice[i * 3 + 1] = a[1] + (seeded(i + 1) - 0.5) * 0.28;
      lattice[i * 3 + 2] = a[2] + (seeded(i + 2) - 0.5) * 0.28;
    } else {
      const b = nodes[((i % N) + 1 + (i % 3)) % N];
      const t = seeded(i + 13);
      lattice[i * 3] = a[0] + (b[0] - a[0]) * t;
      lattice[i * 3 + 1] = a[1] + (b[1] - a[1]) * t;
      lattice[i * 3 + 2] = a[2] + (b[2] - a[2]) * t;
    }
  }

  return [blade, bars, lens, lattice];
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);

function PrecisionSculpture() {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const coreRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const { viewport } = useThree();

  const formations = useMemo(() => generateFormations(), []);
  const current = useMemo(() => new Float32Array(formations[0]), [formations]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const morphState = useRef({ from: 0, to: 0, t: 1 });

  const colors = useMemo(() => {
    const paperChrome = new THREE.Color("#e8efe9");
    const matcha = new THREE.Color("#7ee2b0");
    const gold = new THREE.Color("#f2c14e");
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const mod = (i * 7919) % 100;
      const c = mod < 16 ? gold : mod < 46 ? matcha : paperChrome;
      c.toArray(arr, i * 3);
    }
    return arr;
  }, []);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    const ms = morphState.current;
    const targetIdx = motionStore.shapeIndex % formations.length;

    if (targetIdx !== ms.to) {
      ms.from = ms.to;
      ms.to = targetIdx;
      ms.t = motionStore.reducedMotion ? 1 : 0;
    }
    ms.t = Math.min(1, ms.t + dt * 0.95);

    const k = smoothstep(ms.t);
    const A = formations[ms.from];
    const B = formations[ms.to];
    const velBoost = Math.min(0.45, Math.abs(motionStore.velocity) * 0.015);

    for (let i = 0; i < COUNT; i++) {
      const j = i * 3;
      const stagger = Math.min(1, Math.max(0, k * 1.3 - (i / COUNT) * 0.3));
      const tx = A[j] + (B[j] - A[j]) * stagger;
      const ty = A[j + 1] + (B[j + 1] - A[j + 1]) * stagger;
      const tz = A[j + 2] + (B[j + 2] - A[j + 2]) * stagger;

      const wave = Math.sin(t * 1.3 + i * 0.09) * 0.045;
      current[j] += (tx - current[j]) * Math.min(1, dt * 8);
      current[j + 1] += (ty + wave - current[j + 1]) * Math.min(1, dt * 8);
      current[j + 2] += (tz - current[j + 2]) * Math.min(1, dt * 8);

      dummy.position.set(current[j], current[j + 1], current[j + 2]);
      dummy.rotation.set(t * 0.25 + i * 0.12, t * 0.32 + i * 0.08, 0);
      const pulse = 1 + Math.sin(t * 2.2 + i * 0.2) * 0.14 + velBoost * 0.35;
      dummy.scale.setScalar(pulse);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    if (coreRef.current) {
      coreRef.current.rotation.y = t * (0.28 + velBoost);
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * (0.22 + velBoost * 0.8);
      ringRef.current.rotation.x = Math.PI / 2.8 + Math.cos(t * 0.3) * 0.18;
    }

    const targetRotX = motionStore.mouseY * 0.22;
    const targetRotY = motionStore.mouseX * 0.28 + Math.sin(t * 0.2) * 0.08;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.06;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.06;
  });

  const isDesktop = viewport.width > 6.5;
  const posX = isDesktop ? viewport.width * 0.22 : 0;
  const baseScale = isDesktop ? 1 : 0.72;

  return (
    <group ref={groupRef} position={[posX, 0, 0]} scale={baseScale}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.35}>
        <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
          <boxGeometry args={[0.062, 0.062, 0.062]}>
            <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
          </boxGeometry>
          <meshPhongMaterial
            vertexColors
            shininess={75}
            specular="#f2c14e"
          />
        </instancedMesh>

        <mesh ref={coreRef} position={[0, 0, -0.35]}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshBasicMaterial
            color="#f2c14e"
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        <mesh ref={ringRef} position={[0, 0, -0.2]}>
          <torusGeometry args={[2.15, 0.016, 12, 72]} />
          <meshBasicMaterial
            color="#7ee2b0"
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>

      <Sparkles
        count={24}
        scale={[5.5, 3.8, 3.2]}
        size={2.2}
        speed={0.35}
        opacity={0.55}
        color="#f2c14e"
      />
    </group>
  );
}

export default function HeroPrecisionScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.35]}
      camera={{ position: [0, 0, 7.6], fov: 38 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 5]} intensity={2.2} color="#f6f3ec" />
      <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#7ee2b0" />
      <pointLight position={[2, 2, 4]} intensity={18} color="#f2c14e" distance={14} />
      <PrecisionSculpture />
    </Canvas>
  );
}
