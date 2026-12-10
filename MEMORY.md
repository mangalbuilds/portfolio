# MEMORY.md — current state

## As of 2026-12-10
- Branch: `portfolio-v2` (created from `main`). `main` untouched.
- Status: Portfolio V2 built, compressed and locally verified. **Not committed, not pushed, not deployed.**
- Awaiting user review/approval before any push or deploy.

## Compression pass (2026-12-10)
Page heights (actual, CDP):
- Desktop 1440: **10,873 → 6,361 px** (−41%). Targets 5,500–6,500 hit.
- Mobile 390: **17,170 → 9,845 px** (−43%). Targets 8,000–10,000 hit.
- Tablet 768: 7,762 px, no overflow.

How: tighter spacing; 4-col npm cards; 3 projects visible + "Show all"; experience and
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

## Next step
- Get user review. If approved: commit on `portfolio-v2`, open PR/merge, then push to Pages.
- After deploy: verify live URL, OG image, and npm metrics on the real origin.
