/**
 * Translatable fields of the portfolio content. Each locale file supplies these;
 * anything not listed (names, links, tech names, certificate titles…) stays as in
 * src/data/portfolio.ts. Arrays are matched to the base data by position.
 */
export interface ContentTranslation {
  profile: {
    roles: string[];
    headline: string;
    tagline: string;
    quote: string;
    statement: string;
    bio: { title: string; text: string }[];
    facts: { label: string; value: string }[];
    location: string;
    availability: string;
    badges: string[];
  };
  /** nav id → label */
  nav: Record<string, string>;
  heroFocus: string[];
  stats: string[];
  skillGroups: { title: string; description: string }[];
  securityFocus: { area: string; level: string }[];
  softSkills: string[];
  /** project slug → text */
  projects: Record<string, { summary: string; description: string }>;
  experiences: { role: string; type: string; location: string; summary: string; achievements: string[] }[];
  education: {
    degree?: string;
    location?: string;
    status?: string;
    description: string;
    highlights?: string[];
    stats?: string[];
  }[];
  /** certificate image path → note */
  certificationNotes: Record<string, string>;
  showcase: { title: string; description: string; points: string[] }[];
}
