"use client";

import { ArrowUp } from "lucide-react";

import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

export function BackToTop() {
  const { scrollTo } = useSmoothScroll();
  return (
    <button
      type="button"
      onClick={() => scrollTo(0, { offset: 0 })}
      aria-label="Back to top"
      className="ml-2 grid size-9 place-items-center rounded-lg border border-neon/40 bg-neon/10 text-neon transition hover:neon-glow"
    >
      <ArrowUp className="size-4" />
    </button>
  );
}
