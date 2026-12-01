"use client";

import { useCallback, useEffect, useRef } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEFXZ";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** ms per character reveal */
  speed?: number;
  /** start automatically when mounted (otherwise on hover only) */
  autoStart?: boolean;
}

/**
 * Decodes text from random glyphs — the classic "terminal decrypt" effect.
 * Writes straight to the DOM each frame to avoid React re-renders.
 */
export function ScrambleText({ text, className, speed = 28, autoStart = true }: ScrambleTextProps) {
  const node = useRef<HTMLSpanElement>(null);
  const frame = useRef<number | null>(null);

  const run = useCallback(() => {
    const el = node.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }
    const start = performance.now();
    const total = text.length * speed;

    const step = (now: number) => {
      const progress = Math.min((now - start) / total, 1);
      const revealed = Math.floor(progress * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        out += i < revealed || text[i] === " " ? text[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [text, speed]);

  useEffect(() => {
    if (autoStart) run();
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [autoStart, run]);

  return (
    <span className={className} onMouseEnter={run}>
      <span className="sr-only">{text}</span>
      <span ref={node} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
