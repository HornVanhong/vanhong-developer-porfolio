"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, type PanInfo } from "motion/react";
import { Award, BookOpen, CalendarDays, ChevronLeft, ChevronRight, GraduationCap, MapPin, School } from "lucide-react";

import { useI18n } from "@/i18n/provider";
import type { Education as EducationItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/shared/section";
import { CyberFrame } from "@/components/shared/cyber-frame";
import { OrgLogo } from "@/components/shared/org-logo";
import { Reveal } from "@/components/shared/reveal";

const AUTOPLAY_MS = 7000;

const KIND_ICON: Record<EducationItem["kind"], typeof GraduationCap> = {
  Degree: GraduationCap,
  Training: BookOpen,
  School: School,
};

/** "Royal University of Phnom Penh (RUPP)" → "RUPP"; otherwise the first word. */
const shortName = (school: string) => school.match(/\(([^)]+)\)/)?.[1] ?? school.split(" ")[0];

function Logo({ edu, size }: { edu: EducationItem; size: number }) {
  if (edu.logo) return <OrgLogo src={edu.logo} alt={`${edu.school} logo`} size={size} />;
  const Icon = KIND_ICON[edu.kind];
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-neon/20 to-neon-2/20 text-neon ring-1 ring-border"
      style={{ width: size, height: size }}
    >
      <Icon className="size-1/2" />
    </span>
  );
}

/* ───────────── One slide ───────────── */

function Slide({ edu, index, total }: { edu: EducationItem; index: number; total: number }) {
  const { t } = useI18n();
  const KindIcon = KIND_ICON[edu.kind];
  return (
    <div className="grid h-full grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10 lg:p-10">
      {/* Details */}
      <div className="flex min-w-0 flex-col">
        <div className="mb-6 flex items-center gap-4">
          <Logo edu={edu} size={72} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                <KindIcon className="size-3.5 text-neon" />
                {t.education.kinds[edu.kind]}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-neon/10 px-2.5 py-1 font-mono text-[11px] text-neon">
                <CalendarDays className="size-3" />
                {edu.period}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold tracking-wide text-neon uppercase">{edu.school}</p>
          </div>
        </div>

        <h3 className="text-xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">{edu.degree}</h3>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {edu.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-neon to-neon-2 px-3 py-1 text-xs font-semibold text-white shadow-md shadow-neon/30">
              <Award className="size-3.5" />
              {edu.status}
            </span>
          )}
          {edu.location && (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3.5" />
              {edu.location}
            </span>
          )}
        </div>

        <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">{edu.description}</p>

        {edu.highlights.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {edu.highlights.map((h) => (
              <li key={h} className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-xs">
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Visual panel */}
      <div className="relative flex min-h-48 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-neon/15 via-muted/40 to-neon-2/15 p-6">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 [background-image:radial-gradient(color-mix(in_oklch,var(--foreground)_20%,transparent)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        {/* Watermark logo */}
        <div aria-hidden className="absolute -right-6 -bottom-6 rotate-[-8deg] opacity-[0.12] grayscale">
          <Logo edu={edu} size={180} />
        </div>

        <p className="relative font-mono text-xs text-muted-foreground">
          <span className="text-2xl font-semibold text-foreground tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-1">/</span>
          {String(total).padStart(2, "0")}
        </p>

        {edu.stats ? (
          <dl className="relative mt-6 grid grid-cols-3 gap-3">
            {edu.stats.map((s) => (
              <div key={s.label} className="flex flex-col rounded-xl border border-border bg-background/70 px-2 py-4 text-center backdrop-blur">
                <dt className="order-2 mt-1 text-[11px] whitespace-nowrap text-muted-foreground">{s.label}</dt>
                <dd className="text-2xl font-bold tracking-tight text-gradient sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="relative mt-6">
            <p className="text-4xl font-bold tracking-tight text-gradient sm:text-5xl">{edu.period}</p>
            <p className="mt-1 text-sm text-muted-foreground">{shortName(edu.school)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────── Carousel ───────────── */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Education() {
  const { t, data } = useI18n();
  const { education } = data;
  const total = education.length;
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { margin: "-20% 0px -20% 0px" });

  const go = useCallback(
    (next: number) =>
      setState(([cur]) => {
        const target = (next + total) % total;
        return [target, target >= cur ? 1 : -1];
      }),
    [total],
  );
  const paginate = useCallback((dir: number) => setState(([cur]) => [(cur + dir + total) % total, dir]), [total]);

  // Autoplay while visible and not hovered/focused.
  const autoplay = inView && !paused && !prefersReducedMotion();
  useEffect(() => {
    if (!autoplay) return;
    const id = setTimeout(() => paginate(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [autoplay, index, paginate]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -80) paginate(1);
    else if (swipe > 80) paginate(-1);
  };

  const edu = education[index];

  return (
    <Section id="education">
      <SectionHeading
        index="07"
        eyebrow={t.education.eyebrow}
        title={t.education.title}
        highlight={t.education.highlight}
        description={t.education.description}
      />

      <Reveal>
        <div
          ref={root}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.education.eyebrow}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") paginate(1);
            if (e.key === "ArrowLeft") paginate(-1);
          }}
        >
          {/* Logo tabs */}
          <div
            role="tablist"
            aria-label={t.education.choose}
            className="mb-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
            data-lenis-prevent
          >
            {education.map((e, i) => (
              <button
                key={`${e.school}-${e.degree}`}
                role="tab"
                aria-selected={i === index}
                aria-controls="education-slide"
                onClick={() => go(i)}
                className={cn(
                  "relative flex shrink-0 items-center gap-2.5 overflow-hidden rounded-xl border py-2 pr-4 pl-2 text-left transition",
                  i === index
                    ? "border-neon/50 bg-neon/10 shadow-md shadow-neon/10"
                    : "border-border bg-background/50 opacity-70 hover:opacity-100",
                )}
              >
                <Logo edu={e} size={32} />
                <span>
                  <span className="block text-sm font-semibold">{shortName(e.school)}</span>
                  <span className="block font-mono text-[10px] text-muted-foreground">{e.period}</span>
                </span>
                {/* Autoplay progress on the active tab */}
                {i === index && (
                  <motion.span
                    key={`${index}-${autoplay}`}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-neon to-neon-2"
                    initial={{ scaleX: autoplay ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: autoplay ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Slide viewport */}
          <CyberFrame>
            <div className="relative overflow-hidden rounded-[calc(var(--radius)*1.6-1px)] bg-background/95 backdrop-blur-xl">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={index}
                  id="education-slide"
                  role="tabpanel"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}: ${edu.degree}`}
                  custom={direction}
                  variants={{
                    enter: (d: number) => ({ x: d >= 0 ? "12%" : "-12%", opacity: 0, filter: "blur(6px)" }),
                    center: { x: 0, opacity: 1, filter: "blur(0px)" },
                    exit: (d: number) => ({ x: d >= 0 ? "-12%" : "12%", opacity: 0, filter: "blur(6px)" }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={onDragEnd}
                  className="cursor-grab active:cursor-grabbing lg:min-h-[400px]"
                >
                  <Slide edu={edu} index={index} total={total} />
                </motion.div>
              </AnimatePresence>
            </div>
          </CyberFrame>

          {/* Controls */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" aria-hidden>
              {education.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-gradient-to-r from-neon to-neon-2" : "w-1.5 bg-border",
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label={t.education.previous}
                className="grid size-11 place-items-center rounded-full border border-border bg-background/60 backdrop-blur transition hover:border-neon/50 hover:text-neon"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label={t.education.next}
                className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-md shadow-neon/25 transition hover:opacity-90"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
