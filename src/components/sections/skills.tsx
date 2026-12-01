"use client";

import { motion } from "motion/react";
import { Crosshair } from "lucide-react";

import { useI18n } from "@/i18n/provider";
import { fmt } from "@/i18n/config";
import { Section, SectionHeading } from "@/components/shared/section";
import { TiltCard } from "@/components/shared/tilt-card";
import { CyberFrame } from "@/components/shared/cyber-frame";
import { fadeUpItem, Reveal, staggerContainer } from "@/components/shared/reveal";


function PentestToolkit() {
  const { t, data } = useI18n();
  const { pentestToolkit, securityFocus } = data;
  return (
    <Reveal className="mt-6">
      <CyberFrame>
        <div className="rounded-[calc(var(--radius)*1.6-1px)] bg-background/95 backdrop-blur-xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-1 flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-neon-2 uppercase">
                <Crosshair className="size-3.5" /> {t.skills.pentest}
              </p>
              <h3 className="text-2xl font-semibold">{t.skills.toolMap}</h3>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              {fmt(t.skills.toolStats, {
                tools: pentestToolkit.reduce((n, s) => n + s.tools.length, 0),
                stages: pentestToolkit.length,
              })}
            </p>
          </div>

          <motion.ol
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pentestToolkit.map((stage, i) => (
              <motion.li
                key={stage.stage}
                variants={fadeUpItem}
                className="group rounded-xl border border-border bg-background/40 p-4 transition-colors hover:border-neon/40"
              >
                <p className="mb-3 flex items-center justify-between font-mono text-xs tracking-widest uppercase">
                  <span className="text-neon">{stage.stage}</span>
                  <span className="text-muted-foreground">0{i + 1}</span>
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {stage.tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </motion.ol>

          <div className="mt-6 border-t border-border pt-6">
            <p className="mb-3 font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">{t.skills.securityFocus}</p>
            <ul className="flex flex-wrap gap-2">
              {securityFocus.map((f) => (
                <li key={f.area} className="flex items-center gap-2 rounded-full border border-neon-2/30 bg-neon-2/5 py-1.5 pr-1.5 pl-3.5 text-sm">
                  {f.area}
                  <span className="rounded-full bg-neon-2/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-neon-2 uppercase">
                    {f.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CyberFrame>
    </Reveal>
  );
}

export function Skills() {
  const { t, data } = useI18n();
  const { skillGroups, softSkills } = data;
  const totalSkills = skillGroups.reduce((n, g) => n + g.skills.length, 0);
  return (
    <Section id="skills">
      <SectionHeading
        index="02"
        eyebrow={t.skills.eyebrow}
        title={t.skills.title}
        highlight={t.skills.highlight}
        description={fmt(t.skills.description, { skills: totalSkills, domains: skillGroups.length })}
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map(({ icon: Icon, title, description, skills }) => (
          <motion.div key={title} variants={fadeUpItem}>
            <TiltCard intensity={5} className="rounded-2xl glass p-6 transition-colors hover:border-neon/40">
              <div className="mb-5 flex items-start justify-between gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-neon/30 bg-neon/10 text-neon">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {fmt(t.skills.count, { n: String(skills.length).padStart(2, "0") })}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1 mb-5 text-sm text-muted-foreground">{description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-neon/20 bg-neon/5 px-2.5 py-1 font-mono text-[11px] leading-snug"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>

      <PentestToolkit />

      <Reveal className="mt-10">
        <p className="mb-4 font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">{t.skills.beyond}</p>
        <ul className="flex flex-wrap gap-3">
          {softSkills.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full glass px-4 py-2 text-sm transition hover:border-neon-2/50 hover:text-neon-2"
            >
              <Icon className="size-4" />
              {label}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
