"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Download, Menu, X } from "lucide-react";

import { navItems, profile } from "@/data/portfolio";
import { isExternal, SocialIcon } from "@/components/icons/social-icon";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";

const sectionIds = navItems.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

  // Close the mobile menu on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border px-3 transition-all duration-300 sm:px-4",
            scrolled ? "glass shadow-lg shadow-black/5" : "border-transparent bg-transparent",
          )}
        >
          <a href="#top" onClick={go("top")} className="group flex items-center gap-2.5" aria-label="Back to top">
            <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-neon to-neon-2 font-mono text-sm font-bold text-white shadow-md shadow-neon/30 transition group-hover:scale-105">
              {profile.shortName}
            </span>
            <span className="hidden font-mono text-sm whitespace-nowrap sm:inline lg:hidden xl:inline">
              <span className="text-muted-foreground">&lt;</span>
              {profile.heroName}
              <span className="text-muted-foreground"> /&gt;</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.id} className={cn(item.wideOnly && "hidden xl:block")}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative rounded-lg px-2.5 py-2 font-mono text-xs tracking-wider whitespace-nowrap uppercase transition-colors xl:px-3",
                    active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg border border-neon/30 bg-neon/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button
              nativeButton={false}
              render={<a href={profile.resumeUrl} target="_blank" rel="noreferrer" />}
              className="hidden h-9 rounded-full px-4 text-xs font-medium sm:inline-flex"
            >
              <Download /> Download CV
            </Button>
            <Button
              variant="ghost"
              size="icon-lg"
              className="rounded-full lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background/95 bg-grid px-6 pt-24 pb-8 backdrop-blur-xl sm:px-10 lg:hidden"
            data-lenis-prevent
          >
            <ul className="my-auto space-y-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    className={cn(
                      "flex items-baseline gap-4 py-1.5 text-[2rem] leading-tight font-bold tracking-tight transition-colors sm:text-5xl",
                      active === item.id ? "text-gradient" : "hover:text-neon",
                    )}
                  >
                    <span className="font-mono text-xs text-neon-2">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + navItems.length * 0.05 }}
              className="mt-8 space-y-5 border-t border-border pt-6"
            >
              <Button
                nativeButton={false}
                render={<a href={profile.resumeUrl} target="_blank" rel="noreferrer" />}
                className="h-11 w-full rounded-full text-sm shadow-md shadow-neon/25"
              >
                <Download /> Download CV
              </Button>
              <div className="flex items-center justify-between gap-2">
                {profile.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target={isExternal(s.href) ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full border border-border bg-background/60 text-muted-foreground transition hover:border-neon/50 hover:text-neon"
                  >
                    <SocialIcon platform={s.platform} className="size-[18px]" />
                  </a>
                ))}
              </div>
              <p className="text-center font-mono text-xs text-muted-foreground">{profile.email}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
