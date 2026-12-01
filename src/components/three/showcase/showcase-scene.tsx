"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Html,
  Lightformer,
  OrbitControls,
  PerformanceMonitor,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, SMAA } from "@react-three/postprocessing";
import { gsap } from "gsap";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

import type { Theme } from "@/components/providers/theme-provider";
import {
  paintCode,
  paintNetwork,
  paintPhone,
  paintTerminal,
  paintWebsite,
  paintWidgetChart,
  paintWidgetNotify,
  paintWidgetStack,
  type Painter,
} from "./screen-painters";

export type ShowcaseId = "mobile" | "web" | "security";

const MODEL_URL: Record<ShowcaseId, string> = {
  mobile: "/models/phone.glb",
  web: "/models/desk.glb",
  security: "/models/workstation.glb",
};

/** Camera framing per scene (position, orbit target). */
const VIEWS: Record<ShowcaseId, { position: [number, number, number]; target: [number, number, number] }> = {
  mobile: { position: [1.65, 0.45, 3.35], target: [0, 0, 0] },
  web: { position: [-2.1, 1.9, 3.6], target: [0, 0.55, 0] },
  security: { position: [-2.9, 2.5, 5.3], target: [0, 0.6, 0] },
};

/* ───────────────────────── live screen textures ───────────────────────── */

function useCanvasTexture(width: number, height: number, paint: Painter, fps = 24, flipY = false) {
  // Texture + its painter live together so per-frame updates stay inside this closure.
  const screen = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d")!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = flipY; // false for glTF UVs, true for plain planes
    texture.anisotropy = 8;
    const clock = { last: -1 };
    return {
      texture,
      update(t: number) {
        if (t - clock.last < 1 / fps) return;
        clock.last = t;
        paint(ctx, width, height, t);
        texture.needsUpdate = true;
      },
    };
  }, [width, height, paint, fps, flipY]);

  useFrame(({ clock }) => screen.update(clock.elapsedTime));
  useEffect(() => () => screen.texture.dispose(), [screen]);
  return screen.texture;
}

/** Glossy, self-lit display material that still picks up environment reflections. */
function screenMaterial(map: THREE.Texture) {
  return new THREE.MeshPhysicalMaterial({
    map,
    emissiveMap: map,
    emissive: new THREE.Color("#ffffff"),
    emissiveIntensity: 1.15,
    color: "#000000",
    roughness: 0.18,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  });
}

/** Clone a GLB scene, enable shadows and swap "Screen_*" meshes for live materials. */
function useModel(url: string, screens: Record<string, THREE.Texture>) {
  const { scene } = useGLTF(url);
  return useMemo(() => {
    const root = scene.clone(true);
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const tex = screens[mesh.name];
      if (tex) mesh.material = screenMaterial(tex);
      else {
        const m = mesh.material as THREE.MeshStandardMaterial;
        if (m && "envMapIntensity" in m) m.envMapIntensity = 1.1;
      }
    });
    return root;
  }, [scene, screens]);
}

/* ───────────────────────── models ───────────────────────── */

function Widget({ paint, size, position, rotation }: {
  paint: Painter;
  size: [number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const tex = useCanvasTexture(Math.round(size[0] * 600), Math.round(size[1] * 600), paint, 12, true);
  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.6}>
      <mesh position={position} rotation={rotation}>
        <planeGeometry args={size} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  );
}

function Phone() {
  const screen = useCanvasTexture(540, 1170, paintPhone, 30);
  const screens = useMemo(() => ({ Screen_Phone: screen }), [screen]);
  const model = useModel(MODEL_URL.mobile, screens);
  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <primitive object={model} rotation={[0, -0.35, 0]} />
      </Float>
      <Widget paint={paintWidgetChart} size={[0.9, 0.62]} position={[-1.05, 0.45, 0.35]} rotation={[0, 0.35, 0]} />
      <Widget paint={paintWidgetNotify} size={[1.0, 0.29]} position={[0.82, -0.2, 0.5]} rotation={[0, -0.3, 0]} />
      <Widget paint={paintWidgetStack} size={[0.72, 0.5]} position={[-0.95, -0.55, 0.2]} rotation={[0, 0.3, 0]} />
    </group>
  );
}

function Desk() {
  const screen = useCanvasTexture(1280, 716, paintWebsite, 24);
  const screens = useMemo(() => ({ Screen_Web: screen }), [screen]);
  const model = useModel(MODEL_URL.web, screens);
  return <primitive object={model} scale={2.2} />;
}

/** Holographic network graph floating above the security workstation. */
function NetworkHologram({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  const { nodes, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 26; i++) {
      const y = 1 - (i / 25) * 2;
      const r = Math.sqrt(1 - y * y);
      pts.push(new THREE.Vector3(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r).multiplyScalar(0.42));
    }
    const seg: number[] = [];
    pts.forEach((a, i) =>
      pts.forEach((b, j) => {
        if (j > i && a.distanceTo(b) < 0.3) seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }),
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { nodes: pts, lines: geo };
  }, []);
  useEffect(() => () => lines.dispose(), [lines]);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.35;
  });
  return (
    <Float speed={1.5} floatIntensity={0.4} rotationIntensity={0}>
      <group position={position}>
        <group ref={group}>
          <lineSegments geometry={lines}>
            <lineBasicMaterial color="#38bdf8" transparent opacity={0.55} toneMapped={false} />
          </lineSegments>
          {nodes.map((p, i) => (
            <mesh key={i} position={p}>
              <sphereGeometry args={[i % 6 === 0 ? 0.03 : 0.018, 12, 12]} />
              <meshBasicMaterial color={i % 6 === 0 ? "#f87171" : "#818cf8"} toneMapped={false} />
            </mesh>
          ))}
        </group>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
          <ringGeometry args={[0.36, 0.38, 64]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.8} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
          <circleGeometry args={[0.36, 64]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.08} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
}

function Workstation() {
  const term = useCanvasTexture(1024, 570, paintTerminal, 20);
  const code = useCanvasTexture(1024, 570, paintCode, 12);
  const net = useCanvasTexture(1024, 570, paintNetwork, 24);
  const screens = useMemo(() => ({ Screen_Term: term, Screen_Code: code, Screen_Net: net }), [term, code, net]);
  const model = useModel(MODEL_URL.security, screens);

  // Spin the RGB fan blades.
  const blades = useMemo(() => {
    const list: THREE.Object3D[] = [];
    model.traverse((o) => /^Fan\dBlades$/.test(o.name) && list.push(o));
    return list;
  }, [model]);
  useFrame((_, dt) => blades.forEach((b) => (b.rotation.z += dt * 6)));

  return (
    <group>
      <primitive object={model} scale={1.9} />
      <NetworkHologram position={[-1.35, 1.25, -0.35]} />
    </group>
  );
}

/* ───────────────────────── stage ───────────────────────── */

function Studio({ theme }: { theme: Theme }) {
  return (
    <Environment resolution={256} frames={1}>
      {/* Large overhead softbox */}
      <Lightformer form="rect" intensity={2.4} position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 6, 1]} />
      {/* Coloured side strips for product-render rim highlights */}
      <Lightformer form="rect" intensity={3} color="#a5b4fc" position={[-6, 1.5, 1]} rotation={[0, Math.PI / 2, 0]} scale={[2, 8, 1]} />
      <Lightformer form="rect" intensity={3} color="#7dd3fc" position={[6, 1.5, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 8, 1]} />
      {/* Front fill + back ring */}
      <Lightformer form="rect" intensity={theme === "dark" ? 0.8 : 1.4} position={[0, 1, 7]} scale={[10, 4, 1]} />
      <Lightformer form="ring" intensity={2} color="#6366f1" position={[0, 2, -6]} scale={4} />
    </Environment>
  );
}

function CameraRig({ id }: { id: ShowcaseId }) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null;
  const aspect = useThree((s) => s.size.width / s.size.height);
  useEffect(() => {
    const view = VIEWS[id];
    // Narrow canvases (phones) need the camera further back to fit the whole scene.
    const fit = THREE.MathUtils.clamp(1.3 / aspect, 1, 1.75);
    const target = new THREE.Vector3(...view.target);
    const pos = new THREE.Vector3(...view.position).sub(target).multiplyScalar(fit).add(target);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0 : 1.4;
    const tl = gsap.timeline({ defaults: { duration, ease: "power3.inOut" } });
    tl.to(camera.position, { x: pos.x, y: pos.y, z: pos.z }, 0);
    if (controls) {
      tl.to(controls.target, {
        x: view.target[0],
        y: view.target[1],
        z: view.target[2],
        onUpdate: () => controls.update(),
      }, 0);
    }
    return () => {
      tl.kill();
    };
  }, [id, camera, controls, aspect]);
  return null;
}

/** Scale-and-turn entrance whenever the active model changes. */
function Entrance({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useEffect(() => {
    if (!ref.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const g = ref.current;
    const tl = gsap.timeline();
    tl.fromTo(g.scale, { x: 0.7, y: 0.7, z: 0.7 }, { x: 1, y: 1, z: 1, duration: 1.2, ease: "expo.out" }, 0);
    tl.fromTo(g.rotation, { y: -0.9 }, { y: 0, duration: 1.4, ease: "expo.out" }, 0);
    return () => {
      tl.kill();
    };
  }, []);
  return <group ref={ref}>{children}</group>;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 font-mono text-xs text-muted-foreground">
        <div className="h-1 w-32 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-gradient-to-r from-neon to-neon-2" style={{ width: `${progress}%` }} />
        </div>
        loading model {Math.round(progress)}%
      </div>
    </Html>
  );
}

export default function ShowcaseScene({
  id,
  theme,
  active,
  interactive = true,
}: {
  id: ShowcaseId;
  theme: Theme;
  active: boolean;
  interactive?: boolean;
}) {
  const [quality, setQuality] = useState<"high" | "low">("high");
  // Lighter pipeline on small/touch screens.
  const [isSmall] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches);
  const high = quality === "high" && !isSmall;

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={high ? [1, 1.75] : [1, 1.25]}
      camera={{ position: VIEWS[id].position, fov: 35, near: 0.1, far: 50 }}
      gl={{ antialias: !high, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ touchAction: interactive ? "none" : "pan-y" }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05;
      }}
    >
      <PerformanceMonitor onDecline={() => setQuality("low")} />
      <Studio theme={theme} />
      <ambientLight intensity={theme === "dark" ? 0.15 : 0.4} />
      <directionalLight position={[3, 6, 4]} intensity={1.2} />

      <Suspense fallback={<Loader />}>
        <Entrance key={id}>
          {id === "mobile" && <Phone />}
          {id === "web" && <Desk />}
          {id === "security" && <Workstation />}
        </Entrance>
      </Suspense>

      <ContactShadows
        position={[0, id === "mobile" ? -1.05 : -0.12, 0]}
        opacity={theme === "dark" ? 0.75 : 0.45}
        scale={10}
        blur={2.6}
        far={4}
        resolution={512}
        color="#000000"
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableRotate={interactive}
        enableDamping
        dampingFactor={0.08}
        autoRotate
        autoRotateSpeed={0.6}
        minPolarAngle={id === "mobile" ? 0.25 : 0.35}
        maxPolarAngle={id === "mobile" ? Math.PI - 0.25 : Math.PI / 2.05}
      />
      <CameraRig id={id} />

      {high && (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <N8AO halfRes aoRadius={0.6} intensity={2.2} distanceFalloff={0.6} />
          <Bloom mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.2} intensity={0.55} />
          <SMAA />
        </EffectComposer>
      )}
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL.mobile);
