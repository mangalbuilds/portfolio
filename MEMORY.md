# MEMORY.md — current state

## As of 2026-12-10
- Branch: `main` (fast-forwarded from `portfolio-v2`; `portfolio-v2` also pushed).
- Status: **Deployed and live** at https://mangalbuilds.github.io/portfolio/
- Agentplace FlowSync is now a **Live agent**: https://qzwlui9nixqp.run.agentplace.io
  (featured card, visible by default; badge `Live agent`, statusNote updated).
- Cache-bust is `?v=5`.
- GitHub Pages published the push in ~30s (branch-based, `main` root, `.nojekyll`).

## Compression pass (2026-12-10)
Page heights (actual, CDP):
- Desktop 1440: **10,873 → 6,613 px** (−39%). ~113px over 6,500 target after
  making the 4th featured card (FlowSync) visible.
- Mobile 390: **17,170 → 10,203 px** (−41%). ~203px over 10,000 target; no overflow.
- Tablet 768: 8,015 px, no overflow.

How: tighter spacing; 4-col npm cards; all featured projects visible + "Show all"; experience and
research as collapsed `<details>`; leadership/education/certs inside `details.bg-more`;
2-line package summaries; mobile hides package chips and hero log list (simulated note stays);
hero now reads "Curious by nature. / Learning by building." with a factual lead;
removed duplicate hero "Get in touch" CTA.

## Verified locally
- `node --check` passes on all 4 JS files.
- Local server (parent dir → `/portfolio/`): key files return HTTP 200.
- Render counts: 4 packages, 8 projects (5 hidden by default), 3 automation cards,
  5 viz nodes, 7 experience rows (collapsed), 3 research cards (collapsed).
- Show-all, project details, experience details, research abstracts, bg-more all toggle.
- Live npm metrics resolve and label "Live npm data · weekly downloads".
- Forced-offline test labels "Snapshot · December 10, 2026" with total 1,233.
- No horizontal overflow at 390 / 768 / 1440.
- No console errors / uncaught exceptions on load.
- Reduced-motion: hero paused (`aria-pressed="false"`), bubbles hidden; log note stays visible.
- Demos: tabs switch, dispatch shows technician + random OTP + hides ping, video uses
  youtube-nocookie iframe, QR modal opens/closes.
- Hidden-state audit: no `[hidden]` element renders visibly.

## Background processes used during dev (may still be running)
- `python3 -m http.server 8765` serving `/Users/mangal777/Mangal` (site at `/portfolio/`).
- Headless Chrome `--remote-debugging-port=9222 --user-data-dir=/tmp/chrome-prof`.

## Post-deploy verification (live origin)
- Hero: "Curious by nature. / Learning by building."; title correct.
- Counts: 4 packages, 8 projects (4 visible, 4 hidden), 7 experience rows, 3 research cards.
- FlowSync visible by default with `Live agent` badge and its public URL.
- Live npm label + 1,233 weekly downloads.
- Desktop 6,616px, mobile 10,203px; no horizontal overflow at 1440/390.
- All CSS/JS/images, `robots.txt`, `sitemap.xml` return 200; custom 404 works.
- No console errors on the live site.

## Next step
- Optional: future content edits go in `assets/js/data.js` (and bump `?v=5` when CSS/JS change).
- Optional: commit author is `ravi@Mangals-MacBook-Air-2.local` (local identity), so GitHub
  may not link it to the profile. Set `git config user.email` for future commits if desired.
