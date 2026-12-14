# Content maintenance guide

This portfolio is a zero-build static site. It deploys directly from the
repository root to GitHub Pages. There is no framework, bundler or install step.

## Where content lives

| What you want to change | File |
| --- | --- |
| npm packages, versions, fallback download counts | `assets/js/data.js` → `packages` |
| Featured projects & case studies | `assets/js/data.js` → `projects` |
| Automation studio cards (Make / cookbook / video) | `assets/js/data.js` → `automation` |
| Local AI Lab copy | `assets/js/data.js` → `lab` |
| Experience, leadership, education, skills, research | `assets/js/data.js` |
| Hero system modes (nodes, edges, simulated log lines) | `assets/js/data.js` → `hero.modes` |
| Contact links, email, social URLs | `assets/js/data.js` → `links` (and footer in `index.html`) |
| Styles / design tokens | `style.css` (`:root` variables at the top) |
| Page structure, sections, nav, footer | `index.html` |

Rule of thumb: **content data goes in `data.js`; layout goes in `index.html`.**

## Updating an npm package

1. Open `assets/js/data.js` and find the package in the `packages` array.
2. Update `version`, `snapshot` (weekly downloads used as a fallback) and `status`.
3. The live numbers are fetched automatically from npm's public APIs:
   - Downloads: `https://api.npmjs.org/downloads/point/last-week/<package>`
   - Version: `https://registry.npmjs.org/<package>/latest`
4. If the API is unavailable, the dated `snapshot` values are shown instead.
   Update the snapshot date in `combinedSnapshot.asOf` when you refresh it.
5. Downloads are **package downloads, not users** — never relabel them.

## Adding a project

Add an object to the `projects` array with this shape:

```js
{
  name: "Project name",
  role: "One-line role",
  status: "Live product",          // shown as a badge
  statusType: "live",             // "live" | "prototype" | "study"
  featured: true,
  origin: { // optional — only for hackathon builds; omit otherwise
    text: "Built for Agent Stack 48 (LabLab) · 48h · Dec 2026",
    href: "https://lablab.build/ai-hackathons/agent-stack-48-ai-agents-hackathon"
  },
  tagline: "Short summary.",
  stack: ["n8n", "Supabase"],
  links: [{ label: "site.com", href: "https://...", type: "external" }],
  caseStudy: {
    problem: "...",
    solution: "...",
    architecture: ["..."],
    decisions: ["..."],
    testing: ["..."],
    learned: "...",
    statusNote: "..."
  }
}
```

Only state what is verified. Do not invent metrics, users, revenue or SLAs.

### Hackathon origin line (optional)
If a project was built for a hackathon, add the optional `origin` object shown above.
It renders as one muted line under the project role, linking to the event page.
Keep it factual and subtle: event name, organizer, duration and date only
(e.g. “Built for Agent Stack 48 (LabLab) · 48h · Dec 2026”). Do not add
“winner”, placing, or submission claims unless they are verified with a link.
Projects without `origin` render nothing extra — no layout change needed.

### Expansion defaults
- All `featured` projects (currently 4) render immediately; the rest are hidden
  until "Show all projects" is clicked. Adjust `featured` in `data.js` to change
  the default set.
- Experience rows, research abstracts and the leadership/education block are
  native `<details>` elements and start collapsed to keep the page short.
  They remain accessible by click or keyboard.

## Adding a hero mode

Add an entry under `hero.modes` with `label`, `nodes` (x/y in a 0–1000 × 0–360
viewBox), `edges` (index pairs) and `logs` (simulated log lines). The mobile
layout is generated automatically (`500×520` viewBox); the log list is hidden
below 480px but the "simulated" label remains.

## Adding an image asset

Place files in `assets/img/`. Use relative paths (`assets/img/...`) so the site
keeps working under the `/portfolio/` GitHub Pages subpath.

## Local preview

The site must be served over HTTP (not opened as a file) so the scripts can run
and npm metrics can load:

```bash
# from the repository root
python3 -m http.server 8000
# then open http://localhost:8000/  (subpath test: serve the parent dir at /portfolio/)
```

To mirror GitHub Pages exactly, serve the **parent** folder and open
`http://localhost:8000/portfolio/`.

## Deploying

Commit to `main` and GitHub Pages (deploy from branch → root) will publish it.
No build step is required.
