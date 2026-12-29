# Gedion Aschalew (Yirubal) — Editorial Portfolio

Obsidian-and-red editorial portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## What's Inside

- **Editorial Home (`/`)** — Giant fading red `PORTFOLIO` hero with scroll-linked portrait slot, proof strip with verifiable links (`INSA`, `NetStitch v0.3.0`, `68 Python tests`, `9 projects · 6 public repos`), 3 featured project cards + compact index for builds `04–09`, 3-column centerpiece (**Education & 4 Categorized Skill Groups / 36 skills**, **Work Process**, **Quote Panel**), full **About & Experience** timeline (`INSA`, `@hacknow11`, `Mekelle University`), **Layer 7 WAF Build Journal**, interactive client-side **Simulated WAF Request Demo**, and **Contact** with copyable email, Recruiter Brief, and CSS laptop mockup.
- **Complete Archive (`/projects`)** — Filterable view of all **9 projects** (`All`, `Released`, `In progress`, `Private`).
- **Full Case Studies (`/projects/[slug]`)** — Static-prerendered pages for all 9 builds with fast-scan TL;DR (`Problem`, `My role`, `Result`), Before & After comparisons, verified NetStitch CLI session output, interactive keyboard-accessible SVG **Architecture Diagrams** (with mobile list view), Engineering Field Notes, and Prev/Next navigation.
- **Interactive CV / Resume (`/resume`)** — Printable A4 executive CV sheet synced with all 9 projects, skills, and experience, with `Copy brief`, `Print / Save PDF`, and `Download PDF` (`public/resume.pdf`).
- **Command Console (`Ctrl+K`)** — Keyboard-driven palette to jump across sections, all 9 case studies, `/resume`, copy email/brief, or run shell commands (`whoami`, `ls projects`, `inspect waf`, `hacknow11`, `cat resume`, `sudo hire gedion`).
- **Live Local Clock** — Displays live East Africa Time (`EAT / UTC+3`) for Mekelle, Ethiopia.
- **Resume** — Bundled 1-page PDF at `public/resume.pdf`.
- **Sitemap** — Auto-generated at `/sitemap.xml`.

## Local Development

```bash
npm install
npm run dev
```

## Checks & Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Optional Drop-In Media

Place real assets in `public/` to automatically replace the visible placeholders (no code changes needed):

- `public/portrait.webp` — Cut-out portrait for the hero
- `public/projects/waf.webp` — Layer 7 WAF screenshot
- `public/projects/netstitch.webp` — NetStitch screenshot
- `public/projects/pki-ca.webp` — PKI Issuing CA Portal screenshot
