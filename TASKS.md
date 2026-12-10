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
      Heights: 6,613 desktop / 8,015 tablet / 10,203 mobile; no overflow.

- [x] Commit on `portfolio-v2` (`281ba86`).
- [x] Fast-forward `main`, push `main` and `portfolio-v2`.
- [x] GitHub Pages deployed live at https://mangalbuilds.github.io/portfolio/.
- [x] Post-deploy smoke test: counts, metrics, heights, overflow, assets, 404, console.

## Optional follow-ups
- [ ] Lighthouse run.
- [ ] Decide whether to delete legacy `assets_backup/`, `dbz/`, `screensaver.html`, `thankyou.html`.
- [ ] Set a GitHub-linked `user.email` for future commits (current commit uses a local address).
