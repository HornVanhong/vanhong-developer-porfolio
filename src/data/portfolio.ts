/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 *  Every piece of text on the site comes from this file.
 *  Content migrated from https://vanhongcyberportfolio.vercel.app/
 * ─────────────────────────────────────────────────────────────
 */
import {
  Bot,
  Cpu,
  Lock,
  Code2,
  Network,
  ServerCog,
  Shield,
  ShieldCheck,
  Smartphone,
  Users,
  GraduationCap,
  Presentation,
  Workflow,
  Search,
  Wrench,
} from "lucide-react";

import type {
  Certification,
  Education,
  Experience,
  Highlight,
  NavItem,
  Profile,
  Project,
  ShowcaseItem,
  SkillGroup,
  Stat,
  TechItem,
} from "@/types/portfolio";

/** Base URL of the previous portfolio — still hosts the CV and certificate files. */
const LEGACY = "https://vanhongcyberportfolio.vercel.app";

export const siteConfig = {
  url: LEGACY,
  title: "Horn Vanhong — Software Developer & Cybersecurity Specialist",
  description:
    "Portfolio of Horn Vanhong, a RUPP Computer Science graduate building full-stack web apps with Next.js and Spring Boot, mobile apps with React Native and Flutter, with a focus on defensive cybersecurity.",
};

export const profile: Profile = {
  name: "Horn Vanhong",
  heroName: "Vanhong",
  shortName: "VH",
  roles: ["Software Developer", "Full-Stack Developer", "Mobile Developer", "Security-minded Engineer"],
  headline: "I build fast, scalable and secure apps for web and mobile.",
  quote: "I don't just build software. I understand how to secure it.",
  statement:
    "Developer by craft, defender by mindset: I design, build and harden software end to end, from the first commit to the last log line.",
  tagline:
    "From Next.js and Spring Boot to React Native and Flutter, with security built in from the first commit.",
  bio: [
    {
      title: "What I build",
      text: "Full-stack web apps with Next.js and Spring Boot, and cross-platform mobile apps with React Native and Flutter — deployed with Docker and AWS, built to be fast and maintainable.",
    },
    {
      title: "Security mindset",
      text: "Through the MPTC Think Cyber scholarship at ANT Technology Training Center, taught by ThinkCyber India, I trained in Linux, Python, network research and penetration testing. I write code knowing how it can be attacked.",
    },
    {
      title: "Experience",
      text: "Front-end intern on mobile banking at RHB Bank Cambodia, ICT teacher at Golden Bridge International School, and KSHRD scholar, where my team won the Coding Challenge 2026 Top 1 Award.",
    },
  ],
  facts: [
    { label: "Degree", value: "B.Sc. Computer Science, RUPP '25" },
    { label: "Scholarships", value: "MPTC Think Cyber · KSHRD" },
    { label: "Experience", value: "RHB Bank · Golden Bridge · DDD" },
    { label: "Location", value: "Phnom Penh, Cambodia" },
    { label: "Status", value: "Available for opportunities" },
  ],
  location: "Phnom Penh, Cambodia",
  email: "vanhonghorn37@gmail.com",
  phone: "+855 86-378-933",
  availability: "Available for opportunities",
  badges: ["RUPP Computer Science '25", "MPTC Think Cyber Scholar", "KSHRD Scholar"],
  focus: ["Next.js", "Spring Boot", "React Native", "Flutter", "Defensive Cyber"],
  photo: "/images/profle/VH_Profile.png",
  resumeUrl: `${LEGACY}/CV/Horn%20Vanhong(CV).pdf`,
  socials: [
    { platform: "github", label: "GitHub", href: "https://github.com/HornVanhong" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/horn-vanhong-45366324a/" },
    { platform: "telegram", label: "Telegram", href: "https://t.me/vanhongVH" },
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/hornvanhong" },
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1DSTqwRuh5/?mibextid=wwXIfr" },
    { platform: "email", label: "Email", href: "mailto:vanhonghorn37@gmail.com" },
  ],
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "showcase", label: "3D Work", wideOnly: true },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];

/** Four focus tiles along the bottom of the hero. */
export const heroFocus = [
  { icon: Code2, label: "Full-Stack Web" },
  { icon: Smartphone, label: "Mobile Apps" },
  { icon: Cpu, label: "AI Engineering" },
  { icon: Lock, label: "Secure by Design" },
];


export const highlights: Highlight[] = [
  {
    icon: ShieldCheck,
    title: "Defensive security",
    description: "Log forensics, SIEM, IDS/IPS and host hardening on Linux.",
  },
  {
    icon: Code2,
    title: "Full-stack web",
    description: "Next.js front ends backed by Spring Boot APIs and PostgreSQL.",
  },
  {
    icon: Smartphone,
    title: "Cross-platform mobile",
    description: "React Native and Flutter apps, including production banking features.",
  },
  {
    icon: Bot,
    title: "AI for security",
    description: "Exploring machine learning to automate detection and analysis.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Defensive operations, monitoring and host hardening.",
    skills: [
      "Cybersecurity Fundamentals",
      "Linux Admin (Kali, Parrot, Debian, CentOS)",
      "Log Analysis & SIEM (Wazuh, Splunk, ELK)",
      "Protocol Analysis (ARP, DNS, DHCP, TCP/IP)",
      "Wireshark & tcpdump",
      "Snort & Suricata IDS/IPS",
      "Host Defense (Fail2ban, UFW, iptables)",
    ],
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Modern, typed and responsive front ends.",
    skills: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "SASS",
      "Styled Components",
      "Fabric.js",
      "Tesseract.js",
      "WebAssembly",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform apps for iOS and Android.",
    skills: ["React Native", "Flutter", "Dart", "TypeScript", "State Management", "Mobile UI/UX"],
  },
  {
    icon: ServerCog,
    title: "Back-End & Database",
    description: "APIs and services that power the apps.",
    skills: ["Spring Boot", "Java", "REST API", "PostgreSQL", "Python (FastAPI)"],
  },
  {
    icon: Network,
    title: "Networking",
    description: "How traffic flows, and how to inspect it.",
    skills: ["Routing & Switching", "Cisco Packet Tracer", "TCP/IP", "Network Security Architecture"],
  },
  {
    icon: Wrench,
    title: "Tools & Workflow",
    description: "Shipping as a team, reliably.",
    skills: ["Git", "Bitbucket", "Jira", "Docker", "AWS ECS", "Terraform"],
  },
];

/** Penetration-testing tool map, grouped by kill-chain stage. */
export const pentestToolkit: { stage: string; tools: string[] }[] = [
  { stage: "Recon", tools: ["Shodan", "theHarvester", "Amass & Subfinder", "Maltego", "Whois / Dig / DNSrecon"] },
  { stage: "Network", tools: ["Nmap", "Wireshark", "tcpdump", "Masscan", "Netcat"] },
  { stage: "Web AppSec", tools: ["Burp Suite", "OWASP ZAP", "SQLmap", "Postman / curl", "Nikto"] },
  { stage: "Fuzzing", tools: ["Gobuster", "ffuf", "Dirb / Dirsearch", "Enum4linux"] },
  { stage: "Exploit", tools: ["Metasploit", "Sliver", "Hydra", "John the Ripper", "Hashcat"] },
  {
    stage: "Defense",
    tools: ["OpenVAS & Nessus", "Nuclei", "Snort & Suricata", "Fail2ban / UFW / iptables", "Wazuh / Splunk / ELK"],
  },
];

export const securityFocus: { area: string; level: string }[] = [
  { area: "Application Security", level: "Core" },
  { area: "Penetration Testing", level: "Hands-on" },
  { area: "Vulnerability Assessment", level: "Specialization" },
  { area: "Security Automation", level: "Hands-on" },
  { area: "AI for Cybersecurity", level: "Research" },
];

export const softSkills: { icon: typeof Users; label: string }[] = [
  { icon: Users, label: "Agile & Teamwork" },
  { icon: Presentation, label: "Teaching & Leadership" },
  { icon: Search, label: "Analytical thinking" },
  { icon: Workflow, label: "Code reviews & sprints" },
  { icon: GraduationCap, label: "Continuous learning" },
];

const TOOLS = "/images/tools";

export const techStack: TechItem[] = [
  { name: "Next.js", category: "Frontend", icon: `${TOOLS}/nextjs.webp` },
  { name: "React", category: "Frontend", icon: `${TOOLS}/react.webp` },
  { name: "TypeScript", category: "Frontend", icon: `${TOOLS}/typescript.webp` },
  { name: "JavaScript", category: "Frontend", icon: `${TOOLS}/javascript.webp` },
  { name: "Tailwind CSS", category: "Frontend", icon: `${TOOLS}/tailwind.webp` },
  { name: "HTML", category: "Frontend", icon: `${TOOLS}/html.webp` },
  { name: "CSS", category: "Frontend", icon: `${TOOLS}/css.webp` },
  { name: "React Native", category: "Mobile", icon: `${TOOLS}/react.webp` },
  { name: "Flutter", category: "Mobile" },
  { name: "Dart", category: "Mobile" },
  { name: "Spring Boot", category: "Backend", icon: `${TOOLS}/spring-boot.webp` },
  { name: "Java", category: "Backend", icon: `${TOOLS}/java.webp` },
  { name: "Python", category: "Backend", icon: `${TOOLS}/python.webp` },
  { name: "Cloudflare Workers", category: "Backend", icon: `${TOOLS}/cloudflare-workers.webp` },
  { name: "PostgreSQL", category: "Database", icon: `${TOOLS}/postgresql.webp` },
  { name: "Docker", category: "DevOps", icon: `${TOOLS}/docker.webp` },
  { name: "Git", category: "DevOps", icon: `${TOOLS}/git.webp` },
  { name: "GitHub", category: "DevOps", icon: `${TOOLS}/github.webp` },
  { name: "Linux", category: "DevOps", icon: `${TOOLS}/linux.webp` },
  { name: "Kali Linux", category: "Security", icon: `${TOOLS}/kali.webp` },
  { name: "Burp Suite", category: "Security", icon: `${TOOLS}/burp-suite.webp` },
  { name: "OWASP ZAP", category: "Security", icon: `${TOOLS}/zap.webp` },
  { name: "OWASP", category: "Security", icon: `${TOOLS}/owasp.webp` },
  { name: "Nmap", category: "Security", icon: `${TOOLS}/nmap.webp` },
  { name: "Wireshark", category: "Security", icon: `${TOOLS}/wireshark.webp` },
  { name: "sqlmap", category: "Security", icon: `${TOOLS}/sqlmap.webp` },
  { name: "Nuclei", category: "Security", icon: `${TOOLS}/nuclei.webp` },
  { name: "Splunk", category: "Security", icon: `${TOOLS}/splunk.webp` },
  { name: "YARA", category: "Security", icon: `${TOOLS}/yara.webp` },
  { name: "ClamAV", category: "Security", icon: `${TOOLS}/clamav.webp` },
  { name: "Gemini", category: "AI", icon: `${TOOLS}/gemini.webp` },
  { name: "Ollama", category: "AI", icon: `${TOOLS}/ollama.webp` },
  { name: "vLLM", category: "AI", icon: `${TOOLS}/vllm.webp` },
  { name: "Textual", category: "AI", icon: `${TOOLS}/textual.webp` },
];

export const projects: Project[] = [
  {
    slug: "coffee-commerce",
    title: "Coffee Commerce",
    summary: "Bilingual (EN/KM) specialty-coffee e-commerce platform for Cambodia.",
    description:
      "A full-stack specialty-coffee store for the Cambodian market with English and Khmer support. Next.js front end, Spring Boot and PostgreSQL back end, containerised with Docker and deployed to AWS ECS Fargate with Terraform.",
    categories: ["Web"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Spring Boot", "PostgreSQL", "AWS ECS", "Terraform", "Docker"],
    featured: true,
    liveUrl: "http://coffee-commerce-prod-alb-1069887101.ap-southeast-2.elb.amazonaws.com/en",
    repoUrl: "https://github.com/HornVanhong/Coffee_Ecommerce",
    palette: ["#22c55e", "#06b6d4"],
  },
  {
    slug: "smart-certificate",
    title: "Smart Certificate",
    summary: "Design, batch-issue and QR-verify certificates.",
    description:
      "A certificate platform with a Fabric.js canvas designer, batch issuance and QR-code verification. Built on Next.js and Spring Boot with PostgreSQL, running on AWS ECS.",
    categories: ["Web"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Fabric.js", "Spring Boot", "PostgreSQL", "AWS ECS", "Docker"],
    featured: true,
    liveUrl: "http://smart-cert-prod-alb-315902750.ap-southeast-2.elb.amazonaws.com/",
    repoUrl: "https://github.com/HornVanhong/SmartCertificate",
    palette: ["#2bff88", "#14b8a6"],
  },
  {
    slug: "cyberlab",
    title: "CyberLab",
    summary: "Defensive cybersecurity lab with protocol modules and traffic analysis.",
    description:
      "A hands-on learning lab for defensive security: network-protocol modules and Wireshark-based traffic analysis exercises, delivered through a Next.js app.",
    categories: ["Security", "Web"],
    tags: ["Linux", "Wireshark", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker"],
    liveUrl: "https://cyber-lab-roan.vercel.app",
    repoUrl: "https://github.com/HornVanhong/CyberLab",
    palette: ["#10b981", "#84cc16"],
  },
  {
    slug: "edutrace",
    title: "EduTrace",
    summary: "Academic management and progress tracking for educators and students.",
    description:
      "A platform that helps educators manage classes and track student progress, with a Next.js client and a Spring Boot REST API over PostgreSQL.",
    categories: ["Web"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Spring Boot", "REST API", "PostgreSQL"],
    repoUrl: "https://github.com/HornVanhong/EduTrace",
    palette: ["#5eead4", "#22c55e"],
  },
  {
    slug: "smartcv-v2",
    title: "SmartCV V2",
    summary: "CV builder with a live A4 editor and client-side PDF export.",
    description:
      "Write your CV and watch an A4 preview update live, then export a PDF generated entirely in the browser with React PDF.",
    categories: ["Web"],
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "React PDF"],
    liveUrl: "https://smart-cvv-2.vercel.app",
    repoUrl: "https://github.com/HornVanhong/SmartCVV2",
    palette: ["#4ade80", "#0ea5e9"],
  },
  {
    slug: "textsnap",
    title: "TextSnap",
    summary: "OCR that runs entirely in your browser.",
    description:
      "Extract text from images without uploading them anywhere: Tesseract.js compiled to WebAssembly does the recognition client-side.",
    categories: ["Web"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Tesseract.js", "WebAssembly"],
    liveUrl: "https://text-snap-navy.vercel.app",
    repoUrl: "https://github.com/HornVanhong/TextSnap",
    palette: ["#a3e635", "#10b981"],
  },
  {
    slug: "dramtranslatorapp",
    title: "DramTranslatorApp",
    summary: "Video subtitle extraction and translation pipeline.",
    description:
      "Pulls speech from video with FFmpeg, transcribes it with Faster Whisper behind a FastAPI service, and translates the subtitles. Dart and Next.js clients, Dockerised.",
    categories: ["Mobile", "Web"],
    tags: ["Dart", "Python (FastAPI)", "Faster Whisper", "FFmpeg", "Next.js", "Docker"],
    repoUrl: "https://github.com/HornVanhong/DramTranslatorApp",
    palette: ["#34d399", "#22d3ee"],
  },
  {
    slug: "flutter-mobile-app",
    title: "Flutter Mobile App",
    summary: "Telecom-style mobile app with balance and service screens.",
    description:
      "A Flutter app inspired by Cambodian telecom apps such as Cellcard: account balance, service packages and a polished mobile UI backed by a REST API.",
    categories: ["Mobile"],
    tags: ["Flutter", "Dart", "REST API", "State Management", "Mobile UI/UX"],
    palette: ["#86efac", "#14b8a6"],
  },
];


export const experiences: Experience[] = [
  {
    role: "ICT Teacher",
    company: "Golden Bridge International School",
    logo: "/images/logos/golden-bridge.png",
    type: "Full-time",
    period: "Sep 2025 — Jan 2026",
    location: "Phnom Penh, Cambodia",
    summary: "Taught ICT and computer literacy, helping students build practical digital skills.",
    achievements: [
      "Delivered ICT and computer-literacy lessons across classes.",
      "Prepared teaching materials and hands-on exercises.",
      "Evaluated student progress and adapted lessons accordingly.",
    ],
    stack: ["ICT Education", "Computer Literacy", "Educational Technology", "Leadership"],
  },
  {
    role: "Digital Banking Intern — Front-End Developer",
    company: "RHB Bank Cambodia",
    logo: "/images/logos/RHB.webp",
    type: "Internship",
    period: "Dec 2023 — Dec 2024",
    location: "Phnom Penh, Cambodia",
    summary: "Built mobile-banking features in React Native as part of the digital banking team.",
    achievements: [
      "Developed mobile-banking features with React Native and TypeScript.",
      "Built reusable UI components shared across screens.",
      "Worked in sprints with Jira and took part in code reviews on Bitbucket.",
    ],
    stack: ["React Native", "TypeScript", "SASS", "Styled Components", "Bitbucket", "Jira", "Git"],
  },
  {
    role: "Labeler",
    company: "Digital Data Divide (DDD)",
    logo: "/images/logos/DDD.png",
    type: "Full-time",
    period: "Sep 2022 — May 2023",
    location: "Phnom Penh, Cambodia",
    summary: "Produced high-quality training data for machine-learning datasets.",
    achievements: [
      "Labeled data for machine-learning datasets.",
      "Ran quality checks and audited datasets for consistency.",
    ],
    stack: ["Data Annotation", "Quality Assurance", "Dataset Auditing", "Teamwork"],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Computer Science",
    school: "Royal University of Phnom Penh (RUPP)",
    logo: "/images/logos/Rupp_logo.webp",
    period: "2021 — 2025",
    location: "Phnom Penh, Cambodia",
    kind: "Degree",
    featured: true,
    stats: [
      { value: "4", label: "Years" },
      { value: "2025", label: "Graduated" },
      { value: "2", label: "Tracks" },
    ],
    description:
      "Computer Science degree covering algorithms, databases, networking and software engineering, on the Cybersecurity and Software Development track.",
    highlights: ["Cybersecurity track", "Software Development", "Algorithms", "Databases", "Networking"],
  },
  {
    degree: "Software Experts Training Program",
    school: "Korea Software HRD Center (KSHRD)",
    period: "Feb — Jul 2026",
    location: "Phnom Penh, Cambodia",
    logo: "/images/logos/KSHRD.webp",
    kind: "Training",
    featured: true,
    stats: [
      { value: "810", label: "Hours" },
      { value: "#1", label: "Challenge" },
      { value: "14th", label: "Generation" },
    ],
    status: "KSHRD Scholarship",
    description:
      "Full-time scholarship programme of lectures, lab research and team projects across back end, front end, mobile and AI engineering — team won the Coding Challenge Top 1 Award.",
    highlights: ["14th Basic Course", "Spring Boot", "Java", "REST API", "Next.js", "React Native", "AI Engineering"],
  },
  {
    degree: "Penetration Testing & Cybersecurity",
    school: "ANT Technology Training Center",
    period: "Nov 2025 — Aug 2026",
    location: "Phnom Penh, Cambodia",
    logo: "/images/logos/ANT.png",
    kind: "Training",
    featured: true,
    status: "MPTC Think Cyber Scholarship",
    stats: [
      { value: "9", label: "Months" },
      { value: "5", label: "Modules" },
      { value: "2026", label: "Completed" },
    ],
    description:
      "Scholarship programme taught by ThinkCyber India on the Cyberium Arena simulator: from cyber fundamentals, Linux and Python to network research and hands-on penetration testing.",
    highlights: ["Intro to Cyber", "Linux", "Python", "Network Research", "Penetration Testing", "Cyberium Arena"],

  },
  {
    degree: "CCNAv7 & Cybersecurity Pathway",
    school: "Cisco Networking Academy",
    period: "2023 — 2025",
    kind: "Training",
    description:
      "CCNAv7 networking courses followed by the Junior Cybersecurity Analyst career path, with hands-on labs in Cisco Packet Tracer.",
    highlights: [
      "Introduction to Networks (ITN)",
      "Enterprise Networking, Security & Automation (ENSA)",
      "Junior Cybersecurity Analyst · Learn-A-Thon 2025 award",
    ],
  },
  {
    degree: "Flutter 2",
    school: "Instinct Institute",
    period: "2023",
    logo: "/images/logos/Instinct.jpeg",
    kind: "Training",
    description: "Cross-platform mobile development with Flutter and Dart.",
    highlights: ["Flutter", "Dart"],
  },
  {
    degree: "High School Diploma",
    school: "Vathanak Chhungleap",
    period: "2020 — 2021",
    logo: "/images/logos/HighSchool.webp",
    kind: "School",
    description: "Upper-secondary education.",
    highlights: [],
  },
];

const CERT = "/images/certificates";

export const certifications: Certification[] = [
  {
    title: "Coding Challenge 2026 — Certificate of Excellence",
    issuer: "Korea Software HRD Center",
    group: "KSHRD",
    date: "May 2026",
    image: `${CERT}/kshrd-coding-challenge-excellence.webp`,
    note: "Top 1 Award — 36-hour team build",
    highlight: true,
    skills: ["Full-Stack", "Teamwork", "Problem Solving"],
  },
  {
    title: "Penetration Testing — Certificate of Completion",
    issuer: "ANT Technology Training Center",
    group: "ANT",
    date: "Aug 2026",
    image: `${CERT}/ant-penetration-testing.webp`,
    note: "MPTC Think Cyber Scholarship · Nov 2025 – Aug 2026",
    skills: ["Pentesting", "Vulnerability Assessment"],
  },
  {
    title: "14th Basic Course — Software Experts Training Program",
    issuer: "Korea Software HRD Center",
    group: "KSHRD",
    date: "Jul 2026",
    image: `${CERT}/kshrd-basic-course.webp`,
    note: "810 hours, full-time",
    skills: ["Spring Boot", "Next.js", "Projects"],
  },
  {
    title: "Coding Challenge 2026 — Certificate of Participation",
    issuer: "Korea Software HRD Center",
    group: "KSHRD",
    date: "May 2026",
    image: `${CERT}/kshrd-coding-challenge-participation.webp`,
    note: "HRD Community Platform project",
    skills: ["Full-Stack", "Teamwork"],
  },
  {
    title: "Penetration Testing (ZX301)",
    issuer: "ThinkCyber India · Cyberium Arena",
    group: "ThinkCyber",
    date: "May 2026",
    credentialId: "B365E8AD0D",
    image: `${CERT}/thinkcyber-zx301.webp`,
    skills: ["Pentesting", "Exploitation"],
  },
  {
    title: "Network Research (NX201)",
    issuer: "ThinkCyber India · Cyberium Arena",
    group: "ThinkCyber",
    date: "Feb 2026",
    credentialId: "167D6AEE5A",
    image: `${CERT}/thinkcyber-nx201.webp`,
    skills: ["Networking", "Recon"],
  },
  {
    title: "Python Fundamentals (XE105)",
    issuer: "ThinkCyber India · Cyberium Arena",
    group: "ThinkCyber",
    date: "Jan 2026",
    credentialId: "5969735F6F",
    image: `${CERT}/thinkcyber-xe105.webp`,
    skills: ["Python", "Automation"],
  },
  {
    title: "Linux Fundamentals (XE103)",
    issuer: "ThinkCyber India · Cyberium Arena",
    group: "ThinkCyber",
    date: "Dec 2025",
    credentialId: "8B14C5D860",
    image: `${CERT}/thinkcyber-xe103.webp`,
    skills: ["Linux", "Bash"],
  },
  {
    title: "Intro to Cyber (XE101)",
    issuer: "ThinkCyber India · Cyberium Arena",
    group: "ThinkCyber",
    date: "Nov 2025",
    credentialId: "E317F99959",
    image: `${CERT}/thinkcyber-xe101.webp`,
    skills: ["Cybersecurity"],
  },
  {
    title: "Learn-A-Thon 2025 — Learner Achievement Award",
    issuer: "Cisco Networking Academy",
    group: "Cisco",
    date: "Oct 2025",
    image: `${CERT}/cisco-learn-a-thon.webp`,
    note: "Exceptional learning achievement",
    skills: ["Award"],
  },
  {
    title: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    group: "Cisco",
    date: "Sep 2025",
    image: `${CERT}/cisco-junior-cybersecurity-analyst.webp`,
    skills: ["Network Security", "Incident Response", "Risk Assessment"],
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy · Dragon ICT Institute",
    group: "Cisco",
    date: "Sep 2025",
    image: `${CERT}/cisco-cybersecurity-essentials.webp`,
    skills: ["Cybersecurity"],
  },
  {
    title: "ICT — Video Editing Course",
    issuer: "Hallym University (IGSR) & World Together",
    group: "Other",
    date: "Aug 2025",
    image: `${CERT}/hallym-video-editing.webp`,
    note: "18-hour hybrid course",
    skills: ["ICT", "Video Editing"],
  },
  {
    title: "CCNAv7: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    group: "Cisco",
    date: "Aug 2024",
    image: `${CERT}/cisco-ccna-ensa.webp`,
    skills: ["Networking", "Security", "Automation"],
  },
  {
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    group: "Cisco",
    date: "Aug 2023",
    image: `${CERT}/cisco-ccna-itn.webp`,
    skills: ["Networking", "TCP/IP"],
  },
  {
    title: "Flutter 2 — Certificate of Completion",
    issuer: "Instinct Institute",
    group: "Other",
    date: "May 2023",
    image: `${CERT}/instinct-flutter.webp`,
    skills: ["Flutter", "Dart"],
  },
];

export const stats: Stat[] = [
  { value: projects.length, suffix: "+", label: "Engineering projects" },
  { value: certifications.length, label: "Certificates & awards" },
  { value: 4, suffix: "+", label: "Years in computing" },
  { value: 2025, label: "RUPP CS graduate" },
];

/** The three interactive 3D showcases (models live in /public/models, built from /blender). */
export const showcase: ShowcaseItem[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    kicker: "React Native · Flutter",
    description:
      "Cross-platform apps with native feel: smooth gestures, offline-ready data and polished UI, from banking features at RHB to Flutter apps.",
    points: ["Production banking features in React Native", "Flutter & Dart apps with REST APIs", "Reusable component systems"],
    stack: ["React Native", "Flutter", "Dart", "TypeScript"],
  },
  {
    id: "web",
    title: "Web Development",
    kicker: "Next.js · Spring Boot",
    description:
      "Fast, accessible full-stack products: Next.js front ends on Spring Boot APIs and PostgreSQL, containerised and deployed to AWS.",
    points: ["App Router, SSR & edge-ready Next.js", "Spring Boot REST APIs + PostgreSQL", "Docker, Terraform & AWS ECS"],
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL"],
  },
  {
    id: "security",
    title: "Penetration Testing",
    kicker: "Recon · Exploit · Defend",
    description:
      "Hands-on security from the MPTC Think Cyber programme: authorised assessments, log forensics and hardening, with findings turned into fixes.",
    points: ["Recon & scanning with Nmap, Nuclei", "Web AppSec with Burp Suite & ZAP", "Detection with Wazuh, Snort & Suricata"],
    stack: ["Kali Linux", "Burp Suite", "Nmap", "Wireshark"],
  },
];
