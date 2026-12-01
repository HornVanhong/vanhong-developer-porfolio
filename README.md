# Vanhong — Developer Portfolio

A futuristic, cyberpunk-inspired developer portfolio. Frontend only — no backend, database or API.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · Motion (Framer Motion) · GSAP + ScrollTrigger · Three.js + React Three Fiber + Drei · Lenis · Lucide

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (fully static)
npm run lint
```

## Make it yours

All content lives in **`src/data/portfolio.ts`**: name, roles, bio, socials, skills, tech stack, projects, experience, education and certifications. Types are in `src/types/portfolio.ts`.

- **Resume:** put your PDF at `public/resume.pdf`. The "Resume" button downloads it.
- **Site URL / SEO:** update `siteConfig` in the same file.
- **Colors:** the theme tokens (`--neon`, `--neon-2`, `--neon-3` and the shadcn tokens) are in `src/app/globals.css`, for both `:root` (light) and `.dark`.
- **Project artwork** is generated from each project's `palette`. No images are required.

## Project structure

```
src/
├─ app/                 layout (fonts, metadata, theme script), page, global styles
├─ data/portfolio.ts    all site content
├─ types/               content types
├─ components/
│  ├─ providers/        theme (no-flash dark/light), Lenis smooth scroll + GSAP sync
│  ├─ layout/           navbar, footer, preloader, cursor, scroll progress, background
│  ├─ sections/         hero, about, skills, tech-stack, projects, experience,
│  │                    education, certifications, contact
│  ├─ shared/           reusable bits: Section, Reveal, TiltCard, Magnetic, Marquee,
│  │                    ScrambleText, Counter, CyberFrame
│  ├─ three/            React Three Fiber hero scene (lazy-loaded, paused off-screen)
│  ├─ icons/            brand icons
│  └─ ui/               shadcn/ui components
└─ hooks/               useActiveSection
```

## Highlights

- Hero: your circular photo with orbiting stack icons, over a 3D scene (a glossy morphing shape, floating shapes and particles) that reacts to the pointer and to scrolling.
- "What I build": three interactive 3D scenes built in Blender and loaded as GLB files (phone, web-dev desk, pentest workstation), with live animated screens.
- GSAP intro timeline, a scroll-scrubbed About statement and a self-drawing experience timeline.
- Lenis smooth scrolling, kept in sync with GSAP ScrollTrigger.
- Dark/light mode with no flash, set by an inline head script, with a View Transitions cross-fade.
- Filterable projects with layout animations, 3D tilt cards and a details modal.
- The contact form validates on the client, then opens the visitor's email app with the message pre-filled.
- Accessibility: skip link, keyboard-navigable menus and dialog, `prefers-reduced-motion` respected throughout, and the custom cursor only appears on fine pointers.

## 3D models (Blender → GLB → Three.js)

The "What I build" section shows three interactive scenes: a smartphone, a web-dev desk setup and a
penetration-testing workstation. They're modelled **procedurally in Blender** by the Python scripts
in `blender/` and exported to `public/models/*.glb` (about 1.5 MB total, about 85k triangles).

```bash
# Rebuild one model (add --render <file.png> for a Cycles preview render)
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P blender/build.py -- phone
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P blender/build.py -- desk
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P blender/build.py -- workstation
```

- **Where things live:** shared helpers (materials, rounded and beveled shapes, export) are in `blender/common.py`, and each scene has its own script.
- **Screens:** the screens are UV-mapped planes named `Screen_*`. The site draws animated interfaces onto them each frame (`src/components/three/showcase/screen-painters.ts`).
- **Rendering:** realtime rendering uses studio light panels for reflections, contact shadows, N8AO ambient occlusion and bloom. The heavy post-processing turns off on phones and when the frame rate drops.

## Deploy to Vercel

Push this folder to a GitHub repository, then import it at [vercel.com/new](https://vercel.com/new). No environment variables are needed. You can also run `npx vercel` from the project folder.
