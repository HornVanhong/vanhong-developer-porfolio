"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Brain,
  Container,
  Layout,
  Server,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import { techStack } from "@/data/portfolio";
import type { TechCategory, TechItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/shared/section";
import { Marquee } from "@/components/shared/marquee";
import { TiltCard } from "@/components/shared/tilt-card";
import { fadeUpItem, staggerContainer } from "@/components/shared/reveal";

/** How categories are grouped into bento cards, and how wide each card is on desktop. */
const GROUPS: {
  title: string;
  description: string;
  icon: LucideIcon;
  categories: TechCategory[];
  span: string;
}[] = [
  {
    title: "Frontend",
    description: "Fast, accessible, responsive interfaces.",
    icon: Layout,
    categories: ["Frontend"],
    span: "lg:col-span-4",
  },
  {
    title: "Mobile",
    description: "Cross-platform apps for iOS & Android.",
    icon: Smartphone,
    categories: ["Mobile"],
    span: "lg:col-span-2",
  },
  {
    title: "Backend & Data",
    description: "APIs, services and relational data.",
    icon: Server,
    categories: ["Backend", "Database"],
    span: "lg:col-span-3",
  },
  {
    title: "DevOps & Tooling",
    description: "Version control, containers, Linux.",
    icon: Container,
    categories: ["DevOps"],
    span: "lg:col-span-3",
  },
  {
    title: "Security",
    description: "Testing, scanning and monitoring tools.",
    icon: ShieldCheck,
    categories: ["Security"],
    span: "lg:col-span-4",
  },
  {
    title: "AI & LLMs",
    description: "Local and hosted models, AI-powered tools.",
    icon: Brain,
    categories: ["AI"],
    span: "lg:col-span-2",
  },
];

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function TechIcon({ item, size = 20 }: { item: TechItem; size?: number }) {
  if (item.icon) {
    return (
      <Image
        src={item.icon}
        alt=""
        width={size * 2}
        height={size * 2}
        className="object-contain"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="grid place-items-center rounded-md bg-gradient-to-br from-neon to-neon-2 font-mono text-[9px] font-bold text-white"
      style={{ width: size, height: size }}
    >
      {initials(item.name)}
    </span>
  );
}

/** Compact pill for the marquee rows. */
function MarqueeChip({ item }: { item: TechItem }) {
  return (
    <span className="flex items-center gap-2.5 rounded-full border border-border bg-background/60 py-2 pr-4 pl-2.5 text-sm whitespace-nowrap backdrop-blur transition-colors hover:border-neon/50">
      <span className="grid size-7 place-items-center rounded-full bg-white/90 p-1 ring-1 ring-border dark:bg-white/[0.07]">
        <TechIcon item={item} size={16} />
      </span>
      {item.name}
    </span>
  );
}

/** Icon + name chip inside a bento card. */
function StackChip({ item }: { item: TechItem }) {
  return (
    <li className="group/chip flex items-center gap-2.5 rounded-xl border border-border bg-background/50 py-2 pr-3.5 pl-2 transition duration-200 hover:-translate-y-0.5 hover:border-neon/50 hover:bg-neon/5 hover:shadow-lg hover:shadow-neon/10">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5 transition-transform group-hover/chip:scale-110 dark:bg-white/[0.07] dark:ring-white/10">
        <TechIcon item={item} size={20} />
      </span>
      <span className="text-sm font-medium whitespace-nowrap">{item.name}</span>
    </li>
  );
}

export function TechStack() {
  const half = Math.ceil(techStack.length / 2);

  return (
    <Section id="stack" className="overflow-hidden">
      <SectionHeading
        index="04"
        eyebrow="Tech stack"
        title="Tools of"
        highlight="the trade."
        description={`${techStack.length} technologies I use to design, build, ship and secure products, grouped by where they fit.`}
      />

      <div className="-mx-4 mb-14 space-y-3 sm:-mx-6 lg:-mx-8">
        <Marquee duration={55}>
          {techStack.slice(0, half).map((t) => (
            <MarqueeChip key={t.name} item={t} />
          ))}
        </Marquee>
        <Marquee duration={60} reverse>
          {techStack.slice(half).map((t) => (
            <MarqueeChip key={t.name} item={t} />
          ))}
        </Marquee>
      </div>

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
      >
        {GROUPS.map(
          ({ title, description, icon: Icon, categories, span }, gi) => {
            const items = techStack.filter((t) =>
              categories.includes(t.category),
            );
            if (!items.length) return null;
            return (
              <motion.div
                key={title}
                variants={fadeUpItem}
                className={cn(span)}
              >
                <TiltCard intensity={2} className="rounded-3xl">
                  <article className="relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 transition-colors hover:border-neon/30 sm:p-7">
                    {/* Decorative corner glow */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-gradient-to-br from-neon/25 to-neon-2/10 blur-3xl"
                    />
                    <header className="relative mb-6 flex items-start gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-neon to-neon-2 text-white shadow-lg shadow-neon/25">
                        <Icon className="size-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="text-lg font-semibold">{title}</h3>
                          <span className="font-mono text-xs text-muted-foreground tabular-nums">
                            {String(items.length).padStart(2, "0")}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {description}
                        </p>
                      </div>
                    </header>
                    <ul className="relative flex flex-wrap gap-2">
                      {items.map((item) => (
                        <StackChip key={item.name} item={item} />
                      ))}
                    </ul>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute right-6 bottom-4 font-mono text-[64px] leading-none font-bold text-foreground/[0.03] select-none"
                    >
                      {String(gi + 1).padStart(2, "0")}
                    </span>
                  </article>
                </TiltCard>
              </motion.div>
            );
          },
        )}
      </motion.div>
    </Section>
  );
}
