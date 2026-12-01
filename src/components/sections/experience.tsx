"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";

import { useI18n } from "@/i18n/provider";
import { Section, SectionHeading } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { OrgLogo } from "@/components/shared/org-logo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Experience() {
  const { t, data } = useI18n();
  const { experiences } = data;
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // The neon line "draws" itself as you scroll through the timeline.
      gsap.fromTo(
        "[data-timeline-progress]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        },
      );

      if (reduce) return;
      gsap.utils
        .toArray<HTMLElement>("[data-timeline-item]")
        .forEach((item) => {
          gsap.from(item.querySelector("[data-timeline-card]"), {
            x: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 80%" },
          });
          gsap.from(item.querySelector("[data-timeline-dot]"), {
            scale: 0,
            duration: 0.6,
            ease: "back.out(3)",
            scrollTrigger: { trigger: item, start: "top 75%" },
          });
        });
    },
    { scope: root },
  );

  return (
    <Section id="experience">
      <SectionHeading
        index="06"
        eyebrow={t.experience.eyebrow}
        title={t.experience.title}
        highlight={t.experience.highlight}
        description={t.experience.description}
      />

      <div ref={root} className="relative">
        {/* Track + animated progress line */}
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-[11px] w-px bg-border md:left-[calc(12rem+11px)]"
        />
        <div
          aria-hidden
          data-timeline-progress
          className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gradient-to-b from-neon via-neon-2 to-neon shadow-[0_0_10px_var(--neon)] md:left-[calc(12rem+11px)]"
        />

        <ol className="space-y-12">
          {experiences.map((exp) => (
            <li
              key={`${exp.company}-${exp.period}`}
              data-timeline-item
              className="relative md:grid md:grid-cols-[12rem_1fr]"
            >
              {/* Period (desktop: left column) */}
              <div className="mb-3 pl-10 font-mono text-xs tracking-widest text-neon uppercase md:mb-0 md:pt-6 md:pr-10 md:pl-0 md:text-right">
                {exp.period}
              </div>

              <span
                data-timeline-dot
                aria-hidden
                className="absolute top-0 left-0 grid size-6 place-items-center rounded-full border border-neon bg-background md:top-6 md:left-[12rem]"
              >
                <span className="size-2 rounded-full bg-neon shadow-[0_0_10px_var(--neon)]" />
              </span>

              <article
                data-timeline-card
                className="ml-10 rounded-2xl glass p-6 transition-colors hover:border-neon/40 sm:p-8"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    {exp.logo && (
                      <OrgLogo
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        size={52}
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-semibold sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="size-4 text-neon-2" />
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-neon"
                          >
                            {exp.company}
                          </a>
                        ) : (
                          exp.company
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="font-mono">
                      {exp.type}
                    </Badge>
                    <Badge variant="outline" className="gap-1 font-mono">
                      <MapPin className="size-3" />
                      {exp.location}
                    </Badge>
                  </div>
                </div>

                <p className="mb-5 leading-relaxed text-muted-foreground">
                  {exp.summary}
                </p>

                <ul className="mb-6 space-y-2.5">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex gap-3 text-sm leading-relaxed">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-neon-3" />
                      {a}
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-1.5">
                  {exp.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md bg-neon/10 px-2.5 py-1 font-mono text-[11px] text-neon"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
