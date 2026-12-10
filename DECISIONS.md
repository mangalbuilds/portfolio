# DECISIONS.md

- **Zero-build vanilla stack** — fastest, most reliable GitHub Pages deploy; no toolchain drift.
- **`data.js` as content source of truth** — one place to edit packages/projects/links.
- **npm downloads shown as downloads, never users** — accuracy over hype.
- **Live metrics with 30-min cache + dated snapshot fallback** — graceful offline/rate-limit behavior;
  label changes by mode (`live` / `partial` / `snapshot`), not by data presence.
- **Static QR pre-generated** — removed runtime dependency on `api.qrserver.com`.
- **No Font Awesome / no Bebas Neue** — inline SVG icons + system/Google fonts only.
- **Demos sanitized** — removed fake technician name/rating, sample sponsors labelled,
  `DEMO` badges instead of invented match percentages.
- **Video is click-to-play** using `youtube-nocookie.com` — no autoplay, no third-party
  requests until user acts.
- **Local AI Lab unlinked** — no public repo/URL exists; explicitly marked experimental.
- **Compression via disclosure, not deletion** — 3 projects visible + "Show all"; experience,
  research, leadership/education are collapsed `<details>`; all content stays accessible.
- **4-column npm grid on desktop** — keeps all 4 packages visible in one row; 2-col ≤1024,
  1-col ≤760; package chips hidden ≤480 to save mobile height.
- **Hero compressed** — smaller title/lead, tighter card/log, mobile viewBox `500×520`,
  log list hidden ≤480 but the simulated note remains. All 3 modes and controls kept.
- **Copy de-hyped** — plain section labels ("Selected work", "Interactive demos",
  "Local AI lab", "Research & notes") and a factual hero lead.
- **Cache-busting `?v=3`** on CSS/JS so future updates are not masked by browser cache.
