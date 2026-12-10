# ERRORS.md

## Metrics fallback mislabeled as "Live"
- Symptom: with npm requests blocked, label still said "Live npm data" (total happened to match).
- Cause: `apply()` inferred "live" from presence of numeric downloads, but the snapshot path
  fed the same shape, so snapshots looked live.
- Fix: pass an explicit mode (`live` / `partial` / `snapshot`) into `apply()`; label and
  `data-source` derive from mode. Re-verified: blocked → "Snapshot · December 10, 2026".

## Technician card visible before dispatch
- Symptom: "Demo Technician" + OTP showed on initial load (caught via screenshot).
- Cause: `#techAssignmentCard` was missing the `hidden` attribute; also authored `display`
  can override the UA `[hidden]` rule.
- Fix: added `hidden` to the element (CSS already has `.tech-card[hidden]{display:none}`).
  Added an audit that no `[hidden]` element renders visibly.

## Headless Chrome clamps window to ~500px
- Symptom: 390px viewport screenshots were actually ~500px wide.
- Cause: Chrome minimum window width.
- Fix: use CDP `Emulation.setDeviceMetricsOverride` (`mobile:true`) for 390px tests.

## Stale JS during local testing
- Symptom: edits to `metrics.js` appeared ignored in headless tests.
- Cause: Chrome served cached JS for the same URL.
- Fix: `Network.setCacheDisabled` during CDP tests; added `?v=3` to script URLs for real users.

## Research card expansion stretched the row
- Symptom: opening one research abstract made the other two cards stretch to the same height.
- Cause: default grid `align-items: stretch`.
- Fix: `.research-grid { align-items: start; }` — only the opened card grows.

## Notes
- External font/image/YouTube requests may log benign network failures offline; the page
  degrades gracefully. No app-level exceptions were observed.
