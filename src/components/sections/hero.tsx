"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";

import { AnimatePresence, motion } from "motion/react";

import { useI18n } from "@/i18n/provider";
import { fmt } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { ScrambleText } from "@/components/shared/scramble-text";
import { Magnetic } from "@/components/shared/magnetic";
import { isExternal, SocialIcon } from "@/components/icons/social-icon";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(useGSAP);

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────── profile avatar ───────────── */

/** Stack icons orbiting the avatar (files live in /public/images/tools). */
const ORBIT = ["nextjs", "react", "typescript", "spring-boot", "java", "postgresql", "docker", "tailwind"];

/** Circular profile photo with a gradient ring, glow and orbiting stack icons. */
function ProfileAvatar() {
  const { t, data } = useI18n();
  const { profile } = data;
  return (
    <div className="relative mx-auto aspect-square w-[min(80vw,26rem)]">
      {/* Glow */}
      <div aria-hidden className="absolute inset-[8%] rounded-full bg-gradient-to-br from-neon to-neon-2 opacity-40 blur-3xl" />

      {/* Orbit track + icons (container spins, icons counter-spin to stay upright) */}
      <div aria-hidden className="absolute inset-0 animate-[spin_40s_linear_infinite] motion-reduce:animate-none">
        <div className="absolute inset-0 rounded-full border border-dashed border-neon/30" />
        {ORBIT.map((name, i) => {
          const angle = (i / ORBIT.length) * Math.PI * 2;
          return (
            <span
              key={name}
              className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl border border-border bg-background/90 p-2 shadow-lg backdrop-blur"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
            >
              <Image
                src={`/images/tools/${name}.webp`}
                alt=""
                width={56}
                height={56}
                className="size-full animate-[spin_40s_linear_infinite_reverse] object-contain motion-reduce:animate-none"
              />
            </span>
          );
        })}
      </div>

      {/* Photo with gradient ring */}
      <div className="absolute inset-[13%] rounded-full bg-gradient-to-br from-neon via-neon-2 to-neon p-[3px] shadow-2xl shadow-neon/30">
        <div className="relative size-full overflow-hidden rounded-full bg-muted ring-4 ring-background">
          <Image
            src={profile.photo}
            alt={fmt(t.about.portraitAlt, { name: profile.name })}
            fill
            priority
            sizes="(min-width: 1024px) 300px, 60vw"
            className="scale-[1.2] object-cover object-[50%_10%]"
          />
        </div>
      </div>

      {/* Floating tags */}
      <div className="absolute top-[14%] -left-2 flex animate-float items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium shadow-xl backdrop-blur sm:-left-6">
        <span className="size-2 rounded-full bg-neon-3" /> {t.common.openToWork}
      </div>
      <div
        className="absolute -right-2 bottom-[16%] animate-float rounded-xl border border-border bg-background/90 px-3 py-2 shadow-xl backdrop-blur [animation-delay:-3s] sm:-right-6"
      >
        <p className="font-mono text-[10px] text-muted-foreground">{t.hero.tagSchool}</p>
        <p className="text-sm font-semibold">{t.hero.tagClass}</p>
      </div>
    </div>
  );
}

function RotatingRole() {
  const { locale, data } = useI18n();
  const { profile } = data;
  const [i, setI] = useState(0);
  useEffect(() => {
    const count = profile.roles.length;
    const id = setInterval(() => setI((n) => (n + 1) % count), 3000);
    return () => clearInterval(id);
  }, [profile.roles.length]);
  // The glyph-scramble effect only suits Latin text; other scripts cross-fade.
  if (locale !== "en") {
    return (
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="inline-block text-gradient"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    );
  }
  return <ScrambleText key={i} text={profile.roles[i]} className="text-gradient" />;
}

/* ───────────── hero ───────────── */

export function Hero() {
  const { t, data } = useI18n();
  const { profile, heroFocus } = data;
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [first, ...rest] = profile.name.split(" ");

  useGSAP(
    () => {
      if (reduceMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.3 });
      tl.from("[data-hero-word]", { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.1 })
        .from("[data-hero-fade]", { y: 20, opacity: 0, filter: "blur(6px)", duration: 0.8, stagger: 0.07 }, "-=0.8")
        .from("[data-hero-code]", { scale: 0.85, opacity: 0, duration: 1.2 }, "-=0.9")
        .from("[data-hero-tile]", { y: 24, opacity: 0, duration: 0.7, stagger: 0.07 }, "-=0.6");
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-28 pb-10"
    >
      {/* 3D: behind the code window on desktop, faded on mobile */}
      <div className="absolute inset-y-0 right-0 w-full opacity-40 lg:w-[58%] lg:opacity-100">
        <HeroCanvas />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent lg:via-background/30"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          {/* Left: intro */}
          <div>
            <div
              data-hero-fade
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-background/60 py-1.5 pr-4 pl-2 text-xs backdrop-blur"
            >
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-3 opacity-70" />
                <span className="relative inline-flex size-2.5 rounded-full bg-neon-3" />
              </span>
              {profile.availability}
            </div>

            <p data-hero-fade className="mb-2 font-mono text-sm text-muted-foreground">
              {t.hero.greeting}
            </p>
            <h1 className="text-[clamp(2.6rem,8.5vw,6.25rem)] leading-[0.95] font-bold tracking-tight">
              <span className="block overflow-hidden pb-1">
                <span data-hero-word className="inline-block">
                  {first}
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span data-hero-word className="inline-block text-gradient">
                  {rest.join(" ")}
                </span>
              </span>
            </h1>

            <p data-hero-fade className="mt-4 font-mono text-base sm:text-2xl">
              <span className="text-muted-foreground">&gt; </span>
              <RotatingRole />
            </p>

            <p data-hero-fade className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-pretty text-muted-foreground sm:mt-6 sm:text-lg">
              <span className="font-medium text-foreground">{profile.headline}</span> {profile.tagline}
            </p>

            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button
                  size="lg"
                  className="group h-12 rounded-full px-6 text-sm shadow-lg shadow-neon/25"
                  onClick={() => scrollTo("#projects")}
                >
                  {t.hero.viewWork}
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Button>
              </Magnetic>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full px-6 text-sm backdrop-blur"
                nativeButton={false}
                render={<a href={profile.resumeUrl} target="_blank" rel="noreferrer" />}
              >
                <Download /> {t.common.downloadCV}
              </Button>
            </div>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {profile.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href}
                    target={isExternal(s.href) ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-border bg-background/50 text-muted-foreground backdrop-blur transition hover:-translate-y-0.5 hover:border-neon/50 hover:text-neon"
                  >
                    <SocialIcon platform={s.platform} className="size-[18px]" />
                  </a>
                ))}
              </div>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4 text-neon" /> {profile.location}
              </span>
            </div>
          </div>

          {/* Right: circular profile photo over the 3D scene */}
          <div data-hero-code className="relative py-6">
            <ProfileAvatar />
          </div>
        </div>

        {/* Focus tiles + badges */}
        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroFocus.map(({ icon: Icon, label }) => (
              <li
                key={label}
                data-hero-tile
                className="group flex items-center gap-3 rounded-2xl glass p-4 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-neon/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon/20 to-neon-2/20 text-neon transition-transform group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm leading-tight font-medium">{label}</span>
              </li>
            ))}
          </ul>
          <figure data-hero-tile className="flex flex-col justify-center rounded-2xl glass px-5 py-4">
            <blockquote className="text-[15px] leading-relaxed">&ldquo;{profile.quote}&rdquo;</blockquote>
            <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
              — {profile.name}
              <span className="mx-2">·</span>
              {profile.badges.join(" · ")}
            </figcaption>
          </figure>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#about")}
        className={cn(
          "relative z-10 mx-auto mt-10 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase transition hover:text-neon",
        )}
      >
        {t.hero.scroll}
        <ArrowDown className="size-3.5 animate-bounce" />
      </button>
    </section>
  );
}
