"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, FolderGit2, Lock, Maximize2, X } from "lucide-react";

import { profile, projects as baseProjects, techStack } from "@/data/portfolio";
import { useI18n } from "@/i18n/provider";
import { fmt } from "@/i18n/config";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/shared/section";
import { TiltCard } from "@/components/shared/tilt-card";
import { Reveal } from "@/components/shared/reveal";
import { SocialIcon } from "@/components/icons/social-icon";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type Filter = "All" | ProjectCategory;
const FILTERS: Filter[] = ["All", ...Array.from(new Set(baseProjects.flatMap((p) => p.categories)))];
const countFor = (f: Filter) =>
  f === "All" ? baseProjects.length : baseProjects.filter((p) => p.categories.includes(f)).length;

/* ───────────── tech icon lookup ───────────── */

const ICONS = new Map(techStack.filter((t) => t.icon).map((t) => [t.name.toLowerCase(), t.icon!]));
const ALIASES: Record<string, string> = {
  "react 19": "react",
  "python (fastapi)": "python",
};
const iconFor = (tag: string) => ICONS.get(ALIASES[tag.toLowerCase()] ?? tag.toLowerCase());

/** Address shown in the preview's URL bar. */
const displayUrl = (p: Project) => {
  if (p.liveUrl) {
    try {
      const host = new URL(p.liveUrl).host;
      return host.length > 34 ? `${host.slice(0, 31)}…` : host;
    } catch {
      /* fall through */
    }
  }
  if (p.repoUrl) return p.repoUrl.replace(/^https?:\/\//, "");
  return `${p.slug}.app`;
};

/* ───────────── preview art ───────────── */

function ProjectPreview({ project, large = false }: { project: Project; large?: boolean }) {
  const [a, b] = project.palette;
  const icons = project.tags.map(iconFor).filter(Boolean).slice(0, 4) as string[];
  const secure = project.liveUrl?.startsWith("https") ?? true;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[inherit] bg-muted">
      {/* Gradient mesh backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(80% 70% at 15% 10%, ${a}55, transparent 60%), radial-gradient(70% 70% at 90% 90%, ${b}55, transparent 60%), linear-gradient(135deg, ${a}14, ${b}14)`,
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

      {/* Browser window */}
      <div
        className={cn(
          "absolute inset-x-[8%] top-[12%] -bottom-[8%] overflow-hidden rounded-t-xl border border-white/10 bg-background/85 shadow-2xl backdrop-blur-md transition-transform duration-700 ease-out group-hover:-translate-y-2",
          large && "inset-x-[7%] top-[10%]",
        )}
        style={{ boxShadow: `0 30px 80px -25px ${a}88` }}
      >
        <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-3 py-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-background/80 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
            {secure && <Lock className="size-2.5 shrink-0" />}
            <span className="truncate">{displayUrl(project)}</span>
          </span>
        </div>
        <div className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="h-2 w-16 rounded-full" style={{ background: a }} />
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2 w-8 rounded-full bg-muted" />
              ))}
            </div>
          </div>
          <p
            className={cn("font-bold tracking-tight", large ? "text-3xl sm:text-4xl" : "text-2xl")}
            style={{ backgroundImage: `linear-gradient(90deg, ${a}, ${b})`, WebkitBackgroundClip: "text", color: "transparent" }}
          >
            {project.title}
          </p>
          <p className="mt-2 line-clamp-2 max-w-sm text-xs text-muted-foreground">{project.summary}</p>
          <div className="mt-4 flex gap-2">
            <span className="h-6 w-20 rounded-md" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
            <span className="h-6 w-16 rounded-md border border-border" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 rounded-lg border border-border bg-muted/50" />
            ))}
          </div>
        </div>
      </div>

      {/* Floating tech logos */}
      {icons.map((src, i) => {
        const pos = [
          "top-[6%] right-[5%]",
          "bottom-[14%] left-[3%]",
          "top-[42%] right-[2%]",
          "top-[5%] left-[4%]",
        ][i];
        return (
          <span
            key={src}
            className={cn(
              "absolute hidden size-10 animate-float place-items-center rounded-xl border border-border bg-background/90 p-2 shadow-lg backdrop-blur sm:grid",
              pos,
            )}
            style={{ animationDelay: `${-i * 1.5}s` }}
          >
            <Image src={src} alt="" width={48} height={48} className="size-full object-contain" />
          </span>
        );
      })}
    </div>
  );
}

/* ───────────── shared bits ───────────── */

function TechIcons({ tags, max = 8 }: { tags: string[]; max?: number }) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {tags.slice(0, max).map((t) => {
        const src = iconFor(t);
        return (
          <li key={t}>
            {src ? (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <span className="grid size-9 place-items-center rounded-lg border border-border bg-white p-1.5 shadow-sm transition-transform hover:-translate-y-0.5 dark:bg-white/[0.06]" />
                  }
                >
                  <Image src={src} alt={t} width={40} height={40} className="size-full object-contain" />
                </TooltipTrigger>
                <TooltipContent>{t}</TooltipContent>
              </Tooltip>
            ) : (
              <span className="inline-flex h-9 items-center rounded-lg border border-border bg-muted/50 px-2.5 font-mono text-[11px]">
                {t}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectLinks({ project, onDetails }: { project: Project; onDetails?: () => void }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap gap-2">
      {project.liveUrl && (
        <Button
          className="rounded-full px-4 shadow-md shadow-neon/20"
          nativeButton={false}
          render={<a href={project.liveUrl} target="_blank" rel="noreferrer" />}
        >
          {t.projects.liveDemo} <ExternalLink />
        </Button>
      )}
      {project.repoUrl && (
        <Button
          variant="outline"
          className="rounded-full px-4"
          nativeButton={false}
          render={<a href={project.repoUrl} target="_blank" rel="noreferrer" />}
        >
          <SocialIcon platform="github" /> {t.projects.source}
        </Button>
      )}
      {onDetails && (
        <Button variant="ghost" className="rounded-full px-4" onClick={onDetails}>
          {t.projects.details} <Maximize2 />
        </Button>
      )}
    </div>
  );
}

/* ───────────── featured showcase row ───────────── */

function FeaturedRow({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { t } = useI18n();
  const flip = index % 2 === 1;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <TiltCard intensity={4} className="rounded-3xl">
          <button
            type="button"
            onClick={onOpen}
            aria-label={fmt(t.projects.openDetails, { title: project.title })}
            className="group block aspect-[16/11] w-full overflow-hidden rounded-3xl border border-border text-left shadow-xl"
          >
            <ProjectPreview project={project} large />
          </button>
        </TiltCard>
      </div>

      <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
        <div className="mb-4 flex items-center gap-4">
          <span className="text-5xl leading-none font-bold tracking-tighter text-foreground/10 sm:text-6xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full bg-neon/10 px-2.5 py-1 font-mono text-[11px] text-neon">{t.projects.featured}</span>
            {project.categories.map((c) => (
              <span key={c} className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                {t.projects.categories[c]}
              </span>
            ))}
          </div>
        </div>
        <h3 className="text-2xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
        <p className="mt-6 mb-3 font-mono text-xs text-muted-foreground">{t.projects.builtWith}</p>
        <TechIcons tags={project.tags} />
        <div className="mt-7">
          <ProjectLinks project={project} onDetails={onOpen} />
        </div>
      </div>
    </motion.article>
  );
}

/* ───────────── compact grid card ───────────── */

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t } = useI18n();
  return (
    <TiltCard intensity={5} className="rounded-2xl">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl glass transition-colors hover:border-neon/40">
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
          <ProjectPreview project={project} />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-center justify-between">
            <FolderGit2 className="size-6 text-neon" />
            <div className="relative z-10 flex items-center gap-1">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={fmt(t.projects.sourceOf, { title: project.title })}
                  className="grid size-8 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <SocialIcon platform="github" className="size-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={fmt(t.projects.liveOf, { title: project.title })}
                  className="grid size-8 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
          <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-neon">
            <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0">
              {project.title}
            </button>
          </h3>
          <p className="mt-1.5 mb-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <p className="mt-auto font-mono text-[11px] leading-relaxed text-muted-foreground">
            {project.tags.slice(0, 5).join(" · ")}
          </p>
        </div>
      </article>
    </TiltCard>
  );
}

/* ───────────── details modal ───────────── */

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t } = useI18n();
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-background/70 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-border bg-popover shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label={t.projects.closeDetails}
              className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full border border-border bg-background/80 backdrop-blur transition hover:border-neon hover:text-neon"
            >
              <X className="size-4" />
            </button>
            <div className="group aspect-[16/8]">
              <ProjectPreview project={project} large />
            </div>
            <div className="p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {project.categories.map((c) => (
                  <span key={c} className="rounded-full bg-neon/10 px-2.5 py-1 font-mono text-[11px] text-neon">
                    {t.projects.categories[c]}
                  </span>
                ))}
              </div>
              <h3 id="project-dialog-title" className="mb-4 text-3xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mb-6 leading-relaxed text-muted-foreground">{project.description}</p>
              <p className="mb-3 font-mono text-xs text-muted-foreground">{t.projects.techStack}</p>
              <div className="mb-8">
                <TechIcons tags={project.tags} max={12} />
              </div>
              <ProjectLinks project={project} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────── section ───────────── */

export function Projects() {
  const { t, data } = useI18n();
  const { projects } = data;
  const label = (f: Filter) => (f === "All" ? t.common.all : t.projects.categories[f]);
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter, projects],
  );
  const featured = visible.filter((p) => p.featured);
  const others = visible.filter((p) => !p.featured);

  return (
    <Section id="projects">
      <SectionHeading
        index="05"
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        highlight={t.projects.highlight}
        description={t.projects.description}
      />

      <Reveal>
        <div
          role="group"
          aria-label={t.projects.filter}
          className="mb-14 inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-background/60 p-1 backdrop-blur [scrollbar-width:none]"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative shrink-0 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors sm:px-4",
                filter === f ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-primary shadow-md shadow-neon/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {label(f)}
              <span className={cn("ml-1.5 text-xs", filter === f ? "opacity-80" : "opacity-50")}>{countFor(f)}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {featured.length > 0 && (
        <div className="mb-24 space-y-24">
          {featured.map((p, i) => (
            <FeaturedRow key={p.slug} project={p} index={i} onOpen={() => setSelected(p)} />
          ))}
        </div>
      )}

      {others.length > 0 && (
        <>
          <Reveal>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h3 className="text-2xl font-semibold tracking-tight">
                {featured.length ? t.projects.more : fmt(t.projects.categoryProjects, { category: label(filter) })}
              </h3>
              <a
                href={profile.socials.find((s) => s.platform === "github")?.href ?? "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-neon"
              >
                {t.projects.viewGithub} <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {others.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard project={p} onOpen={() => setSelected(p)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      <ProjectModal project={selected} onClose={close} />
    </Section>
  );
}
