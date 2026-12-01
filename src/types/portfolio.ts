import type { LucideIcon } from "lucide-react";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "telegram"
  | "instagram"
  | "facebook"
  | "x"
  | "email"
  | "phone";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface Profile {
  /** Full name, used in metadata, footer and about card. */
  name: string;
  /** Short name shown large in the hero. */
  heroName: string;
  shortName: string;
  roles: string[];
  /** Short green line under the name in the hero. */
  headline: string;
  tagline: string;
  quote: string;
  /** Large statement that lights up word-by-word in About. */
  statement: string;
  /** Short story blocks shown as cards in About. */
  bio: { title: string; text: string }[];
  /** Label/value pairs on the About profile card. */
  facts: { label: string; value: string }[];
  location: string;
  email: string;
  phone?: string;
  availability: string;
  /** Small badges under the hero (scholarships, degrees…). */
  badges: string[];
  /** Shown in the about-me code card. */
  focus: string[];
  /** Path under /public. */
  photo: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface SkillGroup {
  icon: LucideIcon;
  title: string;
  description: string;
  skills: string[];
}

export type TechCategory = "Frontend" | "Mobile" | "Backend" | "Database" | "DevOps" | "Security" | "AI";

export interface TechItem {
  name: string;
  category: TechCategory;
  /** Optional icon under /public/images/tools. */
  icon?: string;
}

export type ProjectCategory = "Web" | "Mobile" | "Security";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  /** Primary category first; a project can belong to several. */
  categories: ProjectCategory[];
  tags: string[];
  year?: string;
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  /** Two colors used to generate the project's artwork. */
  palette: [string, string];
  metrics?: { label: string; value: string }[];
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  type: string;
  period: string;
  location: string;
  logo?: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  location?: string;
  logo?: string;
  kind: "Degree" | "Training" | "School";
  status?: string;
  /** Featured entries get a big card; the rest go on the timeline. */
  featured?: boolean;
  /** Key numbers shown on featured cards. */
  stats?: { value: string; label: string }[];
  description: string;
  highlights: string[];
}

export type CertIssuer = "KSHRD" | "ThinkCyber" | "Cisco" | "ANT" | "Other";

export interface Certification {
  title: string;
  issuer: string;
  /** Used for filtering. */
  group: CertIssuer;
  date?: string;
  credentialId?: string;
  /** Certificate scan under /public/images/certificates. */
  image: string;
  /** Short note shown on the card (award, hours…). */
  note?: string;
  highlight?: boolean;
  skills: string[];
}

export interface NavItem {
  id: string;
  label: string;
  /** Only shown in the desktop bar on extra-wide screens (always in the mobile menu). */
  wideOnly?: boolean;
}

export interface ShowcaseItem {
  id: "mobile" | "web" | "security";
  title: string;
  kicker: string;
  description: string;
  points: string[];
  stack: string[];
}
