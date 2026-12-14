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

## OG headline hairline through “Meet”
- Symptom: headless Chrome screenshots of the 1200×630 OG image had a hairline through
  the Archivo Black “e” counters; Pillow rendering of the same TTF was clean.
- Cause: Skia font rasterization/hinting artifact at large sizes, not a CSS or font-file bug.
- Fix: screenshot the OG layout with the h1 text transparent, render “Meet Mangal.” with
  Pillow/FreeType (2×), composite it over the yellow block, then downscale to 1200×630.
  Verified: no hairline in the final `assets/img/og-image.png`.

## Lead preview stretched when case study opened
- Symptom: opening Reconcile’s case study made the left preview column grow with the tall
  body column; `object-fit: cover` then showed a huge cropped slice (“…etrying.”).
- Cause: `.project-card[data-lead="true"] .project-preview { height: 100%; }` inside a grid
  row whose height is driven by the expanded drawer.
- Fix: `aspect-ratio: 16 / 10; height: auto; align-self: start;` (min-height 410px desktop).
  Preview now keeps its framing at the top; verified by screenshot.

## Preview images with large empty areas
- Symptom: FlowSync preview was mostly empty white; UGhar phone rendered tiny with wide
  black margins, so services were unreadable at card size.
- Fix: crop to meaningful UI from the same real captures — FlowSync top-left chat
  (880×495), UGhar central phone band (600×900, `previewPosition: center 32%`).
  Re-verified: all images complete, none broken.

## CDP keyboard test needs rawKeyDown + char
- Symptom: a plain CDP `keyDown` Enter did not toggle the accordion, suggesting a keyboard bug.
- Cause: headless input needs `rawKeyDown` + `char` events for Enter activation.
- Fix: test-only change. Native `<button>` activation verified: Enter opens the drawer,
  aria/label update correctly.

## CDP viewport resets between scripts
- Symptom: screenshots occasionally used the wrong viewport size.
- Cause: Chrome resets device metrics on navigation/new targets.
- Fix: re-apply `Emulation.setDeviceMetricsOverride` **after** `Page.navigate`, and force
  `scrollBehavior='auto'` before scroll-based captures.

## Experience screenshots cut off by scroll offset
- Symptom: desktop Experience screenshot starts mid-item with a yellow focus outline.
- Cause: screenshot scroll offset (-84px) plus keyboard-focus left on the first summary from
  the Enter test — not a layout bug.
- Fix: none needed in code; mobile capture (clean scroll) shows group titles correctly.
  Focus outline on the summary is the intended keyboard indicator.

## Notes
- External font/image/YouTube requests may log benign network failures offline; the page
  degrades gracefully. No app-level exceptions were observed.
