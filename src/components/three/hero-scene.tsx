"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

import type { Theme } from "@/components/providers/theme-provider";

const PALETTES: Record<
  Theme,
  { core: string; emissive: string; wire: string; a: string; b: string; particles: string }
> = {
  dark: { core: "#4f46e5", emissive: "#312e81", wire: "#a5b4fc", a: "#818cf8", b: "#38bdf8", particles: "#c7d2fe" },
  light: { core: "#6366f1", emissive: "#1e1b4b", wire: "#4f46e5", a: "#6366f1", b: "#0ea5e9", particles: "#6366f1" },
};

/** Pointer + scroll, read in the render loop without React re-renders. */
const input = { x: 0, y: 0, scroll: 0 };

function useGlobalInput() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      input.scroll = Math.min(window.scrollY / window.innerHeight, 1.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

/** Deterministic PRNG so renders stay pure. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function Core({ theme }: { theme: Theme }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const c = PALETTES[theme];
  const { viewport } = useThree();
  const scale = Math.min(1, viewport.width / 7);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, input.x * 0.5 + t * 0.06, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -input.y * 0.3, 0.05);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, input.scroll * 1.5, 0.08);
      const s = scale * (1 - input.scroll * 0.2);
      group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, s, 0.08));
    }
    if (shell.current) {
      shell.current.rotation.x -= delta * 0.08;
      shell.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.7}>
        <mesh>
          <icosahedronGeometry args={[1.35, 48]} />
          <MeshDistortMaterial
            color={c.core}
            emissive={c.emissive}
            emissiveIntensity={0.35}
            roughness={0.12}
            metalness={0.55}
            distort={0.32}
            speed={1.6}
          />
        </mesh>
        <mesh ref={shell} scale={1.9}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color={c.wire} wireframe transparent opacity={theme === "dark" ? 0.18 : 0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[2.55, 0.008, 12, 200]} />
          <meshBasicMaterial color={c.a} transparent opacity={0.55} />
        </mesh>
      </Float>
    </group>
  );
}

/** Small glossy shapes drifting around the core — like floating components. */
function Satellites({ theme }: { theme: Theme }) {
  const c = PALETTES[theme];
  // On narrow screens the scene sits behind the text, so the small shapes would cover words.
  const narrow = useThree((s) => s.viewport.width < 6);
  const items = useMemo(() => {
    const r = rng(7);
    const shapes = ["box", "octa", "torus", "box", "octa", "sphere", "box", "torus"] as const;
    return shapes.map((shape, i) => {
      const angle = (i / shapes.length) * Math.PI * 2 + r() * 0.4;
      const radius = 3 + r() * 0.9;
      return {
        shape,
        position: [Math.cos(angle) * radius, (r() - 0.5) * 3.2, Math.sin(angle) * radius * 0.6 - 0.5] as [number, number, number],
        size: 0.16 + r() * 0.16,
        color: i % 2 ? c.a : c.b,
        speed: 1 + r() * 1.5,
      };
    });
  }, [c.a, c.b]);

  if (narrow) return null;
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={it.speed} rotationIntensity={1.6} floatIntensity={1.4}>
          <mesh position={it.position} scale={it.size}>
            {it.shape === "box" && <boxGeometry args={[1.4, 1.4, 1.4]} />}
            {it.shape === "octa" && <octahedronGeometry args={[1.1]} />}
            {it.shape === "torus" && <torusGeometry args={[0.9, 0.32, 16, 48]} />}
            {it.shape === "sphere" && <sphereGeometry args={[0.9, 32, 32]} />}
            <meshStandardMaterial color={it.color} roughness={0.2} metalness={0.6} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Dust({ theme, count = 900 }: { theme: Theme; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const r = rng(42);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const rad = 4 + r() * 7;
      const th = r() * Math.PI * 2;
      const ph = Math.acos(2 * r() - 1);
      arr[i * 3] = rad * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = rad * Math.sin(ph) * Math.sin(th);
      arr[i * 3 + 2] = rad * Math.cos(ph);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color={PALETTES[theme].particles}
        transparent
        opacity={theme === "dark" ? 0.6 : 0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function CameraRig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, input.x * 0.5, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, input.y * 0.3, 0.04);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function Scene({ theme }: { theme: Theme }) {
  useGlobalInput();
  const c = PALETTES[theme];
  return (
    <>
      <ambientLight intensity={theme === "dark" ? 0.45 : 0.9} />
      <directionalLight position={[3, 4, 5]} intensity={theme === "dark" ? 1.4 : 1.8} />
      <pointLight position={[-4, -2, 3]} intensity={35} color={c.b} />
      <pointLight position={[4, 2, 2]} intensity={25} color={c.a} />
      <Core theme={theme} />
      <Satellites theme={theme} />
      <Dust theme={theme} />
      <CameraRig />
    </>
  );
}

export default function HeroScene({ theme, active }: { theme: Theme; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Scene theme={theme} />
    </Canvas>
  );
}
