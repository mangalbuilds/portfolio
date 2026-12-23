# MEMORY.md — current state

## As of 2026-12-14 — refined technical redesign (DEPLOYED via push to main)
- Branch: `main`, pushed 2026-12-14 after explicit user approval ("git push kar de").
  Live site: https://mangalbuilds.github.io/portfolio/ (GitHub Pages from `main` root).
- Local-only exception: `AI_chatbots-group-original.pdf` backup is excluded via
  `.git/info/exclude` and intentionally NOT published.
- Cache-bust: `?v=12` on CSS/JS and OG/Twitter image URLs.
- Pre-refinement backup: `/Users/mangal777/Mangal/.portfolio-backups/2026-12-14-pre-refinement/`
  (files + `portfolio-uncommitted.patch` + git status).
- Direction: premium/technical editorial. Predominantly dark neutral surfaces with
  selective yellow/off-white/restrained-blue cards. Yellow block behind “Mangal.” in hero
  preserved and refined. Animated marquee removed entirely (HTML + CSS); replaced by a
  static core-stack capability strip.
- Section order: Hero → cap strip → Selected Work → Operating principles → Open Source →
  Automation → Demos → Lab → Research → Background/certs → Contact.
- Featured work: **Reconcile (lead), Vance AI, Prex, FlowSync**; 5 more projects behind
  “Show all 9 projects”. No résumé button (user will provide updated CV later).
- Fonts: Archivo Black (display) + Poppins (body). Content source: `assets/js/data.js`.

## Content facts verified
- Reconcile (`assets/js/data.js`): MCP action safety kit; demo
  https://reconcile.vancegrowth.pro and repo https://github.com/mangalbuilds/reconcile.
  Simulated payment/notification providers only; local stdio MCP server + demo dashboard.
  Actual local run in repo: `.venv/bin/python -m pytest -q` → **90 passed**
  (2026-12-14; repo README still says 86 — actual run wins).
  Benchmark (repo `bench/RESULTS.md`): 300 trials / 5 scenarios; duplicate trials
  A 80/100, B/C 0/100; unresolved B 40/100, C 20/100 with all 20 notification unknowns escalated.
- Certifications (4): Make Foundation (verified, Dec 10 2026), IBM Data Analytics,
  Google Digital Marketing, CFI Business Intelligence.
- Project previews: 9 real WebPs in `assets/img/projects/`. FlowSync cropped to the chat
  answer/input (880×495); UGhar cropped to central phone band (600×900) so services read
  larger in-card. No credentials/private data used.
- OG image regenerated to match refined hero (1200×630): static capability/work line,
  selected-work footer, yellow “Mangal.” block; Pillow overlay avoids Skia hairline artifact.

## Copy + Experience pass (2026-12-14, ?v=9)
- Overhyped copy toned down site-wide: hero/meta/principles rewritten in plain language
  (“Start with the problem.” / “Test it, then improve it.” / “Document the limits too.”);
  removed “AI-powered”, “fuzzy ideas”, “future isn’t found…”, “autonomous”, “smarter”,
  “hyperlocal”, “intake engine”, “scraping pipeline”, “instantly”, “blind-retry” phrasing.
- Experience & Background restructured **without redesign** (same timeline/typography/details):
  **01 Independent work** (Vance·TrackKaro, Prex, UGhar, Kanjo) → **02 Professional experience**
  (Tata Steel, Digital Remedy Techies, Vooz) → **03 Education & certifications** (visible certs +
  MBA/BBA cards; Leadership & toolkit stays collapsed below). Date/chevron contrast raised
  (`--dim` → `--ink-2`); independent dots filled yellow, professional hollow.
- Data: experience entries now carry `group` (`independent`/`professional`); descriptions/dates
  preserved. Education moved out of collapsed details into group 03.
- **Flagged for user confirmation (not changed):** Jan 2026 start dates + “Present” on
  Vance/TrackKaro, Prex (`2026 – Present`), UGhar (`Jan 2026 – Present`), Kanjo
  (`Sep 2026 – Present`); MBA note still “Degree requirements pending” (period 2023–2025) —
  completion status needs confirmation.

## Verified locally (2026-12-14, ?v=9)
- `node --check` passes: `script.js`, `assets/js/data.js`, `assets/js/metrics.js`, `assets/js/hero.js`.
- No horizontal overflow at 390 / 768 / 1440. Page heights: desktop 1440 = **8,633px**;
  tablet 768 = **11,319px**; mobile 390 = **14,080px** (education now visible in group 03).
- Counts: 9 projects (4 visible initially), 9 case-study drawers, 4 certs, 7 cap-strip items.
- Interactions pass: Show all projects toggle, case-study accordions (all 9), keyboard
  Enter on accordion (native button), QR modal open + Escape close, links (57, none empty/#).
- Images: with Show-all expanded + scroll, all 10 images complete, none broken.
- npm: live label “Live npm data · weekly downloads” (combined is dynamic; observed 373).
  Blocked-API test → fallback label “Snapshot · December 10, 2026”, combined 1,233.
- Reduced motion emulated: `prefers-reduced-motion: reduce` matches, hero starts paused
  (Play / aria-pressed=false), bubbles hidden, transitions ~0, scrollBehavior auto.
- No app console errors/uncaught exceptions observed in CDP runs.
- Local server: `http://localhost:8765/portfolio/`; Chrome CDP capture port `9226`.

## Local files changed (uncommitted)
- `index.html` — refined structure/order, cap strip, cert band, OG meta, `?v=8`.
- `style.css` — refined layer; marquee CSS removed; lead-preview stretch fixed.
- `script.js` — preview rendering, lead/project attrs, cert rendering.
- `assets/js/data.js` — Reconcile entry, previews/slugs, featured flags, cert objects.
- `assets/img/projects/*.webp` — 9 processed real previews.
- `assets/img/og-image.png` — refined 1200×630 OG.
- Memory docs updated alongside this pass.

## Hackathon origin line (2026-12-14, ?v=10, local/uncommitted)
- Reconcile card now carries a subtle origin line under the role:
  “Built for Agent Stack 48 (LabLab) · 48h · Dec 2026” linking to the event page
  (lablab.build). Wording chosen by user — no submitted/winner/placing claim
  (submission result not verified in LabLab-MCP docs).
- System: optional `origin` object (`text` + `href`) in `assets/js/data.js`;
  `script.js` renders `.project-origin` only when present. Other 8 projects
  unchanged. Future hackathon projects reuse the same field — no new section.
- Verified this run: `node --check` ×4 pass; headless DOM = 9 cards / 9 accordions /
  exactly 1 origin line; desktop + narrow screenshots show lead card intact.
- Still local-only: no commit/push/deploy (user review gate unchanged).

## Creatorlytics + CreatiGenHQ in Background (2026-12-14, ?v=11, local/uncommitted)
- Both were already Selected Work projects #8/#9 (`featured: false`, behind Show-all,
  links verified live 200). Per user choice they are NOT featured; instead added to
  Background → 01 Independent work as `Creator Product Builder` (Creatorlytics) and
  `Prototype Builder` (CreatiGenHQ), period `2026` only — exact months not verified
  locally (CreatiGen local repo empty/broken; Creatorlytics git starts Jan 2026).
  Bullets condensed from their existing case-study copy, no new claims.
- Verified: `node --check` ×4 pass; DOM renders exactly 1 row each; tall-window
  screenshot shows both rows under Kanjo, layout intact. User to confirm exact
  periods/role titles if they differ. Still no commit/push/deploy.

## Hero visual enlarged/premium (2026-12-14, ?v=12, local/uncommitted)
- User asked for the right-side hero panel (tabs + SVG flow + SIM log) bigger and
  more premium. CSS-only in the refined layer: hero-grid columns swapped to
  `0.96fr 1.04fr` (gap 48px), panel padding 14→20px, radius 10→14px, gradient
  surface + layered shadow, tabs/play larger (0.78rem/0.74rem, 6px radius, active
  tab glow), canvas radius 10px, node labels 17→19px SVG units, halo opacity
  0.45→0.65 + stronger core glow, log type up (0.78rem, taller min-height).
  No JS/markup change; mobile viewBox/log rules untouched.
- Verified: `node --check` ×4 pass; desktop screenshot shows wider panel balanced
  with left copy; 500px screenshot shows tabs+Pause in one row, vertical flow
  intact, no overflow. Still local-only, no commit/push/deploy.

## AI_chatbots.pdf title page (2026-12-14, local)
- Per owner statement (his project, lent to two others to use), portfolio copy of
  `assets_backup/documents/AI_chatbots.pdf` page 1 now shows only “Mangal Soren”
  (Mustafa Ali + Palak redacted via PyMuPDF; text removed, not just covered).
  Group-title original preserved as `AI_chatbots-group-original.pdf` in same folder.
  Verified: 20 pages intact, extraction has Mangal only, served HTTP 200.

## README + website sync (?v=13, 2026-12-17)
- Scope chosen by user: README + website both; Johar added while keeping all existing
  projects; website keeps 4 certifications (README cert section shows Make Foundation only).
- README.md replaced verbatim with owner-supplied text (projects: Vance/Johar/Prex/FlowSync;
  automation incl. Intelligent B2B Lead Engine; npm table without download numbers).
- `data.js`: Johar featured project (public repo verified: React Native/Expo/TypeScript,
  offline-first Santali + Ol Chiki, APK via Expo EAS, teacher/student testing pending);
  now 10 projects / 5 featured (Reconcile, Vance, Johar, Prex, FlowSync). Vance statusNote
  now says source code is private. `automation.leadEngine` added (HubSpot/PostgreSQL,
  human approval, idempotency) and rendered in `script.js` as a wide yellow `.auto-wide`
  card; CSS uses `.auto-card.auto-wide` specificity to beat the refined layer.
- Verified this run: node --check ×4 pass; headless DOM has Johar, Lead Engine,
  "Show all 10 projects"; CDP mobile 390px: scrollWidth == innerWidth, no overflow;
  desktop/master screenshots checked (hero, Johar card, yellow Lead Engine card).
- Cache-bust `?v=13`. Committed and pushed to `main` after explicit user scope approval.

- LeadGuard (Automation) card now also has a visible "Make Foundation certificate" button next to "Open public scenario" (data.js `leadGuard.certHref/certCta`, rendered in `.auto-actions` flex row in script.js; CSS appended). Cache-bust style `?v=16`, data `?v=19`, script `?v=15` — makes the Make cert change visible in Automation UI, not only Background.
- Make Foundation certificate PDF (164 KB, `03_Job_Hunt/MakeCertificateDefault20261221-20-mfp3xg.pdf`) hosted as-is at `assets/documents/make-foundation-certificate.pdf`; cert entry now links there (was Credly badge URL) and detail updated to "Issued Dec 10, 2026". Cache-bust data.js `?v=18`. User will hyperlink CV manually using the live portfolio URL. Verified locally: node-check OK, cert PDF HTTP 200.

## Agent Stack 48 certificate (?v=17 data.js, 2026-12-23, pushed)
- Original cert PDF (LabLab-MCP, 8.7 MB) compressed to 299 KB at `assets/documents/agent-stack-48-certificate.pdf` (200dpi JPEG rebuild, same page size).
- `data.js`: Reconcile card gets "Certificate" link; certifications now 5 — Agent Stack 48 (LabLab/NativelyAI, Dec 11–13 2026, verified) first with `href`. Uses remote `View certificate` cert-link support (fa09825, Make Credly) — no script/style change. Cache-bust data.js `?v=17` (remote also brought ContextLock project + Make Credly cert; rebased onto origin/main bdc22b7).
- CV: hyperlink added over "Agent Stack 48 Hackathon, Dec 2026" in both current CV PDFs + `| Certificate` hyperlink in `Mangal_Soren_CV_AI_Automation_Orchestration.docx`, pointing to the live portfolio URL — works only after this portfolio pass is pushed/deployed. Backups `*.bak-pre-cert-link` kept.
- Verified: `node --check` ×4 OK; local server index 200, cert PDF 200 (298,944 bytes). Pushed 2026-12-23 after explicit user approval.

## Next step
- ?v=13 pass pushed to `main`; confirm GitHub Pages redeploys and live site shows Johar + Lead Engine.
- Agent Stack 48 cert pass pushed; confirm Pages redeploy, then CV certificate hyperlink is live.
- Optional later: add résumé/CV button when user provides CV; Lighthouse; prune legacy files.
- Still open: flagged date/MBA-status confirmations (see TASKS Pending).
