# TASKS.md

## Completed
- [x] Reposition copy to AI & Automation Builder; hero "Curious by nature. / Learning by building."
- [x] Rebuild `index.html`, `style.css`, `script.js` (zero-build, Pages-compatible).
- [x] Add `assets/js/data.js` as single content source.
- [x] Add live npm metrics with cache + snapshot fallback (`metrics.js`).
- [x] Add interactive hero visual with 3 modes + reduced-motion support (`hero.js`).
- [x] Sanitize demos (no fake names/ratings/metrics; sample-data labels).
- [x] Add `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`.
- [x] Generate favicons, Apple touch icon, OG image, static QR.
- [x] Write `CONTENT.md`, rewrite `README.md`.
- [x] Responsive + functional + reduced-motion + fallback tests.
- [x] Remove temporary `_debug.html`.
- [x] Compression pass: 10,873→6,361 desktop, 17,170→9,845 mobile.
- [x] Show-more projects, collapsed experience/research, collapsed background block.
- [x] Copy de-hype pass (headings + hero), remove duplicate hero CTA.
- [x] Bump cache-bust to `?v=5` (FlowSync visibility).
- [x] Mark Agentplace FlowSync as a live agent and add its public URL.
- [x] Show all featured projects by default (FlowSync now visible without "Show all").
      Heights: 6,616 desktop / 8,015 tablet / 10,203 mobile; no overflow.
- [x] Bold studio redesign (local): new palette, typography, hero “Meet Mangal.”,
      manifesto blocks, marquee, redesigned cards/sections; bump `?v=6`.
- [x] Fix `script.js` service-card selector (`.visual-service-card` → `.service-card`).
- [x] Regenerate `assets/img/og-image.png` (clean 1200×630) + add `?v=6`/dimensions meta.
- [x] Final local checks: 390/768/1440 no overflow; interactions pass; no console errors.
      Heights: 8,384 desktop / 10,305 tablet / 13,139 mobile.
- [x] Commit on `portfolio-v2` (`281ba86`).
- [x] Fast-forward `main`, push `main` and `portfolio-v2`.
- [x] GitHub Pages deployed live at https://mangalbuilds.github.io/portfolio/.
- [x] Post-deploy smoke test: counts, metrics, heights, overflow, assets, 404, console.

- [x] Refined technical redesign (local, `?v=8`): preserve yellow “Mangal.” block; dark-neutral
      surfaces with selective yellow/off-white/blue cards; remove marquee entirely (HTML + CSS);
      static cap strip; tighter radii/typography/spacing.
- [x] Backup pre-refinement state to `.portfolio-backups/2026-12-14-pre-refinement/`.
- [x] Add Reconcile as lead featured project from verified repo/docs (actual pytest: 90 passed;
      benchmark A/B/C numbers checked against `bench/RESULTS.md`).
- [x] Featured order Reconcile → Vance AI → Prex → FlowSync; other 5 behind Show-all.
- [x] Add 9 real project preview WebPs; crop FlowSync/UGhar to meaningful UI; no sensitive data.
- [x] Compact certifications incl. verified Make Foundation; skip résumé button (no placeholder).
- [x] Regenerate OG image to refined hero; bump cache-bust to `?v=8`.
- [x] Final verification: node checks; 390/768/1440 no overflow; Show-all/accordions/keyboard Enter;
      QR Escape; npm live + blocked-API snapshot fallback; reduced-motion emulation; all images load.
      Heights: 8,344 desktop / 10,988 tablet / 13,573 mobile.
- [x] Tone down overhyped copy site-wide to plain factual language (hero/meta/principles/taglines/lab).
- [x] Experience & Background: 3 labelled groups (Independent / Professional / Education & Certs),
      same visual design; contrast raised for dates/chevrons; keyboard Enter verified. Cache `?v=9`.
      Heights now: 8,633 desktop / 11,319 tablet / 14,080 mobile.

- [x] Reconcile hackathon origin: optional `origin` field in `data.js` renders one
      subtle line (“Built for Agent Stack 48 (LabLab) · 48h · Dec 2026”) on the card
      only; documented in `CONTENT.md`. Cache `?v=10`. Verified: node checks, 1 origin
      line in DOM, desktop/narrow screenshots intact. Still uncommitted.

- [x] Creatorlytics + CreatiGenHQ added to Background → Independent work (period
      `2026`, bullets from existing case studies; projects stay non-featured behind
      Show-all). Cache `?v=11`. Verified: node checks, DOM rows ×1 each, screenshot.

- [x] Hero visual panel enlarged + premium polish (CSS-only, refined layer):
      wider right column (0.96fr/1.04fr), 20px padding, gradient/shadow surface,
      larger tabs/log type, stronger node glow. Cache `?v=12`. Verified node checks +
      desktop/500px screenshots, no overflow. Still uncommitted.

- [x] AI_chatbots.pdf (portfolio copy): title page now solo “Mangal Soren” per owner;
      group original backed up as `AI_chatbots-group-original.pdf`. Verified 20 pages.

- [x] README + website sync pass (`?v=13`): README replaced with owner-supplied text
      (Selected Projects / Automation / npm table without download counts; certs section
      lists Make Foundation only). Website: Johar added as featured project (10 projects,
      5 featured; all previous projects kept), Intelligent B2B Lead Engine added as a wide
      yellow automation card, Vance statusNote now states source code is private.
      Site certifications unchanged (4). Verified: node --check ×4; DOM renders Johar +
      Lead Engine + "Show all 10 projects"; CDP 390px scrollWidth == innerWidth (no overflow).

## Pending
- [ ] Flagged date confirmations still open (Jan/Sep 2026 “Present” starts; MBA
      “Degree requirements pending”) — user to confirm/correct in a future pass.
- [ ] Creatorlytics/CreatiGenHQ exact periods (currently year-only `2026`).

## Optional follow-ups
- [ ] Lighthouse run.
- [ ] Decide whether to delete legacy `assets_backup/`, `dbz/`, `screensaver.html`, `thankyou.html`.

## Deploy log
- [x] 2026-12-14: user approved push ("git push kar de") — refined redesign ?v=12 +
      origin line + Background credits + hero polish + solo AI_chatbots.pdf committed
      and pushed to `main`; GitHub Pages live. Local repo `user.email` set to
      `mangal@usevance.com`. Backup PDF excluded via `.git/info/exclude`.
