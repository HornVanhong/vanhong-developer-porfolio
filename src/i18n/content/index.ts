import * as base from "@/data/portfolio";
import { localizeDates, type Locale } from "@/i18n/config";
import type { Certification } from "@/types/portfolio";

import { kmContent } from "./km";
import { koContent } from "./ko";
import type { ContentTranslation } from "./types";

const translations: Partial<Record<Locale, ContentTranslation>> = { km: kmContent, ko: koContent };

/**
 * The portfolio content for one locale: English base data from src/data/portfolio.ts
 * with translated fields layered on top. Names, links, tech names and certificate
 * titles intentionally stay as-is.
 */
export function getContent(locale: Locale) {
  const tr = translations[locale];
  const L = (s: string) => localizeDates(s, locale);

  return {
    siteConfig: base.siteConfig,
    profile: tr ? { ...base.profile, ...tr.profile } : base.profile,
    navItems: base.navItems.map((n) => ({ ...n, label: tr?.nav[n.id] ?? n.label })),
    heroFocus: base.heroFocus.map((h, i) => ({ ...h, label: tr?.heroFocus[i] ?? h.label })),
    skillGroups: base.skillGroups.map((g, i) => ({ ...g, ...(tr?.skillGroups[i] ?? {}) })),
    pentestToolkit: base.pentestToolkit,
    securityFocus: tr?.securityFocus ?? base.securityFocus,
    softSkills: base.softSkills.map((s, i) => ({ ...s, label: tr?.softSkills[i] ?? s.label })),
    techStack: base.techStack,
    projects: base.projects.map((p) => ({ ...p, ...(tr?.projects[p.slug] ?? {}) })),
    experiences: base.experiences.map((e, i) => ({ ...e, ...(tr?.experiences[i] ?? {}), period: L(e.period) })),
    education: base.education.map((e, i) => {
      const t = tr?.education[i];
      return {
        ...e,
        degree: t?.degree ?? e.degree,
        location: t?.location ?? e.location,
        status: t?.status ?? e.status,
        description: t?.description ?? e.description,
        highlights: t?.highlights ?? e.highlights,
        period: L(e.period),
        stats: e.stats?.map((s, j) => ({ ...s, label: t?.stats?.[j] ?? s.label })),
      };
    }),
    certifications: base.certifications.map((c): Certification => {
      const note = tr?.certificationNotes[c.image] ?? c.note;
      return { ...c, date: c.date ? L(c.date) : c.date, note: note ? L(note) : note };
    }),
    stats: base.stats.map((s, i) => ({ ...s, label: tr?.stats[i] ?? s.label })),
    showcase: base.showcase.map((s, i) => ({ ...s, ...(tr?.showcase[i] ?? {}) })),
  };
}

export type Content = ReturnType<typeof getContent>;
