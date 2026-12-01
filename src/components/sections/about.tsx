"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, Code2, Download, MapPin, Send, ShieldCheck } from "lucide-react";

import { useI18n } from "@/i18n/provider";
import { fmt } from "@/i18n/config";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { Section, SectionHeading } from "@/components/shared/section";
import { Counter } from "@/components/shared/counter";
import { CyberFrame } from "@/components/shared/cyber-frame";
import { fadeUpItem, Reveal, staggerContainer } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STORY_ICONS = [Code2, ShieldCheck, Briefcase];

/** Compact identity card: avatar, name, status, quick facts and CTAs. */
function ProfileCard() {
  const { t, data } = useI18n();
  const { profile } = data;
  const { scrollTo } = useSmoothScroll();
  return (
    <CyberFrame>
      <div className="relative overflow-hidden rounded-[calc(var(--radius)*1.6-1px)] bg-background/95 p-6 backdrop-blur-xl sm:p-7">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-16 size-56 rounded-full bg-gradient-to-br from-neon/30 to-neon-2/20 blur-3xl"
        />

        <div className="relative flex items-center gap-4">
          <div className="shrink-0 rounded-full bg-gradient-to-br from-neon to-neon-2 p-[2.5px] shadow-lg shadow-neon/25">
            <div className="relative size-20 overflow-hidden rounded-full bg-muted ring-2 ring-background">
              <Image
                src={profile.photo}
                alt={fmt(t.about.portraitAlt, { name: profile.name })}
                fill
                sizes="80px"
                className="scale-[1.2] object-cover object-[50%_10%]"
              />
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-lg leading-tight font-semibold">{profile.name}</p>
            <p className="text-sm text-muted-foreground">{profile.roles[0]}</p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-neon-3/15 px-2.5 py-0.5 text-[11px] font-medium text-neon-3">
              <span className="size-1.5 animate-pulse rounded-full bg-neon-3" />
              {t.common.openToWork}
            </span>
          </div>
        </div>

        <dl className="relative mt-6 divide-y divide-border rounded-xl border border-border bg-muted/30">
          {profile.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5 text-sm">
              <dt className="text-muted-foreground">{f.label}</dt>
              <dd className="font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="relative mt-6 grid grid-cols-2 gap-2">
          <Button
            className="h-10 rounded-full shadow-md shadow-neon/20"
            nativeButton={false}
            render={<a href={profile.resumeUrl} target="_blank" rel="noreferrer" />}
          >
            <Download /> {t.common.cv}
          </Button>
          <Button variant="outline" className="h-10 rounded-full" onClick={() => scrollTo("#contact")}>
            <Send /> {t.about.sayHello}
          </Button>
        </div>
        <p className="relative mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-neon" /> {profile.location}
        </p>
      </div>
    </CyberFrame>
  );
}

export function About() {
  const { t, data } = useI18n();
  const { profile, stats } = data;
  const quoteRef = useRef<HTMLParagraphElement>(null);

  // Scroll-scrubbed word highlighting on the intro statement.
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: quoteRef.current, start: "top 85%", end: "bottom 45%", scrub: true },
        },
      );
    },
    // Rebuild the word animation when the statement changes (language switch).
    { scope: quoteRef, dependencies: [profile.statement], revertOnUpdate: true },
  );

  return (
    <Section id="about">
      <SectionHeading index="01" eyebrow={t.about.eyebrow} title={t.about.title} highlight={t.about.highlight} />

      <p
        ref={quoteRef}
        className="mb-10 max-w-4xl text-xl leading-snug font-medium tracking-tight text-balance sm:mb-14 sm:text-3xl md:text-4xl"
      >
        {profile.statement.split(" ").map((w, i) => (
          <span key={i} data-word className="inline-block pr-[0.25em]">
            {w}
          </span>
        ))}
      </p>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Reveal direction="right" className="lg:sticky lg:top-28 lg:col-span-5 xl:col-span-4">
          <ProfileCard />
        </Reveal>

        <motion.ol
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-4 lg:col-span-7 xl:col-span-8"
        >
          {profile.bio.map((b, i) => {
            const Icon = STORY_ICONS[i % STORY_ICONS.length];
            return (
              <motion.li
                key={b.title}
                variants={fadeUpItem}
                className="group relative flex gap-5 overflow-hidden rounded-2xl glass p-6 transition duration-300 hover:-translate-y-0.5 hover:border-neon/40 sm:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-neon to-neon-2 text-white shadow-lg shadow-neon/25 transition-transform group-hover:scale-105">
                  <Icon className="size-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{b.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">{b.text}</p>
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-3 right-5 font-mono text-5xl font-bold text-foreground/[0.04] select-none"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>

      {/* Stats */}
      <motion.dl
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.div key={s.label} variants={fadeUpItem} className="flex flex-col rounded-2xl glass p-6">
            <dt className="order-2 mt-1 text-sm text-muted-foreground">{s.label}</dt>
            <dd className="text-4xl font-bold tracking-tight sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} className="text-gradient" />
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </Section>
  );
}
