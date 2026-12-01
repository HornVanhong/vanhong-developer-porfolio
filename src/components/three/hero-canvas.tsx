"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { useTheme } from "@/components/providers/theme-provider";

// Three.js is heavy: load it on the client only, after the page shell renders.
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => null,
});

/** Mounts the WebGL hero scene and pauses rendering while it is off-screen. */
export function HeroCanvas() {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 animate-in duration-1000 fade-in">
      <HeroScene theme={theme} active={active} />
    </div>
  );
}
