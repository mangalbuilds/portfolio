# AGENTS.md — Portfolio (project instructions)

## What this is
Static, zero-build personal portfolio for Mangal Soren, deployed via GitHub Pages at
`https://mangalbuilds.github.io/portfolio/` (project subpath, not a user site).

## Hard rules
- No build step, no bundler, no framework. Plain HTML/CSS/JS only.
- All asset paths must work under the `/portfolio/` subpath. Use relative paths in
  `index.html`; use absolute `/portfolio/...` only in `404.html`.
- Content lives in `assets/js/data.js` (`window.PORTFOLIO_DATA`). Edit content there,
  not inline in `index.html`, unless changing structure.
- Never present npm weekly downloads as users. Downloads ≠ users.
- Keep simulated demos labelled as simulations; do not add fabricated metrics,
  names, ratings, or customer data.
- Do not commit or deploy unless the user explicitly asks.

## Load order (index.html)
`data.js` → `script.js` → `metrics.js` → `hero.js` (all `defer`). `script.js` depends
on `PORTFOLIO_DATA`; `hero.js` and `metrics.js` are independent.

## Test / verify
- Syntax: `node --check script.js && node --check assets/js/data.js && node --check assets/js/metrics.js && node --check assets/js/hero.js`
- Local preview (repo parent must be served so subpath matches):
  `python3 -m http.server 8765` from the parent dir, open `http://localhost:8765/portfolio/`.
- Cache-bust query is `?v=12` on `style.css`, all scripts and OG URLs; bump it when changing those files.
- Hackathon builds: optional `origin: { text, href }` per project in `data.js` (see `CONTENT.md`); omit for non-hackathon projects; never claim results without a verified link.

## Layout defaults (keep the page compact)
- Projects: all `featured` cards visible (currently 4); the rest open via
  `#showAllProjects` (`script.js` uses the featured count).
- Experience: all roles are collapsed `<details>` rows by default.
- Research: cards are collapsed `<details>`; abstract opens on click.
- Leadership/education/certifications sit inside the `details.bg-more` block.
- Hero visual on mobile uses a `500×520` viewBox and hides the log list below 480px
  (the "simulated" note stays visible).

## Motion / a11y
- Respect `prefers-reduced-motion`: hero starts paused, decorative bubbles hidden,
  CSS transitions disabled. Manual Play must still work.
