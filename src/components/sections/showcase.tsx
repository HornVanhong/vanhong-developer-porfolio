"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Code2, Move3d, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";

import { showcase } from "@/data/portfolio";
import type { ShowcaseItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/theme-provider";
import { Section, SectionHeading } from "@/components/shared/section";
import { CyberFrame } from "@/components/shared/cyber-frame";
import { Reveal } from "@/components/shared/reveal";

// WebGL + models load on the client only, when the section approaches the viewport.
const ShowcaseScene = dynamic(() => import("@/components/three/showcase/showcase-scene"), {
  ssr: false,
  loading: () => null,
});

const ICONS: Record<ShowcaseItem["id"], LucideIcon> = {
  mobile: Smartphone,
  web: Code2,
  security: ShieldCheck,
};

export function Showcase() {
  const [index, setIndex] = useState(0);
  const item = showcase[index];
  const { theme } = useTheme();

  // Mount the canvas once the section is near; pause rendering when it scrolls away.
  const stage = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  // Touch screens: no drag-to-orbit (it would trap page scrolling); the model auto-rotates instead.
  const [interactive, setInteractive] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setInteractive(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setMounted(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Section id="showcase">
      <SectionHeading
        index="03"
        eyebrow="What I build"
        title="Three crafts,"
        highlight="one engineer."
        description="Interactive 3D scenes modelled in Blender and rendered live with Three.js. Drag to orbit 360°, and switch between disciplines."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Discipline selector + details */}
        <div className="flex flex-col gap-3 lg:col-span-5">
          <div role="tablist" aria-label="Choose a discipline" className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
            {showcase.map((s, i) => {
              const Icon = ICONS[s.id];
              const active = i === index;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={active}
                  aria-controls="showcase-panel"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "group flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-[border-color,background-color] lg:flex-row lg:gap-4 lg:p-4 lg:text-left",
                    active ? "border-neon/50 bg-neon/10 shadow-lg shadow-neon/10" : "border-border bg-background/50 hover:border-neon/30",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-xl transition",
                      active ? "bg-gradient-to-br from-neon to-neon-2 text-white shadow-md shadow-neon/30" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold sm:text-sm lg:text-base">{s.title}</span>
                    <span className="hidden font-mono text-[11px] text-muted-foreground lg:block">{s.kicker}</span>
                  </span>
                  <span className="ml-auto hidden font-mono text-xs text-muted-foreground lg:block">0{i + 1}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              id="showcase-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl glass p-6"
            >
              <p className="font-mono text-xs text-neon">{item.kicker}</p>
              <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <ul className="mt-4 space-y-2">
                {item.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-neon/15 text-neon">
                      <Check className="size-3" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {item.stack.map((s) => (
                  <li key={s} className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px]">
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3D stage */}
        <Reveal className="lg:col-span-7">
          <CyberFrame>
            <div
              ref={stage}
              className="relative h-[380px] overflow-hidden rounded-[calc(var(--radius)*1.6-1px)] bg-[radial-gradient(ellipse_at_50%_35%,color-mix(in_oklch,var(--neon)_22%,transparent),transparent_65%),linear-gradient(to_bottom,var(--background),color-mix(in_oklch,var(--background)_85%,black))] sm:h-auto sm:aspect-[4/3]"
            >
              <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
              {mounted && (
                <div className={cn("absolute inset-0", interactive && "cursor-grab active:cursor-grabbing")}>
                  <ShowcaseScene id={item.id} theme={theme} active={visible} interactive={interactive} />
                </div>
              )}

              {/* Overlays */}
              <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] backdrop-blur">
                {String(index + 1).padStart(2, "0")} / {String(showcase.length).padStart(2, "0")} · {item.title}
              </div>
              <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur">
                <Move3d className="size-3.5 text-neon" /> {interactive ? "Drag to rotate · 360°" : "Auto-rotating · 360°"}
              </div>
              <span className="pointer-events-none absolute right-4 bottom-4 hidden font-mono text-[10px] text-muted-foreground/70 sm:block">
                Blender → GLB → Three.js
              </span>
            </div>
          </CyberFrame>
        </Reveal>
      </div>
    </Section>
  );
}
