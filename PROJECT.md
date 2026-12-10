# PROJECT.md — Portfolio V2

## Purpose
Single-page portfolio repositioning Mangal Soren as an **AI & Automation Builder**:
AI-powered applications, automation workflows, open-source n8n nodes, and a local AI lab.

## Stack
- Plain HTML + CSS + vanilla JS. No dependencies, no build.
- Fonts: Space Grotesk (display) + Inter (body) from Google Fonts.
- Live data: npm public APIs (`api.npmjs.org` downloads, `registry.npmjs.org` versions),
  CORS-enabled, no keys.
- Hosting target: GitHub Pages, project subpath `/portfolio/`.

## Structure
- `index.html` — markup for all sections, nav, hero, demos, footer, QR modal, meta/OG/JSON-LD.
- `style.css` — design tokens + full dark theme + responsive rules + reduced-motion.
- `script.js` — renders packages, projects, automation, lab, experience, leadership,
  research, education; nav scrollspy, accordions, show-more, demos, video, QR, vCard,
  toast, clock.
- `assets/js/data.js` — single source of truth for all content and links.
- `assets/js/metrics.js` — live npm fetch, 30-min localStorage cache, snapshot fallback.
- `assets/js/hero.js` — SVG node/particle system with 3 modes, tooltips, play/pause, log.
- `assets/img/` — favicons, `og-image.png` (1200×630), `qr-portfolio.png`.
- `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`.
- `CONTENT.md` — editing guide; `README.md` — repo overview.
- Legacy, unlinked: `assets_backup/`, `dbz/`, `screensaver.html`, `thankyou.html`.

## Layout defaults (compact)
- npm: 4-col desktop, 2-col ≤1024, 1-col ≤760; chips hidden ≤480.
- Projects: all featured (4) visible, rest behind `#showAllProjects`.
- Experience: collapsed `<details>` rows; leadership/education/certs in `details.bg-more`.
- Research: collapsed `<details>` abstracts.
- Hero: mobile viewBox `500×520`; log list hidden ≤480, simulated note visible.

## Design tokens
`--bg:#090B10`, `--surface:#141820`, `--blue:#3B82F6`, `--cyan:#22D3EE`, `--text:#F1F5F9`.

## Verified data snapshot (Dec 10, 2026)
- `n8n-nodes-whatsapp-callmebot` v1.0.7 — 195 weekly downloads
- `n8n-nodes-ashby` v0.1.0 — 304
- `n8n-nodes-shiprocket` v0.1.0 — 368
- `n8n-nodes-razorpayx` v0.1.0 — 366
- Combined: 1,233 weekly downloads
