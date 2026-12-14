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
- **Bold studio redesign (local, 2026-12-14)** — keep the zero-build stack, `data.js`
  content source, and interactive hero; change only presentation. Palette: black/
  off-white + red `#E51919`, yellow `#FFC600`, blue `#1D68FF`. Cache-bust `?v=6`.
- **No push without approval** — user explicitly asked to build locally first.
- **OG image rendered via Pillow overlay** — headless Chrome renders a hairline
  through large Archivo Black counters; screenshot the layout with h1 transparent,
  then composite Pillow-drawn Archivo text. Keeps the design and avoids the artifact.
- **Refined technical direction supersedes the bold multi-color pass** — predominantly
  dark neutral surfaces (`#07080B` family) with selective yellow/off-white/restrained-blue
  cards. Keep the signature yellow block behind “Mangal.” (refined padding/type), remove
  the animated marquee entirely (HTML + CSS), and use a static core-stack strip instead.
- **Reconcile is the lead featured project** — claims checked against the actual repo/docs.
  Portfolio wording uses the verified actual test run (**90 passed**, 2026-12-14) rather than
  the repo README’s stale “86”; benchmark numbers come from `bench/RESULTS.md`.
- **Screenshots must show meaningful UI/workflow evidence** — real captures only, cropped
  where needed (FlowSync chat, UGhar services) so the product reads at card size. No
  credentials/private records. Cache-bust `?v=8`.
- **No résumé placeholder** — button omitted until the user provides an updated CV.
  Certifications stay compact and factual (incl. verified Make Foundation).
- **Natural copy over slogans** — hero/meta/principles/project taglines rewritten in plain
  first-person/factual language; keep technical terms that are accurate (MCP, idempotency),
  drop hype words (autonomous, smarter, engine, hyperlocal, instant/blind-retry phrasing).
- **Hero visual enlarged within the refined system** — the right panel is a signature
  element, so it may take the larger grid share (`0.96fr 1.04fr`) with premium
  surface/shadow/glow treatment in the refined CSS layer only. No markup/JS change;
  SVG scales with the column, and mobile `500×520` + reduced-motion rules are kept.
  Cache-bust `?v=12`.
- **Hackathon origin as optional data field, not a section/badge** — projects built
  for a hackathon may carry `origin: { text, href }` in `data.js`, rendered as one
  muted line under the role. Keeps the claim factual and subtle (“Built for …”),
  scales to future hackathons with a 2-line data addition, and never shows a result
  (`winner`/`placing`) without a verified link. Cache-bust `?v=10`.
- **Experience grouped, not redesigned** — same timeline typography/spacing/details; entries carry
  `group` in `data.js`. Independent projects are not presented as employment; education+c.is now
  visible under “03 — Education & certifications”. Uncertain start/Present dates and MBA completion
  status are flagged to the user rather than silently changed. Cache-bust `?v=9`.
