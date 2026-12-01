"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { profile } from "@/data/portfolio";
import { useI18n } from "@/i18n/provider";
import { fmt } from "@/i18n/config";

const BUILD_LINES = ["$ next build", "✓ Compiled successfully", "✓ Linting and type checking"];

/** A short terminal-style boot sequence, shown once per browser session. */
export function Preloader() {
  const { t } = useI18n();
  const BOOT_LINES = [...BUILD_LINES, fmt(t.preloader.ready, { site: `${profile.heroName.toLowerCase()}.dev` })];
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("booted") === "1";
      sessionStorage.setItem("booted", "1");
    } catch {
      /* storage unavailable */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      // Defer so we don't set state synchronously inside the effect body.
      const id = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(id);
    }

    const start = performance.now();
    const DURATION = 1600;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const lines = Math.ceil(progress * BOOT_LINES.length);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background bg-grid"
        >
          <div className="w-[min(92vw,30rem)] font-mono text-xs sm:text-sm">
            <div className="mb-6 space-y-1.5 text-muted-foreground">
              {BOOT_LINES.slice(0, lines).map((line, i) => (
                <p key={line}>
                  <span className="text-neon-2">[{String(i).padStart(2, "0")}]</span>{" "}
                  <span className={i === lines - 1 ? "text-foreground" : undefined}>{line}</span>
                </p>
              ))}
            </div>
            <div className="flex items-center justify-between text-neon">
              <span className="tracking-widest">{t.preloader.building}</span>
              <span className="tabular-nums">{Math.round(progress * 100)}%</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-gradient-to-r from-neon to-neon-2 shadow-[0_0_12px_var(--neon)]"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
