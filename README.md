# Gedion Aschalew (Yirubal) — Editorial One-Page Portfolio

A bold, high-contrast obsidian-and-red one-page developer portfolio built from scratch with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Sections

1. **Top bar** — Role and `Open to work` indicator with red star.
2. **Hero** — Giant fading red `PORTFOLIO` wordmark, overlapping portrait slot (`public/portrait.webp`), `Hello, I'm` in `Allura`, stacked `GEDION ASCHALEW` in `Anton`, concise intro, `Mekelle, Ethiopia`, `View projects` & `Download CV` (`/resume.pdf`), plus verified highlights (`INSA`, `v0.3.0`, `5th year`).
3. **Selected Projects** — `Layer 7 WAF` (in progress, private), `NetStitch` (`v0.3.0`), and `PKI CA Portal` with hover-zoom screenshot frames.
4. **Three Columns** — Education & skills tags, 5-step vertical work process (`Understand` → `Design` → `Build` → `Test` → `Ship`), and red quote panel (`"Build it, then try to break it."`).
5. **Contact** — Direct email, GitHub, LinkedIn, Telegram (`@hacknow11`), and location alongside a pure CSS laptop mockup previewing this site.

## Adding Your Real Images

The site renders clearly labeled placeholder frames until you drop in your own assets:

- `public/portrait.webp` — Cut-out portrait for the hero centerpiece
- `public/projects/waf.webp` — Layer 7 WAF screenshot
- `public/projects/netstitch.webp` — NetStitch screenshot
- `public/projects/pki-ca.webp` — PKI CA Portal screenshot

All four images load automatically with zero code changes.

## Local Development

```bash
npm install
npm run dev
```

Verify locally:

```bash
npm run lint
npx tsc --noEmit
npm run build
```
