"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  LayoutGrid,
  Network,
  ShieldCheck,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { certifications as baseCertifications } from "@/data/portfolio";
import { useI18n } from "@/i18n/provider";
import { fmt } from "@/i18n/config";
import type { CertIssuer, Certification } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { CyberFrame } from "@/components/shared/cyber-frame";
import { TiltCard } from "@/components/shared/tilt-card";
import { Button } from "@/components/ui/button";

type Filter = "All" | CertIssuer;
const INITIAL = 6;

/** Visual identity per issuer group: a real logo where we have one, otherwise an icon. */
const ISSUER: Record<CertIssuer, { label: string; logo?: string; icon: LucideIcon }> = {
  KSHRD: { label: "KSHRD", logo: "/images/logos/KSHRD.webp", icon: Award },
  ANT: { label: "ANT", logo: "/images/logos/ANT.png", icon: ShieldCheck },
  ThinkCyber: { label: "ThinkCyber", icon: ShieldCheck },
  Cisco: { label: "Cisco", icon: Network },
  Other: { label: "Other", icon: Award },
};

const GROUPS = Array.from(new Set(baseCertifications.map((c) => c.group)));
const countFor = (f: Filter) =>
  f === "All" ? baseCertifications.length : baseCertifications.filter((c) => c.group === f).length;

function IssuerMark({ group, size = 28 }: { group: CertIssuer; size?: number }) {
  const { logo, icon: Icon } = ISSUER[group];
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-black/5 dark:ring-white/10"
      style={{ width: size, height: size }}
    >
      {logo ? (
        <Image src={logo} alt="" width={size * 2} height={size * 2} className="size-full object-contain" />
      ) : (
        <Icon className="size-full text-neutral-700" strokeWidth={1.75} />
      )}
    </span>
  );
}

function CopyId({ id }: { id: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async (e) => {
        e.stopPropagation();
        try {
          await navigator.clipboard.writeText(id);
          setCopied(true);
          toast.success(t.certifications.copied);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          toast.error(t.certifications.copyFailed);
        }
      }}
      className="relative z-10 inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-2 py-1 font-mono text-[10.5px] text-muted-foreground transition hover:border-neon/40 hover:text-foreground"
      aria-label={fmt(t.certifications.copyId, { id })}
    >
      ID {id}
      {copied ? <Check className="size-3 text-neon-3" /> : <Copy className="size-3" />}
    </button>
  );
}

/** Certificate shown like a sheet of paper on a soft backdrop — never cropped. */
function Paper({ cert, sizes, tilt = 0 }: { cert: Certification; sizes: string; tilt?: number }) {
  return (
    <div className="relative grid size-full place-items-center overflow-hidden bg-gradient-to-br from-neon/10 via-muted/40 to-neon-2/10 p-5">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div
        className="relative size-full rotate-(--tilt) transition-[rotate,scale] duration-500 ease-out group-hover:scale-[1.03] group-hover:rotate-0"
        style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
      >
        <Image
          src={cert.image}
          alt=""
          fill
          sizes={sizes}
          className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
        />
      </div>
    </div>
  );
}

/* ───────────── spotlight ───────────── */

function Spotlight({ cert, onOpen }: { cert: Certification; onOpen: () => void }) {
  const { t } = useI18n();
  return (
    <Reveal className="mb-14">
      <CyberFrame>
        <article className="group relative grid grid-cols-1 overflow-hidden rounded-[calc(var(--radius)*1.6-1px)] bg-background/95 backdrop-blur-xl lg:grid-cols-[1.15fr_1fr]">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/3 h-64 w-[36rem] rounded-full bg-gradient-to-r from-amber-400/20 via-neon/20 to-neon-2/15 blur-3xl"
          />
          <button
            type="button"
            onClick={onOpen}
            aria-label={fmt(t.certifications.viewOf, { title: cert.title })}
            className="relative block aspect-[4/3] w-full lg:aspect-auto lg:min-h-[360px]"
          >
            <Paper cert={cert} sizes="(min-width: 1024px) 600px, 100vw" tilt={-3} />
          </button>
          <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg shadow-amber-500/30">
              <Trophy className="size-4" /> {t.certifications.top1}
            </span>
            <h3 className="text-xl leading-tight font-semibold tracking-tight sm:text-3xl">{cert.title}</h3>
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted-foreground">
              <IssuerMark group={cert.group} size={26} />
              <span>{cert.issuer}</span>
              {cert.date && <span className="whitespace-nowrap">· {cert.date}</span>}
            </div>
            {cert.note && <p className="mt-5 leading-relaxed text-muted-foreground">{cert.note}.</p>}
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {cert.skills.map((s) => (
                <li key={s} className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs">
                  {s}
                </li>
              ))}
            </ul>
            <Button onClick={onOpen} className="mt-7 w-fit rounded-full px-5 shadow-md shadow-neon/25">
              {t.certifications.viewCertificate} <Expand />
            </Button>
          </div>
        </article>
      </CyberFrame>
    </Reveal>
  );
}

/* ───────────── grid card ───────────── */

function CertCard({ cert, index, onOpen }: { cert: Certification; index: number; onOpen: () => void }) {
  const { t } = useI18n();
  return (
    <TiltCard intensity={5} className="rounded-2xl">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl glass transition-colors hover:border-neon/40">
        <button
          type="button"
          onClick={onOpen}
          aria-label={fmt(t.certifications.viewOf, { title: cert.title })}
          className="relative block aspect-[4/3] w-full border-b border-border after:absolute after:inset-0"
        >
          <Paper cert={cert} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" tilt={index % 2 ? 1.5 : -1.5} />
          {cert.date && (
            <span className="absolute top-3 left-3 rounded-full bg-background/85 px-2.5 py-1 font-mono text-[10.5px] shadow-sm backdrop-blur">
              {cert.date}
            </span>
          )}
          <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-background/85 opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
            <Expand className="size-3.5" />
          </span>
          {cert.highlight && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-2.5 py-1 text-[10.5px] font-bold text-white shadow">
              <Trophy className="size-3" /> {t.certifications.top1Short}
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2.5 flex items-center gap-2 text-xs text-muted-foreground">
            <IssuerMark group={cert.group} size={22} />
            <span className="truncate">{cert.issuer}</span>
          </div>
          <h3 className="leading-snug font-semibold transition-colors group-hover:text-neon">{cert.title}</h3>
          {cert.note && <p className="mt-1.5 text-xs text-muted-foreground">{cert.note}</p>}
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {cert.skills.map((s) => (
              <li key={s} className="rounded bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
          {cert.credentialId && (
            <div className="mt-auto pt-4">
              <CopyId id={cert.credentialId} />
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

/* ───────────── lightbox ───────────── */

function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: Certification[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const { t } = useI18n();
  const cert = index === null ? null : items[index];

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [index, items.length, onClose, onNavigate]);

  const navBtn =
    "absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/80 backdrop-blur transition hover:border-neon hover:text-neon";

  return (
    <AnimatePresence>
      {cert && index !== null && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.figure
            key={cert.image}
            role="dialog"
            aria-modal="true"
            aria-label={cert.title}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
          >
            <div className="relative min-h-0 flex-1 bg-muted/60 p-4">
              <Image
                src={cert.image}
                alt={`${cert.title} — ${cert.issuer}`}
                width={1400}
                height={1000}
                sizes="(min-width: 1024px) 896px, 100vw"
                className="mx-auto max-h-[68svh] w-auto rounded-md object-contain shadow-lg"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4">
              <div className="flex min-w-0 items-center gap-3">
                <IssuerMark group={cert.group} size={32} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{cert.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {cert.issuer}
                    {cert.date && ` · ${cert.date}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {cert.credentialId && <CopyId id={cert.credentialId} />}
                <span className="font-mono text-xs text-muted-foreground">
                  {index + 1} / {items.length}
                </span>
              </div>
            </figcaption>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label={t.common.close}
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-border bg-background/80 backdrop-blur transition hover:border-neon hover:text-neon"
            >
              <X className="size-4" />
            </button>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={t.certifications.previous}
                  onClick={() => onNavigate((index - 1 + items.length) % items.length)}
                  className={cn(navBtn, "left-3")}
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label={t.certifications.next}
                  onClick={() => onNavigate((index + 1) % items.length)}
                  className={cn(navBtn, "right-3")}
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────── section ───────────── */

export function Certifications() {
  const { t, data } = useI18n();
  const { certifications } = data;
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const spotlight = certifications.find((c) => c.highlight);
  const filtered = useMemo(
    () => (filter === "All" ? certifications : certifications.filter((c) => c.group === filter)),
    [filter, certifications],
  );
  // The spotlight certificate gets its own hero card in the "All" view.
  const gridItems = filter === "All" && spotlight ? filtered.filter((c) => c !== spotlight) : filtered;
  const visible = expanded ? gridItems : gridItems.slice(0, INITIAL);

  // Lightbox navigates through everything in the current filter.
  const openCert = (cert: Certification) => setOpen(filtered.indexOf(cert));

  return (
    <Section id="certifications">
      <SectionHeading
        index="08"
        eyebrow={t.certifications.eyebrow}
        title={t.certifications.title}
        highlight={t.certifications.highlight}
        description={fmt(t.certifications.description, { n: certifications.length })}
      />

      {filter === "All" && spotlight && <Spotlight cert={spotlight} onOpen={() => openCert(spotlight)} />}

      <Reveal>
        <div role="group" aria-label={t.certifications.filter} className="mb-8 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {(["All", ...GROUPS] as Filter[]).map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                aria-pressed={active}
                onClick={() => {
                  setFilter(f);
                  setExpanded(false);
                }}
                className={cn(
                  "flex min-w-0 items-center gap-2 rounded-xl border p-2 text-left transition sm:gap-2.5 sm:p-2.5",
                  active
                    ? "border-neon/50 bg-neon/10 shadow-md shadow-neon/10"
                    : "border-border bg-background/50 hover:border-neon/30",
                )}
              >
                {f === "All" ? (
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-neon to-neon-2 text-white">
                    <LayoutGrid className="size-4" />
                  </span>
                ) : (
                  <IssuerMark group={f} />
                )}
                <span className="min-w-0">
                  <span className="block truncate text-xs font-medium sm:text-sm">{f === "All" ? t.common.all : f === "Other" ? t.certifications.other : ISSUER[f].label}</span>
                  <span className="block text-[11px] text-muted-foreground">{fmt(t.certifications.count, { n: countFor(f) })}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.ul layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((cert, i) => (
            <motion.li
              key={cert.image}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: Math.min(i, 6) * 0.04 }}
            >
              <CertCard cert={cert} index={i} onOpen={() => openCert(cert)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {gridItems.length > INITIAL && (
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            className="h-11 rounded-full px-6"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
          >
            {expanded ? t.certifications.showLess : fmt(t.certifications.showAll, { n: gridItems.length })}
            <ChevronDown className={cn("transition-transform", expanded && "rotate-180")} />
          </Button>
        </div>
      )}

      <Lightbox items={filtered} index={open} onClose={close} onNavigate={setOpen} />
    </Section>
  );
}
