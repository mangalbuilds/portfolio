/* ============================================================
   PORTFOLIO DATA — single source of truth for content.
   Edit this file to update packages, projects, hero modes and links.
   Presentation lives in index.html / script.js / style.css.
   See CONTENT.md for a quick guide.
   ============================================================ */

window.PORTFOLIO_DATA = (function () {
  "use strict";

  var links = {
    github: "https://github.com/mangalbuilds",
    npmProfile: "https://www.npmjs.com/~mangalbuilds",
    linkedin: "https://www.linkedin.com/in/mangal-soren-1312ba31a/",
    x: "https://x.com/Mangal977",
    email: "mangal@usevance.com",
    phone: "+91 9771783048",
    whatsapp: "https://wa.me/919771783048",
    portfolio: "https://mangalbuilds.github.io/portfolio/"
  };

  /* ---- Open-source npm packages ------------------------------- */
  var packages = [
    {
      name: "n8n-nodes-whatsapp-callmebot",
      label: "WhatsApp CallMeBot",
      version: "1.0.7",
      snapshot: 195,
      accent: "cyan",
      summary:
        "WhatsApp notifications, lead alerts, phone-number sanitisation and full Unicode support.",
      status: "Live-tested integration",
      statusType: "live",
      tags: ["WhatsApp", "Notifications", "Unicode"],
      npm: "https://www.npmjs.com/package/n8n-nodes-whatsapp-callmebot",
      repo: "https://github.com/mangalbuilds/n8n-nodes-whatsapp-callmebot"
    },
    {
      name: "n8n-nodes-ashby",
      label: "Ashby ATS",
      version: "0.1.0",
      snapshot: 304,
      accent: "blue",
      summary: "Jobs, candidates, applications and public job postings from the Ashby ATS API.",
      status: "Mocked API unit tests; live API testing pending",
      statusType: "pending",
      tags: ["ATS", "Recruiting", "REST"],
      npm: "https://www.npmjs.com/package/n8n-nodes-ashby",
      repo: "https://github.com/mangalbuilds/n8n-nodes-ashby"
    },
    {
      name: "n8n-nodes-shiprocket",
      label: "Shiprocket",
      version: "0.1.0",
      snapshot: 368,
      accent: "blue",
      summary: "Orders, courier serviceability checks and AWB tracking for Shiprocket.",
      status: "Mocked API unit tests; live API testing pending",
      statusType: "pending",
      tags: ["Logistics", "Orders", "Tracking"],
      npm: "https://www.npmjs.com/package/n8n-nodes-shiprocket",
      repo: "https://github.com/mangalbuilds/n8n-nodes-shiprocket"
    },
    {
      name: "n8n-nodes-razorpayx",
      label: "RazorpayX",
      version: "0.1.0",
      snapshot: 366,
      accent: "cyan",
      summary: "Contacts, fund accounts and payouts with mandatory idempotency keys.",
      status: "Mocked API unit tests; live API testing pending",
      statusType: "pending",
      tags: ["Payments", "Payouts", "Idempotency"],
      npm: "https://www.npmjs.com/package/n8n-nodes-razorpayx",
      repo: "https://github.com/mangalbuilds/n8n-nodes-razorpayx"
    }
  ];

  var combinedSnapshot = {
    downloads: packages.reduce(function (sum, p) { return sum + p.snapshot; }, 0),
    asOf: "December 10, 2026"
  };

  /* ---- Hero interactive system modes -------------------------- */
  var hero = {
    modes: {
      automation: {
        label: "Automation",
        nodes: [
          { id: "a0", label: "Webhook", desc: "Inbound event received", x: 110, y: 185, kind: "entry" },
          { id: "a1", label: "Validation", desc: "Payload + schema check", x: 315, y: 105, kind: "process" },
          { id: "a2", label: "API", desc: "External service call", x: 515, y: 225, kind: "process" },
          { id: "a3", label: "Data Store", desc: "Idempotent persistence", x: 705, y: 110, kind: "store" },
          { id: "a4", label: "Response", desc: "Structured reply", x: 895, y: 195, kind: "output" }
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
        logs: [
          "webhook.received  →  event accepted",
          "schema.validate   →  payload ok",
          "api.request       →  200 OK",
          "store.write       →  dedupe key stored",
          "response.emit     →  structured JSON"
        ]
      },
      agent: {
        label: "AI Agent",
        nodes: [
          { id: "g0", label: "Input", desc: "Task or prompt", x: 110, y: 200, kind: "entry" },
          { id: "g1", label: "LLM", desc: "Plan + reasoning", x: 315, y: 105, kind: "process" },
          { id: "g2", label: "Tool Execution", desc: "Approval-gated tools", x: 510, y: 235, kind: "process" },
          { id: "g3", label: "Memory", desc: "Context retained", x: 700, y: 110, kind: "store" },
          { id: "g4", label: "Output", desc: "Result + trace", x: 895, y: 195, kind: "output" }
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
        logs: [
          "agent.input       →  task queued",
          "llm.plan          →  steps drafted",
          "tool.call         →  awaiting approval",
          "memory.update     →  context saved",
          "agent.output      →  result returned"
        ]
      },
      rag: {
        label: "Local RAG",
        nodes: [
          { id: "r0", label: "Query", desc: "User question", x: 110, y: 190, kind: "entry" },
          { id: "r1", label: "Embeddings", desc: "Local vector encoding", x: 305, y: 240, kind: "process" },
          { id: "r2", label: "Retrieval", desc: "Similarity search", x: 500, y: 105, kind: "process" },
          { id: "r3", label: "Local LLM", desc: "Grounded generation", x: 695, y: 225, kind: "process" },
          { id: "r4", label: "Response", desc: "Cited answer", x: 895, y: 120, kind: "output" }
        ],
        edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
        logs: [
          "query.received    →  tokenised",
          "embed.local       →  384-dim vector",
          "retrieve.search   →  5 chunks matched",
          "llm.generate      →  grounded answer",
          "response.emit     →  with citations"
        ]
      }
    }
  };

  /* ---- Featured projects -------------------------------------- */
  var projects = [
    {
      name: "Vance AI",
      role: "Product & GTM intent outbound engine",
      status: "Live product · outbound kill-switch safe",
      statusType: "live",
      featured: true,
      lead: true,
      slug: "vance",
      preview: "assets/img/projects/vance-architecture.webp",
      previewAlt: "Vance AI workflow diagram showing live buying signals routed into Review Desk.",
      previewLabel: "System architecture",
      previewPosition: "center",
      tagline:
        "Event-first B2B intent discovery, domain MX verification and human-gated Outbox Review Desk — built on FastAPI, SQLite, Supabase auth and n8n.",
      stack: ["Python", "FastAPI", "SQLite", "Supabase", "n8n", "Playwright"],
      links: [
        { label: "usevance.com", href: "https://usevance.com/", type: "external" },
        { label: "Workflows repo", href: "https://github.com/mangalbuilds/gtm-n8n-agentic-engine", type: "github" }
      ],
      caseStudy: {
        problem:
          "Generic cold outbound burns primary domains and relies on static contact lists instead of verifiable buying events.",
        solution:
          "Built an event-first discovery pipeline (ATS job boards, dated company signals and Cloudflare DoH MX verification) paired with a human-gated Outbox Review Desk and a fail-closed OUTBOUND_ENABLED=false kill switch.",
        architecture: [
          "FastAPI + SQLite modular monolith with strict workspace isolation and lifetime free-quota enforcement.",
          "Supabase authentication supporting both ES256 (JWKS) and HS256 JWT verification.",
          "Event-first Serper + Gemini discovery with strict domain-identity matching and honest empty-result handling.",
          "n8n webhook workflows for inbound lead routing and Telegram/WhatsApp alerts."
        ],
        decisions: [
          "Kept outbound sending behind an explicit human Review Desk approval gate and OUTBOUND_ENABLED kill switch.",
          "Separated staging and production Supabase projects, SQLite volumes and sandbox payment keys.",
          "Rejected missing-MX and mismatched domains rather than weakening evidence checks to inflate lead counts."
        ],
        testing: [
          "60-test pre-deployment regression gate (security, execution safety, ES256 JWKS auth, quota persistence and Playwright UI).",
          "Verified in staging and production smoke checks with OUTBOUND_ENABLED=false.",
          "Known limit: live discovery yield depends on external search/LLM provider availability and returns empty results when evidence is insufficient."
        ],
        learned:
          "Commercial intelligence requires strict observability, provenance and fail-closed safety gates — not just prompt engineering.",
        statusNote: "Live product at usevance.com (outbound dispatch gated by OUTBOUND_ENABLED=false; source code is private; n8n workflows on GitHub)."
      }
    },
    {
      name: "Reconcile",
      slug: "reconcile",
      role: "MCP action safety prototype (48h hackathon)",
      origin: {
        text: "Built for Agent Stack 48 (LabLab) · 48h · Dec 2026",
        href: "https://lablab.build/ai-hackathons/agent-stack-48-ai-agents-hackathon"
      },
      status: "48h hackathon prototype · simulated providers",
      statusType: "prototype",
      featured: true,
      lead: false,
      preview: "assets/img/projects/reconcile-dashboard.webp",
      previewAlt: "Reconcile demo dashboard showing a recorded, dispatched, verified and decided action.",
      previewLabel: "Hackathon prototype",
      previewPosition: "center 45%",
      tagline:
        "48-hour hackathon prototype for AI agents that records intent before tool calls, checks simulated provider evidence, and escalates unknown outcomes instead of blindly retrying.",
      stack: ["MCP", "Python", "FastAPI", "SQLite", "Pytest", "MCP SDK 2.3.0"],
      links: [
        { label: "reconcile.vancegrowth.pro", href: "https://reconcile.vancegrowth.pro", type: "external" },
        { label: "Repository", href: "https://github.com/mangalbuilds/reconcile", type: "github" },
        { label: "Certificate", href: "assets/documents/agent-stack-48-certificate.pdf", type: "external" }
      ],
      caseStudy: {
        problem:
          "MCP tool calls can fail after an action is dispatched but before the agent receives a response. A blind retry can duplicate a payment, notification or ticket.",
        solution:
          "Reconcile persists intent before dispatch, checks simulated provider evidence when available, and resolves each action as CONFIRMED, FAILED or UNKNOWN. Unknown outcomes are escalated to a human review queue instead of being retried.",
        architecture: [
          "Intent is persisted with a deterministic action record before any provider call.",
          "Provider adapters return uniform evidence for the simulated payment and notification services.",
          "A SQLite action ledger tracks attempts, evidence and terminal outcomes.",
          "A FastAPI demo dashboard and a local stdio MCP server share the same safety core."
        ],
        decisions: [
          "Treated UNKNOWN as a first-class outcome instead of collapsing uncertainty into success or failure.",
          "Kept the safety core separate from simulated providers so adapters can change without rewriting resolution logic.",
          "Added a human review queue for actions that cannot be verified from available evidence."
        ],
        testing: [
          "90 tests pass locally with pytest.",
          "Benchmark: 20 simulated trials per approach per scenario across 5 scenarios (300 trials total).",
          "Duplicate trials: baseline A 80/100; B and C 0/100. Unresolved: B 40/100; C 20/100, with all 20 notification unknowns escalated for human review."
        ],
        learned:
          "Reliable agents need an uncertainty policy, not a better retry loop.",
        statusNote:
          "48-hour hackathon prototype with live demo and local MCP server. Payment and notification providers are simulated; not a commercial product. MIT licensed."
      }
    },
    {
      name: "ContextLock",
      slug: "contextlock",
      role: "Approval integrity for Jira reviews (Codegeist 2026)",
      origin: {
        text: "Built for Codegeist 2026 · Atlassian Forge · Dec 2026",
        href: "https://devpost.com/software/contextlock-nh417e"
      },
      status: "Codegeist 2026 submission · deployed to production",
      statusType: "prototype",
      featured: true,
      lead: false,
      preview: "assets/img/projects/contextlock-blocked.webp",
      previewAlt: "ContextLock blocked-transition screenshot: Jira rejects moving a stale ticket and names the changed Confluence page.",
      previewLabel: "Hackathon submission",
      previewPosition: "center",
      tagline:
        "Approvals that check themselves: when evidence changes, ContextLock flags it stale and blocks the transition until a human re-approves.",
      stack: ["Atlassian Forge", "JavaScript", "Node.js", "UI Kit", "Forge Resolvers", "Forge KVS", "SHA-256"],
      links: [
        { label: "Demo video", href: "https://www.youtube.com/watch?v=7Cd_-ihFrLo", type: "external" },
        { label: "Devpost project", href: "https://devpost.com/software/contextlock-nh417e", type: "external" },
        { label: "Repository", href: "https://github.com/mangalbuilds/contextlock", type: "github" }
      ],
      caseStudy: {
        problem:
          "Jira approvals are point-in-time decisions backed by living Confluence evidence. When the page changes after approval, the issue still reads approved and work proceeds on evidence nobody re-checked.",
        solution:
          "ContextLock snapshots linked Confluence evidence (page version, title, SHA-256 fingerprint) on approval, re-checks it on panel load, refresh, and gated transitions, and flips the approval to STALE when the fingerprint no longer matches — until a human re-approves. A workflow validator blocks the transition while evidence is stale.",
        architecture: [
          "Jira panel via jira:issueContext (UI Kit) calling Forge resolvers through the bridge.",
          "Resolvers read Confluence page bodies (REST v2, storage format) via @forge/api under the read:page:confluence scope.",
          "Deterministic core: SHA-256 fingerprint comparison deciding VALID / STALE / MISSING / ERROR — no LLM, no polling.",
          "Forge KVS stores per-issue evidence index and approved snapshots; jira:workflowValidator gates transitions synchronously.",
          "Read-only scopes only (storage:app, read:jira-work, read:page:confluence); the app never edits issues or pages."
        ],
        decisions: [
          "Check-on-access instead of polling or triggers: evaluation on panel load, refresh, and gated transitions — stated honestly in the UI and docs.",
          "Hash-based decisions: any body change goes stale (even cosmetic edits); a version bump with identical body stays valid.",
          "Enforcement only where Jira supports it: workflow validators exist in company-managed projects; the panel is advisory elsewhere."
        ],
        testing: [
          "Verified live end to end on a demo site: approve → VALID, edit page → STALE, re-approve → VALID.",
          "Workflow validator verified on a company-managed board: stale drag blocked with a page-naming message, allowed after re-approval.",
          "18/18 unit tests pass; forge lint clean; production install link generated for judges (fresh-site install not yet tested)."
        ],
        learned:
          "Integrity checks are a deterministic comparison problem, not an LLM problem — fingerprint, compare, and block with a clear reason.",
        statusNote:
          "Submitted to Codegeist 2026 (Apps for Business Teams). Deployed to production (v2.0.0); source code public on GitHub. Approval-integrity aid, not a security guarantee."
      }
    },
    {
      name: "Prex",
      role: "Startup job discovery",
      status: "Live web app",
      statusType: "live",
      featured: true,
      slug: "prex",
      preview: "assets/img/projects/prex-dashboard.webp",
      previewAlt: "Prex product interface showing job filters, role cards and an early-career job stream.",
      previewLabel: "Product UI",
      previewPosition: "center 42%",
      tagline:
        "A job search site and pipeline that collects early-career startup roles from company career pages and ATS boards.",
      stack: ["n8n", "Playwright", "Serper API", "Supabase", "Telegram", "Razorpay"],
      links: [
        { label: "getprex.com", href: "https://getprex.com/", type: "external" },
        { label: "Repository", href: "https://github.com/mangalbuilds/getprex", type: "github" }
      ],
      caseStudy: {
        problem:
          "Checking dozens of startup career pages and ATS boards every day to find junior-friendly roles was tedious.",
        solution:
          "A scheduled pipeline searches company career pages and ATS platforms, filters listings toward entry-level roles, logs qualified matches and posts updates to Telegram, behind a browsable web interface.",
        architecture: [
          "Scheduled searches across Ashby, Greenhouse and Lever listings.",
          "Rule and prompt-based filtering to exclude senior and lead titles.",
          "Qualified roles logged to Supabase and pushed to a private Telegram feed.",
          "Web frontend with an optional Razorpay checkout for pro access."
        ],
        decisions: [
          "Filtered aggressively for early-career roles instead of showing everything.",
          "Kept storage structured so listings could be reviewed and re-filtered later.",
          "Wrote Playwright tests before each release across local and production."
        ],
        testing: [
          "Playwright suites verifying search filters, candidate flows and checkout modals.",
          "Manual review of scraped output for false positives.",
          "Checked error states during scheduler and API failures."
        ],
        learned:
          "Data quality, not volume, decides whether an automation is actually useful.",
        statusNote: "Web interface live at getprex.com; workflows stored on GitHub."
      }
    },
    {
      name: "Johar",
      role: "Santali language learning app",
      status: "Personal project",
      statusType: "prototype",
      featured: true,
      slug: "johar",
      tagline:
        "An offline-first mobile app built to help people learn the Santali language.",
      stack: ["React Native", "Expo", "TypeScript", "Expo EAS"],
      links: [
        { label: "Repository", href: "https://github.com/mangalbuilds/johar", type: "github" }
      ],
      caseStudy: {
        problem:
          "Santali learners need a structured, accessible way to learn the language and the Ol Chiki script on mobile.",
        solution:
          "An offline-first app with interactive lessons, letter tracing, audio and quizzes, plus personalised practice based on learning progress.",
        architecture: [
          "Interactive lessons covering spoken Santali and the Ol Chiki script.",
          "Letter tracing, audio and quiz-based practice loops.",
          "Offline-first storage so lessons work without a network connection.",
          "Android APK built using Expo EAS."
        ],
        decisions: [
          "Built offline-first so learning does not depend on connectivity.",
          "Personalised practice based on individual learning progress instead of a fixed sequence only."
        ],
        testing: [
          "Testing with teachers and students is pending."
        ],
        learned:
          "Language learning works best when practice adapts to the learner and is available offline.",
        statusNote: "Personal project. Public repository; Android APK built using Expo EAS. Testing with teachers and students is pending."
      }
    },
    {
      name: "TrackKaro AI",
      role: "Inbound lead routing",
      status: "Live web project",
      statusType: "live",
      featured: false,
      slug: "trackkaro",
      preview: "assets/img/projects/trackkaro-live.webp",
      previewAlt: "TrackKaro AI live landing page showing lead intake and instant routing.",
      previewLabel: "Live site",
      previewPosition: "center 34%",
      tagline:
        "Inbound form webhooks are validated and routed to Telegram and WhatsApp so follow-up happens sooner.",
      stack: ["n8n", "Webhooks", "Telegram Bot API", "WhatsApp API", "Google Sheets"],
      links: [
        { label: "trackkaroai.pages.dev", href: "https://trackkaroai.pages.dev/", type: "external" }
      ],
      caseStudy: {
        problem:
          "Inbound ad-form leads were easy to miss, delaying first contact with interested prospects.",
        solution:
          "A webhook pipeline that ingests form submissions, parses contact details and fans notifications out to Telegram and WhatsApp while logging the lead.",
        architecture: [
          "Form webhook ingests and normalises the submission payload.",
          "Notifications dispatched to Telegram and WhatsApp.",
          "Submitted leads synced to Google Sheets / Supabase for tracking."
        ],
        decisions: [
          "Used messaging channels the team already checked instead of a new dashboard.",
          "Kept the payload schema explicit so downstream steps stay predictable."
        ],
        testing: [
          "End-to-end webhook tests with sample payloads.",
          "Verified message delivery and log entries after each run."
        ],
        learned:
          "Simple, dependable notifications beat elaborate systems that nobody checks.",
        statusNote: "Frontend demonstration live at trackkaroai.pages.dev."
      }
    },
    {
      name: "Agentplace FlowSync",
      role: "Automation service intake agent",
      status: "Live agent",
      statusType: "live",
      featured: true,
      slug: "flowsync",
      preview: "assets/img/projects/flowsync-chat.webp",
      previewAlt: "FlowSync live agent conversation mapping an order-to-payment reconciliation workflow.",
      previewLabel: "Live agent",
      previewPosition: "center 42%",
      tagline:
        "A service-request intake system that checks for duplicates before creating tickets or sending alerts.",
      stack: ["n8n", "Supabase", "Telegram", "Idempotency"],
      links: [
        { label: "Live agent", href: "https://qzwlui9nixqp.run.agentplace.io", type: "external" },
        { label: "Workflows repo", href: "https://github.com/mangalbuilds/gtm-n8n-agentic-engine", type: "github" }
      ],
      caseStudy: {
        problem:
          "Retried webhooks created duplicate tickets and double notifications, cluttering the CRM.",
        solution:
          "An intake pipeline that validates payloads, hashes request signatures and checks stored state before creating tickets or alerts.",
        architecture: [
          "Webhook normalisation: validate payload, extract requester metadata, set priority.",
          "Idempotent deduplication against stored request signatures.",
          "Action-items dispatcher routes qualified tasks to team channels."
        ],
        decisions: [
          "Enforced deduplication upstream, before any side effects.",
          "Used deterministic keys so retries resolve to the same record."
        ],
        testing: [
          "End-to-end runs with live n8n execution proofs.",
          "Deduplication validation with repeated and replayed payloads."
        ],
        learned:
          "Idempotency is a design constraint, not a patch you add after duplicates appear.",
        statusNote: "Live on Agentplace; intake, deduplication and routing tested end-to-end."
      }
    },
    {
      name: "UGhar",
      role: "Local home services",
      status: "Working prototype",
      statusType: "prototype",
      featured: false,
      slug: "ughar",
      preview: "assets/img/projects/ughar-app.webp",
      previewAlt: "UGhar mobile app home screen showing home-service categories and nearby picks.",
      previewLabel: "Mobile prototype",
      previewPosition: "center 32%",
      tagline:
        "A home-repair booking prototype with OTP login, service selection and technician dispatch.",
      stack: ["Next.js", "Supabase", "Firebase Auth", "Field research"],
      links: [{ label: "ughar.in", href: "https://www.ughar.in/", type: "external" }],
      caseStudy: {
        problem:
          "Household repairs in Tier-2/3 cities face fragmented pricing and inconsistent service.",
        solution:
          "A functional prototype covering phone OTP login, service selection, address input and dispatch confirmation, tested with local field research around a flat inspection fee.",
        architecture: [
          "Phone OTP authentication.",
          "Service selection for AC, plumbing and electrical work.",
          "Address capture and 4-digit dispatch confirmation."
        ],
        decisions: [
          "Validated a transparent flat inspection fee through local interviews first.",
          "Kept the flow short and mobile-first."
        ],
        testing: [
          "Boundary validation for empty fields and invalid phone numbers.",
          "OTP expiry and resend edge cases.",
          "Multiple mobile viewports."
        ],
        learned:
          "Field conversations surface pricing objections that no amount of UI polish fixes.",
        statusNote: "Functional prototype built and tested locally; live as a portfolio demonstration."
      }
    },
    {
      name: "Kanjo",
      role: "Mood-based discovery",
      status: "Live web project",
      statusType: "live",
      featured: false,
      slug: "kanjo",
      preview: "assets/img/projects/kanjo-live.webp",
      previewAlt: "Kanjo live landing page showing mood-based discovery.",
      previewLabel: "Live site",
      previewPosition: "center 38%",
      tagline:
        "A content discovery experiment that returns recommendations based on the mood you select.",
      stack: ["Product research", "Taxonomy", "UI design"],
      links: [{ label: "kanjo.co.in", href: "https://kanjo.co.in/", type: "external" }],
      caseStudy: {
        problem:
          "Long, rigid genre lists create decision fatigue when people just want something that fits a feeling.",
        solution:
          "An interface that organises public metadata around mood tags and returns recommendations from a feeling-first selection.",
        architecture: [
          "Mood chip selection.",
          "Filtered tag query over curated metadata.",
          "Matched recommendations with context."
        ],
        decisions: [
          "Reduced the taxonomy to a small set of understandable moods.",
          "Built touch-friendly chips and mobile-first cards."
        ],
        testing: [
          "Empty-query fallback states.",
          "Mobile navigation and chip interaction."
        ],
        learned:
          "A smaller, well-chosen set of mood tags is clearer to use than an exhaustive list.",
        statusNote: "Live and publicly accessible at kanjo.co.in."
      }
    },
    {
      name: "Creatorlytics",
      role: "Creator deal tracker",
      status: "MVP prototype",
      statusType: "prototype",
      featured: false,
      slug: "creatorlytics",
      preview: "assets/img/projects/creatorlytics-live.webp",
      previewAlt: "Creatorlytics live landing page showing the sponsorship CRM for creators.",
      previewLabel: "Live site",
      previewPosition: "center 34%",
      tagline:
        "A lightweight pipeline for creators to track brand sponsorship deals and estimated earnings.",
      stack: ["FastAPI", "Supabase", "Pipeline UI"],
      links: [{ label: "creatorlytics.cloud", href: "https://www.creatorlytics.cloud/", type: "external" }],
      caseStudy: {
        problem:
          "Independent creators lose track of sponsorship follow-ups across scattered email threads.",
        solution:
          "A pipeline board for adding deals, advancing stages and viewing total pipeline value.",
        architecture: [
          "Auth-backed sign-in.",
          "Deal creation with pipeline stages.",
          "Live pipeline value totals."
        ],
        decisions: [
          "Kept the pipeline deliberately simple and numeric.",
          "Focused on value visibility over feature breadth."
        ],
        testing: [
          "Auth token persistence and API error states during network drops.",
          "Null deal amounts and currency formatting."
        ],
        learned:
          "Small tools win when they remove one painful task completely.",
        statusNote: "Prototype live at creatorlytics.cloud."
      }
    },
    {
      name: "CreatiGenHQ",
      role: "Video rough-cut assistant",
      status: "Experiment",
      statusType: "prototype",
      featured: false,
      slug: "creatigenhq",
      preview: "assets/img/projects/creatigenhq-live.webp",
      previewAlt: "CreatiGenHQ live landing page showing the first-draft video workflow.",
      previewLabel: "Live site",
      previewPosition: "center 34%",
      tagline:
        "A prototype that proposes an initial rough cut, giving creators footage they can edit from.",
      stack: ["Python", "FastAPI", "Video processing"],
      links: [{ label: "creatigenhq.com", href: "https://creatigenhq.com/", type: "external" }],
      caseStudy: {
        problem:
          "Removing dead air and organising raw clips is slow before any creative decisions happen.",
        solution:
          "An experiment that suggests an initial timeline of cuts for the creator to review and keep or discard.",
        architecture: [
          "Media upload.",
          "Suggested timeline cuts.",
          "User review before export."
        ],
        decisions: [
          "Kept final creative control with the user, not the model.",
          "Scoped to a single helpful step instead of full editing."
        ],
        testing: ["Manual runs on sample clips to check suggested cuts."],
        learned:
          "Assistive prototypes land better when they propose rather than decide.",
        statusNote: "Experimental project available at creatigenhq.com."
      }
    }
  ];

  /* ---- Automation studio -------------------------------------- */
  var automation = {
    leadEngine: {
      platform: "n8n workflow",
      title: "Intelligent B2B Lead Engine",
      summary:
        "An n8n workflow built around lead qualification, scoring, human approval and CRM routing.",
      status: "Tested demo and production webhook scenarios",
      tags: ["n8n", "HubSpot", "PostgreSQL", "Human approval", "Idempotency"]
    },
    leadGuard: {
      platform: "Make.com",
      title: "LeadGuard — Lead Intake Automation",
      summary:
        "Webhook-based lead intake using routers, event-ID validation, Data Store record checks and structured HTTP responses.",
      status: "Public scenario · template submitted for Make approval (pending)",
      tags: ["Webhook", "Router", "Data Store", "Validation", "HTTP response"],
      href:
        "https://eu1.make.com/public/shared-scenario/qsiCksKKZJ7/lead-guard-lead-intake-automation",
      cta: "Open public scenario",
      certHref: "assets/documents/make-foundation-certificate.pdf",
      certCta: "Make Foundation certificate"
    },
    cookbook: {
      platform: "Open source",
      title: "Open Automation Cookbook",
      summary:
        "Reusable n8n workflows covering lead routing, webhook validation, deduplication, community node examples and scheduled automation.",
      tags: ["n8n", "Workflows", "Validation", "Deduplication"],
      href: "https://github.com/mangalbuilds/automation-cookbook",
      cta: "View on GitHub"
    },
    video: {
      platform: "YouTube",
      title: "Technical tutorial",
      summary: "A walkthrough of building and shipping automation workflows.",
      href: "https://www.youtube.com/watch?v=bFQmhdrNlq8",
      watchUrl: "https://www.youtube.com/watch?v=bFQmhdrNlq8",
      cta: "Watch on YouTube",
      videoId: "bFQmhdrNlq8"
    }
  };

  /* ---- Local AI Lab ------------------------------------------- */
  var lab = {
    title: "Local AI Workspace",
    summary:
      "An experimental, locally hosted AI system for chat, retrieval and approval-gated agent workflows — built and run on my own machine.",
    tech: ["Ollama", "Qwen", "OpenCode", "FastAPI", "React", "SQLite", "Local embeddings", "RAG"],
    implemented: [
      "Local LLM chat",
      "Local document retrieval",
      "Approval-gated tools",
      "Multi-step agent workflows",
      "Research workflows",
      "Controlled development workspaces",
      "Content generation and export tools"
    ],
    exploring: [
      "Broader evaluation harnesses",
      "Multi-model routing",
      "Longer-running tasks with approval steps"
    ],
    note: "Experimental project. No public repository or hosted URL is available yet."
  };

  /* ---- Experience, education, research ------------------------ */
  var experience = [
    {
      group: "independent",
      role: "AI & Automation Builder",
      org: "Vance AI · TrackKaro",
      orgLinks: [
        { label: "usevance.com", href: "https://usevance.com/" },
        { label: "trackkaroai.pages.dev", href: "https://trackkaroai.pages.dev/" }
      ],
      period: "Jan 2026 – Present",
      bullets: [
        "Built and tested webhook-driven n8n automations for lead capture, payload parsing and Telegram / WhatsApp alerts.",
        "Developed and published an open-source n8n community node on npm with CI/CD via GitHub Actions.",
        "Experimented with prospect research workflows using search APIs and LLM prompts.",
        "Connected workflows to Supabase and Google Sheets for structured record keeping.",
        "Configured dual-environment Playwright regression tests with automated audit reports.",
        "Used AI coding tools to write, debug and improve workflow JavaScript, API calls and UI components."
      ]
    },
    {
      group: "independent",
      role: "Independent Product Builder",
      org: "Prex",
      orgLinks: [{ label: "getprex.com", href: "https://getprex.com/" }],
      period: "2026 – Present",
      bullets: [
        "Built an automated job discovery pipeline with n8n and search APIs across Ashby, Greenhouse and Lever.",
        "Set up prompt and rule filtering to flag entry-level roles.",
        "Automated Telegram alerts and saved matching listings to a database.",
        "Developed the web interface with an integrated Razorpay checkout.",
        "Wrote Playwright end-to-end tests across local and production releases."
      ]
    },
    {
      group: "independent",
      role: "Product & Operations",
      org: "UGhar",
      orgLinks: [],
      period: "Jan 2026 – Present",
      bullets: [
        "Built and tested a local web prototype connecting households with service technicians.",
        "Designed and tested OTP login, service selection, checkout and dispatch flows.",
        "Fixed UI bugs, validation errors and mobile layout issues.",
        "Ran local field research to test a flat inspection-fee model."
      ]
    },
    {
      group: "independent",
      role: "Product & Market Research",
      org: "Kanjo",
      orgLinks: [{ label: "kanjo.co.in", href: "https://kanjo.co.in/" }],
      period: "Sep 2026 – Present",
      bullets: [
        "Built a web project exploring mood-based content discovery.",
        "Researched discovery habits and organised metadata around mood tags.",
        "Designed and tested filtering flows and mobile navigation."
      ]
    },
    {
      group: "independent",
      role: "Creator Product Builder",
      org: "Creatorlytics",
      orgLinks: [{ label: "creatorlytics.cloud", href: "https://www.creatorlytics.cloud/" }],
      period: "2026",
      bullets: [
        "Built a pipeline board for creators to track brand sponsorship deals by stage.",
        "Added auth-backed sign-in and live pipeline value totals.",
        "Kept the tool deliberately simple, focused on deal follow-up visibility."
      ]
    },
    {
      group: "independent",
      role: "Prototype Builder",
      org: "CreatiGenHQ",
      orgLinks: [{ label: "creatigenhq.com", href: "https://creatigenhq.com/" }],
      period: "2026",
      bullets: [
        "Built a prototype that suggests an initial rough cut from raw creator footage.",
        "Kept final editing decisions with the user; scoped to one assistive step.",
        "Tested suggested cuts manually on sample clips."
      ]
    },
    {
      group: "professional",
      role: "Finance Intern",
      org: "Tata Steel Ltd",
      orgLinks: [],
      period: "Jun 2024 – Jul 2024",
      bullets: [
        "Assisted the Finance & Accounts team with financial datasets using MS Excel.",
        "Conducted data cleaning, reconciliations and analysis with Pivot Tables and VLOOKUP.",
        "Supported employee payroll and EPF documentation checks."
      ]
    },
    {
      group: "professional",
      role: "Marketing Intern",
      org: "Digital Remedy Techies",
      orgLinks: [],
      period: "Sep 2022 – Nov 2022",
      bullets: [
        "Tracked campaign performance across Meta platforms using reach, engagement, CTR and cost metrics.",
        "Conducted competitor research to support marketing decisions.",
        "Coordinated with design and content teams to track deliverables."
      ]
    },
    {
      group: "professional",
      role: "Marketing Intern",
      org: "Vooz Pvt Ltd",
      orgLinks: [],
      period: "Jan 2020 – Feb 2020",
      bullets: [
        "Reached out to college clubs and societies to explore bulk merchandise orders.",
        "Researched competitor pricing and customer preferences."
      ]
    }
  ];

  var leadership = [
    {
      role: "Convenor — Roots: Social Service Club",
      org: "Department of Business Economics, University of Delhi",
      meta: "Leadership",
      bullets: [
        "Led a 15-member team for CSR planning and on-ground execution.",
        "Coordinated with NGO partners and managed vendor communication.",
        "Monitored budgets and ensured timely event execution."
      ]
    },
    {
      role: "Team Member — TEDxDBE",
      org: "Outreach & event logistics",
      meta: "Outreach",
      bullets: [
        "Managed speaker and sponsor outreach (100+ cold emails) and tracked response metrics.",
        "Coordinated speaker scheduling and on-ground logistics."
      ]
    }
  ];

  var education = [
    {
      degree: "MBA — Business Economics",
      school: "Department of Business Economics, University of Delhi",
      period: "2023 – 2025",
      note: "Degree requirements pending"
    },
    {
      degree: "BBA — Bachelor of Business Administration",
      school: "Birla Institute of Technology, Mesra (BIT Mesra)",
      period: "2018 – 2021",
      note: "73%"
    }
  ];

  var certifications = [
    { name: "Agent Stack 48 — AI Agents & Tools Hackathon", issuer: "LabLab (NativelyAI)", detail: "Dec 11–13, 2026", verified: true, href: "assets/documents/agent-stack-48-certificate.pdf" },
    { name: "Make Foundation", issuer: "Make", detail: "Issued Dec 10, 2026", verified: true, href: "assets/documents/make-foundation-certificate.pdf" },
    { name: "IBM Data Analytics", issuer: "IBM", detail: "Certificate", verified: false },
    { name: "Google Digital Marketing", issuer: "Google", detail: "Certificate", verified: false },
    { name: "CFI Business Intelligence", issuer: "CFI", detail: "Certificate", verified: false }
  ];

  var skills = [
    "n8n automation",
    "Custom n8n community nodes",
    "npm publishing",
    "Webhooks & REST APIs",
    "Make.com",
    "Telegram Bot API",
    "WhatsApp API",
    "JavaScript",
    "TypeScript (basics)",
    "Python (FastAPI, Pandas)",
    "Supabase & PostgreSQL",
    "GitHub & CI/CD",
    "Coolify self-hosting",
    "Playwright E2E",
    "Edge-case QA",
    "Local AI (Ollama, RAG)",
    "Market & user research",
    "Advanced Excel"
  ];

  var research = [
    {
      title: "ESG Mutual Fund Performance",
      meta: "Jan 2024 – Apr 2024 · Research Analyst @ DBE",
      text:
        "Scraped and cleaned NAV data from NSE/AMFI with Python (Pandas), then applied a Fama-French 3-Factor model and Sharpe ratio to evaluate volatility correlation.",
      doc: "assets_backup/documents/ESG_Mutual_Funds.pdf",
      docLabel: "Read paper (PDF)"
    },
    {
      title: "AI vs. Human Support Trust Gap",
      meta: "2024 · Customer experience study",
      text:
        "Designed a survey comparing trust in chatbots versus human agents, using Mann-Whitney U and Chi-Square tests to identify friction points and propose hybrid models.",
      doc: "assets_backup/documents/AI_chatbots.pdf",
      docLabel: "Read paper (PDF)"
    },
    {
      title: "Workforce Sentiment Study",
      meta: "BIT Mesra · Capstone @ Concentrix BPO",
      text:
        "Surveyed 100+ employees to identify sentiment patterns and reduce workplace attrition.",
      doc: null,
      docLabel: null
    }
  ];

  return {
    links: links,
    packages: packages,
    combinedSnapshot: combinedSnapshot,
    hero: hero,
    projects: projects,
    automation: automation,
    lab: lab,
    experience: experience,
    leadership: leadership,
    education: education,
    certifications: certifications,
    skills: skills,
    research: research
  };
})();
