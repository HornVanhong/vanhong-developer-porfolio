"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Globe } from "lucide-react";

import { localeMeta, locales } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

/** Compact globe button + dropdown (desktop navbar). */
export function LanguageMenu({ className }: { className?: string }) {
  const { locale, t, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.common.language}
        className="flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground sm:h-9"
      >
        <Globe className="size-4" />
        {localeMeta[locale].short}
        <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t.common.language}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-border bg-popover p-1 shadow-xl"
          >
            {locales.map((l) => (
              <li key={l}>
                <button
                  type="button"
                  role="option"
                  aria-selected={l === locale}
                  lang={localeMeta[l].htmlLang}
                  onClick={() => {
                    setOpen(false);
                    setLocale(l);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                    l === locale ? "bg-neon/10 text-neon" : "hover:bg-muted",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-6 font-mono text-[10px] text-muted-foreground">{localeMeta[l].short}</span>
                    {localeMeta[l].label}
                  </span>
                  {l === locale && <Check className="size-3.5" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Three-way segmented control (mobile menu). */
export function LanguageSegments() {
  const { locale, t, setLocale } = useI18n();
  return (
    <div role="radiogroup" aria-label={t.common.language} className="grid grid-cols-3 gap-1 rounded-xl border border-border bg-background/60 p-1">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={l === locale}
          lang={localeMeta[l].htmlLang}
          onClick={() => setLocale(l)}
          className={cn(
            "rounded-lg py-2 text-sm font-medium transition-colors",
            l === locale ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {localeMeta[l].label}
        </button>
      ))}
    </div>
  );
}
