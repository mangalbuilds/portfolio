/* ============================================================
   PORTFOLIO — rendering + interactions
   Content comes from assets/js/data.js. This file handles
   template rendering, navigation, accordions, simulators,
   contact utilities and small UI behaviours.
   ============================================================ */
(function () {
  "use strict";

  var D = window.PORTFOLIO_DATA || {};
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- icons ---------- */
  var BRAND = {
    github:
      "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .321.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
    linkedin:
      "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
    x:
      "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    whatsapp:
      "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
  };

  var LINE = {
    external: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    arrowUp: '<path d="m18 15-6-6-6 6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    cube: '<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5"/><path d="M12 12v10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>'
  };

  function icon(name, size) {
    size = size || 18;
    var s = '<svg class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ';
    if (BRAND[name]) return s + 'fill="currentColor">' + '<path d="' + BRAND[name] + '"/></svg>';
    if (LINE[name]) {
      return s + 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + LINE[name] + "</svg>";
    }
    return "";
  }

  function linkIcon(type) {
    if (type === "github") return icon("github", 16);
    if (type === "npm") return icon("cube", 16);
    if (type === "youtube") return icon("play", 16);
    return icon("external", 16);
  }

  function chips(list) {
    return '<div class="chip-row">' + list.map(function (t) {
      return '<span class="chip">' + t + "</span>";
    }).join("") + "</div>";
  }

  function badge(statusType, text) {
    var cls = statusType === "live" ? "badge-live" : statusType === "pending" ? "badge-pending" : "badge-muted";
    return '<span class="badge ' + cls + '"><span class="badge-dot"></span>' + text + "</span>";
  }

  /* ---------- render: npm packages ---------- */
  function renderPackages() {
    var mount = document.getElementById("npmGrid");
    if (!mount || !D.packages) return;
    mount.innerHTML = D.packages.map(function (p) {
      return (
        '<article class="pkg-card" data-accent="' + p.accent + '">' +
          '<div class="pkg-top">' +
            '<span class="pkg-license">MIT</span>' +
            '<span class="pkg-version" data-metric="version" data-pkg="' + p.name + '">v' + p.version + "</span>" +
          "</div>" +
          '<h3 class="pkg-name">' + p.name + "</h3>" +
          '<p class="pkg-label">' + p.label + "</p>" +
          '<p class="pkg-summary" title="' + p.summary.replace(/"/g, "&quot;") + '">' + p.summary + "</p>" +
          '<div class="pkg-metric">' +
            '<span class="pkg-downloads" data-metric="downloads" data-pkg="' + p.name + '">' + p.snapshot.toLocaleString("en-US") + "</span>" +
            '<span class="pkg-metric-label">weekly downloads</span>' +
          "</div>" +
          chips(p.tags) +
          '<p class="pkg-status" data-status="' + p.statusType + '"><span class="status-dot"></span>' + p.status + "</p>" +
          '<div class="pkg-links">' +
            '<a href="' + p.npm + '" target="_blank" rel="noopener noreferrer" class="link-btn">' + icon("cube", 16) + "npm</a>" +
            '<a href="' + p.repo + '" target="_blank" rel="noopener noreferrer" class="link-btn">' + icon("github", 16) + "GitHub</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- render: projects ---------- */
  function csSection(title, body) {
    return '<div class="cs-block"><h4 class="cs-heading">' + title + "</h4>" + body + "</div>";
  }

  function csList(items) {
    return "<ul class=\"cs-list\">" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
  }

  function renderProjects() {
    var mount = document.getElementById("projectGrid");
    if (!mount || !D.projects) return;
    var featuredCount = D.projects.filter(function (p) { return p.featured; }).length;
    var visibleCount = featuredCount || 3;
    var extraCount = D.projects.length - visibleCount;
    mount.innerHTML = D.projects.map(function (p, idx) {
      var cs = p.caseStudy;
      var drawerId = "cs-" + idx;
      var links = p.links.map(function (l) {
        return '<a href="' + l.href + '" target="_blank" rel="noopener noreferrer" class="link-btn">' + linkIcon(l.type) + l.label + "</a>";
      }).join("");
      var preview = p.preview
        ? '<div class="project-preview">' +
            '<img src="' + p.preview + '" alt="' + p.previewAlt + '" loading="lazy" decoding="async" width="1600" height="900" style="object-position:' + (p.previewPosition || "center") + '">' +
            '<span class="preview-tag">' + p.previewLabel + "</span>" +
          "</div>"
        : "";
      var origin = p.origin
        ? '<p class="project-origin">' +
            (p.origin.href
              ? '<a href="' + p.origin.href + '" target="_blank" rel="noopener noreferrer">' + p.origin.text + "</a>"
              : p.origin.text) +
          "</p>"
        : "";
      return (
        '<article class="project-card"' + (p.featured ? ' data-featured="true"' : "") +
          (p.lead ? ' data-lead="true"' : "") +
          ' data-project="' + (p.slug || "") + '"' +
          (p.featured || (!featuredCount && idx < 3) ? "" : ' hidden data-extra="true"') + ">" +
          preview +
          '<div class="project-body">' +
            '<div class="project-head">' +
              '<div class="project-heading">' +
                badge(p.statusType, p.status) +
                '<h3 class="project-name">' + p.name + "</h3>" +
                '<p class="project-role">' + p.role + "</p>" +
                origin +
              "</div>" +
              '<div class="project-links">' + links + "</div>" +
            "</div>" +
            '<p class="project-tagline">' + p.tagline + "</p>" +
            chips(p.stack) +
            '<button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="' + drawerId + '" data-label="Read case study">' +
              '<span class="acc-label">Read case study</span>' + icon("chevron", 16) +
            "</button>" +
            '<div class="case-study-drawer" id="' + drawerId + '" role="region">' +
              csSection("Problem", '<p>' + cs.problem + "</p>") +
              csSection("Solution", '<p>' + cs.solution + "</p>") +
              csSection("System architecture", csList(cs.architecture)) +
              csSection("Technical decisions", csList(cs.decisions)) +
              csSection("Testing &amp; limitations", csList(cs.testing)) +
              csSection("What I learned", '<p>' + cs.learned + "</p>") +
              csSection("Status", '<p class="cs-status">' + cs.statusNote + "</p>") +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    var showAll = document.getElementById("showAllProjects");
    if (showAll) {
      if (extraCount <= 0) {
        showAll.hidden = true;
      } else {
        showAll.textContent = "Show all " + D.projects.length + " projects";
        showAll.addEventListener("click", function () {
          var expanded = showAll.getAttribute("aria-expanded") === "true";
          mount.querySelectorAll('[data-extra="true"]').forEach(function (card) {
            card.hidden = expanded;
          });
          showAll.setAttribute("aria-expanded", String(!expanded));
          showAll.textContent = expanded
            ? "Show all " + D.projects.length + " projects"
            : "Show fewer projects";
        });
      }
    }
  }

  /* ---------- render: automation studio ---------- */
  function renderAutomation() {
    var mount = document.getElementById("automationGrid");
    if (!mount || !D.automation) return;
    var a = D.automation;
    var lg = a.leadGuard, cb = a.cookbook, vd = a.video, le = a.leadEngine;
    mount.innerHTML =
      '<article class="auto-card auto-feature">' +
        '<div class="auto-top"><span class="auto-platform">Make.com</span>' + badge("study", "Public scenario") + "</div>" +
        "<h3>" + lg.title + "</h3>" +
        "<p>" + lg.summary + "</p>" +
        chips(lg.tags) +
        '<p class="auto-status">' + lg.status + "</p>" +
        '<div class="auto-actions"><a class="btn btn-ghost" href="' + lg.href + '" target="_blank" rel="noopener noreferrer">' + lg.cta + icon("external", 16) + "</a>" +
        (lg.certHref ? '<a class="btn btn-ghost" href="' + lg.certHref + '" target="_blank" rel="noopener noreferrer">' + lg.certCta + icon("external", 16) + "</a>" : "") +
        "</div>" +
      "</article>" +
      '<article class="auto-card">' +
        '<div class="auto-top"><span class="auto-platform">Open source</span>' + badge("live", "GitHub") + "</div>" +
        "<h3>" + cb.title + "</h3>" +
        "<p>" + cb.summary + "</p>" +
        chips(cb.tags) +
        '<a class="btn btn-ghost" href="' + cb.href + '" target="_blank" rel="noopener noreferrer">' + cb.cta + icon("external", 16) + "</a>" +
      "</article>" +
      '<article class="auto-card auto-video">' +
        '<div class="auto-top"><span class="auto-platform">YouTube</span>' + badge("muted", "Tutorial") + "</div>" +
        "<h3>" + vd.title + "</h3>" +
        "<p>" + vd.summary + "</p>" +
        '<div class="video-embed" data-video-id="' + vd.videoId + '" data-title="' + vd.title + '">' +
          '<button type="button" class="video-launch" aria-label="Play tutorial video (loads YouTube player)">' +
            '<span class="video-thumb" style="background-image:url(\'https://i.ytimg.com/vi/' + vd.videoId + '/hqdefault.jpg\')"></span>' +
            '<span class="video-play">' + icon("play", 26) + "</span>" +
          "</button>" +
        "</div>" +
        '<a class="btn btn-ghost" href="' + vd.watchUrl + '" target="_blank" rel="noopener noreferrer">' + vd.cta + icon("external", 16) + "</a>" +
      "</article>" +
      (le
        ? '<article class="auto-card auto-wide">' +
          '<div class="auto-top"><span class="auto-platform">n8n workflow</span>' + badge("study", "Lead engine") + "</div>" +
          "<h3>" + le.title + "</h3>" +
          "<p>" + le.summary + "</p>" +
          chips(le.tags) +
          '<p class="auto-status">' + le.status + "</p>" +
          "</article>"
        : "");
  }

  /* ---------- render: local AI lab ---------- */
  function renderLab() {
    var mount = document.getElementById("labPanel");
    if (!mount || !D.lab) return;
    var l = D.lab;
    mount.innerHTML =
      '<div class="lab-main">' +
        '<div class="lab-head">' + badge("study", "Experimental") +
          "<h3>" + l.title + "</h3>" +
          "<p>" + l.summary + "</p>" +
        "</div>" +
        chips(l.tech) +
        '<div class="lab-columns">' +
          '<div class="lab-col">' +
            '<h4 class="lab-col-title"><span class="status-dot live"></span>Implemented capabilities</h4>' +
            '<ul class="lab-list">' + l.implemented.map(function (i) { return '<li>' + icon("chevron", 14) + i + "</li>"; }).join("") + "</ul>" +
          "</div>" +
          '<div class="lab-col">' +
            '<h4 class="lab-col-title"><span class="status-dot pending"></span>Exploring next</h4>' +
            '<ul class="lab-list lab-list-muted">' + l.exploring.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>" +
          "</div>" +
        "</div>" +
        '<p class="lab-note">' + l.note + "</p>" +
      "</div>";
  }

  /* ---------- render: experience / leadership / research ---------- */
  function renderExperience() {
    var mount = document.getElementById("experienceList");
    if (!mount || !D.experience) return;
    function item(x) {
      var links = x.orgLinks && x.orgLinks.length
        ? '<div class="xp-links">' + x.orgLinks.map(function (l) {
            return '<a href="' + l.href + '" target="_blank" rel="noopener noreferrer">' + l.label + "</a>";
          }).join("") + "</div>"
        : "";
      return (
        '<details class="xp-item xp-item--' + (x.group || "independent") + '">' +
          '<summary class="xp-summary">' +
            '<span class="xp-role">' + x.role + "</span>" +
            '<span class="xp-period">' + x.period + "</span>" +
            '<span class="xp-chevron">' + icon("chevron", 16) + "</span>" +
            '<span class="xp-org">' + x.org + "</span>" +
          "</summary>" +
          '<div class="xp-body">' +
            links +
            '<ul class="xp-list">' + x.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
          "</div>" +
        "</details>"
      );
    }
    var groups = [
      { key: "independent", index: "01", label: "Independent work" },
      { key: "professional", index: "02", label: "Professional experience" }
    ];
    mount.innerHTML = groups.map(function (g) {
      var items = D.experience.filter(function (x) { return x.group === g.key; });
      if (!items.length) return "";
      return (
        '<div class="xp-group xp-group--' + g.key + '">' +
          '<h3 class="xp-group-title"><span>' + g.index + " — " + g.label + "</span></h3>" +
          items.map(item).join("") +
        "</div>"
      );
    }).join("");
  }

  function renderLeadership() {
    var mount = document.getElementById("leadershipGrid");
    if (!mount || !D.leadership) return;
    mount.innerHTML = D.leadership.map(function (l) {
      return (
        '<article class="lead-card">' +
          '<span class="chip chip-accent">' + l.meta + "</span>" +
          "<h3>" + l.role + "</h3>" +
          '<p class="lead-org">' + l.org + "</p>" +
          '<ul class="xp-list">' + l.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
        "</article>"
      );
    }).join("");
  }

  function renderResearch() {
    var mount = document.getElementById("researchGrid");
    if (!mount || !D.research) return;
    mount.innerHTML = D.research.map(function (r) {
      var doc = r.doc
        ? '<a class="link-btn" href="' + r.doc + '" target="_blank" rel="noopener noreferrer">' + icon("download", 15) + r.docLabel + "</a>"
        : '<span class="research-note">Write-up not public</span>';
      return (
        '<details class="research-card">' +
          "<summary>" +
            '<span class="research-meta">' + r.meta + "</span>" +
            '<span class="research-title">' + r.title + "</span>" +
            '<span class="research-chevron">' + icon("chevron", 16) + "</span>" +
          "</summary>" +
          '<div class="research-body">' +
            "<p>" + r.text + "</p>" +
            '<div class="research-foot">' + doc + "</div>" +
          "</div>" +
        "</details>"
      );
    }).join("");
  }

  function renderFoundation() {
    var edu = document.getElementById("eduList");
    if (edu && D.education) {
      edu.innerHTML = D.education.map(function (e) {
        return (
          '<div class="edu-item">' +
            '<span class="edu-period">' + e.period + "</span>" +
            "<h3>" + e.degree + "</h3>" +
            '<p class="edu-school">' + e.school + "</p>" +
            '<p class="edu-note">' + e.note + "</p>" +
          "</div>"
        );
      }).join("");
    }
    var skills = document.getElementById("skillCloud");
    if (skills && D.skills) {
      skills.innerHTML = D.skills.map(function (s) { return '<span class="chip">' + s + "</span>"; }).join("");
    }
    var certs = document.getElementById("certList");
    if (certs && D.certifications) {
      certs.innerHTML = D.certifications.map(function (c) {
        var meta = c.issuer + (c.detail ? " · " + c.detail : "");
        return (
          '<div class="cert-item">' +
            '<span class="cert-name">' + c.name + "</span>" +
            '<span class="cert-meta">' + meta + "</span>" +
            (c.href
              ? '<a class="cert-link" href="' + c.href + '" target="_blank" rel="noopener noreferrer">View certificate</a>'
              : "") +
            (c.verified ? '<span class="cert-verified">Verified</span>' : "") +
          "</div>"
        );
      }).join("");
    }
  }

  /* ---------- accordions ---------- */
  function toggleCaseStudy(btn) {
    var drawer = document.getElementById(btn.getAttribute("aria-controls"));
    if (!drawer) {
      drawer = btn.parentElement.querySelector(".case-study-drawer");
    }
    if (!drawer) return;
    var open = drawer.classList.toggle("is-open");
    btn.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    var label = btn.querySelector(".acc-label");
    if (label) label.textContent = open ? "Close case study" : (btn.getAttribute("data-label") || "Read case study");
  }
  window.toggleCaseStudy = toggleCaseStudy;

  /* ---------- IST clock ---------- */
  function updateClock() {
    var el = document.getElementById("istClock");
    if (!el) return;
    try {
      var t = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(new Date());
      el.textContent = t + " IST";
    } catch (e) {
      el.textContent = "IST";
    }
  }

  /* ---------- navigation ---------- */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var panel = document.getElementById("navPanel");
    if (toggle && panel) {
      toggle.addEventListener("click", function () {
        var open = document.body.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        panel.setAttribute("aria-hidden", open ? "false" : "true");
      });
      panel.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          document.body.classList.remove("nav-open");
          toggle.setAttribute("aria-expanded", "false");
          panel.setAttribute("aria-hidden", "true");
        }
      });
    }

    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link[data-section]"));
    var sections = links.map(function (l) { return document.getElementById(l.getAttribute("data-section")); }).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("data-section") === id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* ---------- interactive demos ---------- */
  var kanjoMood = {
    chill: [
      { title: "Frieren: Beyond Journey's End", year: "2021 · 12 eps", tag: "Calm reflection on time, memory and post-adventure nostalgia.", tags: ["Healing", "Atmospheric", "Peaceful"] },
      { title: "Bocchi the Rock!", year: "2022 · 12 eps", tag: "Introverted humour with cozy musical bonding energy.", tags: ["Cozy", "Music", "Comedy"] }
    ],
    thrill: [
      { title: "Attack on Titan", year: "2013–2023 · 89 eps", tag: "High-stakes survival, intense twists and adrenaline action.", tags: ["Action", "Survival", "High stakes"] },
      { title: "Solo Leveling", year: "2024 · 12 eps", tag: "Power-scaling progression and intense combat sequences.", tags: ["Action", "Progression", "Hype"] }
    ],
    mystery: [
      { title: "Steins;Gate", year: "2011 · 24 eps", tag: "Time-travel thriller with tight cause-and-effect logic.", tags: ["Sci-fi", "Time travel", "Thriller"] },
      { title: "Monster", year: "2004 · 74 eps", tag: "Psychological cat-and-mouse mystery set in post-Cold War Europe.", tags: ["Psychological", "Noir", "Suspense"] }
    ],
    emotional: [
      { title: "Your Lie in April", year: "2014 · 22 eps", tag: "Bittersweet story about love, loss and artistic healing.", tags: ["Romance", "Music", "Drama"] },
      { title: "Violet Evergarden", year: "2018 · 13 eps", tag: "A journey of understanding emotion through letters.", tags: ["Drama", "Beautiful", "Emotional"] }
    ]
  };

  function switchConsoleTab(id) {
    ["ughar", "kanjo", "creatorlytics"].forEach(function (key) {
      var panel = document.getElementById(key + "ConsolePanel");
      if (panel) panel.hidden = key !== id;
    });
    document.querySelectorAll(".sandbox-tab").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-console") === id);
      b.setAttribute("aria-selected", b.getAttribute("data-console") === id ? "true" : "false");
    });
  }
  window.switchConsoleTab = function (id, btn) { switchConsoleTab(id, btn); };

  function selectConsoleService(card) {
    document.querySelectorAll(".service-card").forEach(function (c) {
      c.classList.toggle("is-active", c === card);
      c.setAttribute("aria-pressed", c === card ? "true" : "false");
    });
    var fee = card.getAttribute("data-fee") || "99";
    var feeEl = document.getElementById("dispatchFeeText");
    if (feeEl) feeEl.textContent = "\u20B9" + fee;
  }
  window.selectConsoleService = selectConsoleService;

  function selectSector(pill) {
    document.querySelectorAll(".sector-pill").forEach(function (p) {
      p.classList.toggle("is-active", p === pill);
    });
    var name = pill.getAttribute("data-sector");
    var el = document.getElementById("selectedSectorName");
    if (el) el.textContent = name;
  }
  window.selectSector = selectSector;

  function triggerDispatch() {
    var ping = document.getElementById("radarPingWrap");
    var card = document.getElementById("techAssignmentCard");
    var otp = document.getElementById("dispatchOtpCode");
    if (!ping || !card) return;
    ping.hidden = false;
    card.hidden = true;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () {
      ping.hidden = true;
      card.hidden = false;
      if (otp) otp.textContent = String(Math.floor(1000 + Math.random() * 9000));
    }, reduce ? 120 : 900);
  }
  window.triggerUGharDispatch = triggerDispatch;

  function filterKanjoMood(pill, key) {
    document.querySelectorAll(".mood-pill").forEach(function (p) {
      p.classList.toggle("is-active", p === pill);
    });
    var grid = document.getElementById("kanjoStreamGrid");
    if (!grid || !kanjoMood[key]) return;
    grid.innerHTML = kanjoMood[key].map(function (item) {
      return (
        '<div class="kanjo-card-item">' +
          '<div class="kanjo-card-top"><span class="kb-demo">DEMO</span><span class="anime-year">' + item.year + "</span></div>" +
          '<h4 class="anime-card-title">' + item.title + "</h4>" +
          '<p class="anime-card-tagline">' + item.tag + "</p>" +
          '<div class="anime-tag-list">' + item.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" +
        "</div>"
      );
    }).join("");
  }
  window.filterKanjoMood = filterKanjoMood;

  var dealState = { 1: true, 2: false };
  function toggleDealStage(id) {
    dealState[id] = !dealState[id];
    var badgeEl = document.getElementById("dealStageBadge" + id);
    if (badgeEl) {
      badgeEl.textContent = dealState[id] ? "Closed & paid" : "In negotiation";
      badgeEl.className = "stage-pill " + (dealState[id] ? "stage-won" : "stage-pending");
    }
    updateDealTotals();
  }
  window.toggleDealStage = toggleDealStage;

  function updateDealTotals() {
    var total = (dealState[1] ? 75000 : 0) + (dealState[2] ? 25000 : 0);
    var cut = Math.round(total * 0.1);
    var payout = total - cut;
    var fmt = function (n) { return "\u20B9" + n.toLocaleString("en-IN"); };
    var t = document.getElementById("crmTotalRevenue");
    var c = document.getElementById("crmPlatformCut");
    var p = document.getElementById("crmNetPayout");
    if (t) t.textContent = fmt(total);
    if (c) c.textContent = fmt(cut);
    if (p) p.textContent = fmt(payout);
  }

  function initDemos() {
    document.querySelectorAll(".sandbox-tab").forEach(function (b) {
      b.addEventListener("click", function () { switchConsoleTab(b.getAttribute("data-console")); });
    });
    document.querySelectorAll(".service-card").forEach(function (c) {
      c.addEventListener("click", function () { selectConsoleService(c); });
    });
    document.querySelectorAll(".sector-pill").forEach(function (p) {
      p.addEventListener("click", function () { selectSector(p); });
    });
    document.querySelectorAll(".mood-pill").forEach(function (p) {
      p.addEventListener("click", function () { filterKanjoMood(p, p.getAttribute("data-mood")); });
    });
    var dispatchBtn = document.getElementById("dispatchBtn");
    if (dispatchBtn) dispatchBtn.addEventListener("click", triggerDispatch);
    var crmBtn1 = document.getElementById("advanceDeal1");
    var crmBtn2 = document.getElementById("advanceDeal2");
    if (crmBtn1) crmBtn1.addEventListener("click", function () { toggleDealStage(1); });
    if (crmBtn2) crmBtn2.addEventListener("click", function () { toggleDealStage(2); });
  }

  /* ---------- video click-to-play ---------- */
  function initVideo() {
    document.addEventListener("click", function (e) {
      var launch = e.target.closest(".video-launch");
      if (!launch) return;
      var wrap = launch.closest(".video-embed");
      if (!wrap) return;
      var id = wrap.getAttribute("data-video-id");
      if (!id) return;
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      iframe.title = wrap.getAttribute("data-title") || "Video tutorial";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      wrap.innerHTML = "";
      wrap.appendChild(iframe);
    });
  }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2800);
  }

  /* ---------- contact utilities ---------- */
  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(okMsg); },
        function () { showToast(text); });
    } else {
      showToast(text);
    }
  }

  function copyPortfolio() {
    copyText("https://mangalbuilds.github.io/portfolio/", "Portfolio link copied");
  }
  window.copyPortfolioUrl = copyPortfolio;

  function copyEmail() {
    copyText(D.links ? D.links.email : "mangal@usevance.com", "Email copied");
  }
  window.copyEmail = copyEmail;

  function downloadVCard() {
    var L = D.links || {};
    var vcard = [
      "BEGIN:VCARD", "VERSION:3.0", "FN:Mangal Soren", "N:Soren;Mangal;;;",
      "TITLE:AI & Automation Builder", "ORG:Independent",
      "EMAIL;TYPE=INTERNET,WORK:" + (L.email || "mangal@usevance.com"),
      "TEL;TYPE=CELL,VOICE:+919771783048",
      "URL:" + (L.portfolio || "https://mangalbuilds.github.io/portfolio/"),
      "URL;TYPE=GitHub:" + (L.github || "https://github.com/mangalbuilds"),
      "URL;TYPE=LinkedIn:" + (L.linkedin || ""),
      "NOTE:AI & Automation Builder. AI tools, automation workflows and open-source n8n nodes.",
      "END:VCARD"
    ].join("\r\n");
    var blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "Mangal_Soren.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Contact card downloaded");
  }
  window.downloadVCard = downloadVCard;

  function downloadQr() {
    var a = document.createElement("a");
    a.href = "assets/img/qr-portfolio.png";
    a.download = "Mangal_Soren_Portfolio_QR.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("QR code downloaded");
  }
  window.downloadQrCode = downloadQr;

  function openQrModal(e) {
    if (e) e.preventDefault();
    var m = document.getElementById("qrModal");
    if (!m) return;
    m.hidden = false;
    document.body.classList.add("modal-open");
    var close = m.querySelector(".qr-close");
    if (close) close.focus();
  }
  window.openQrModal = openQrModal;

  function closeQrModal(e) {
    if (e) e.preventDefault();
    var m = document.getElementById("qrModal");
    if (!m) return;
    m.hidden = true;
    document.body.classList.remove("modal-open");
  }
  window.closeQrModal = closeQrModal;

  function initModal() {
    var m = document.getElementById("qrModal");
    if (!m) return;
    m.addEventListener("click", function (e) { if (e.target === m) closeQrModal(e); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !m.hidden) closeQrModal(e);
    });
    var close = m.querySelector(".qr-close");
    if (close) close.addEventListener("click", closeQrModal);
  }

  /* ---------- back to top ---------- */
  function initBackToTop() {
    var btn = document.getElementById("backToTop");
    if (!btn) return;
    var onScroll = function () {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    btn.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---------- footer year ---------- */
  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------- init ---------- */
  function init() {
    renderPackages();
    renderProjects();
    renderAutomation();
    renderLab();
    renderExperience();
    renderLeadership();
    renderResearch();
    renderFoundation();
    initNav();
    initDemos();
    initVideo();
    initModal();
    initBackToTop();
    initYear();
    updateClock();
    setInterval(updateClock, 30000);
    document.querySelectorAll(".accordion-trigger").forEach(function (b) {
      b.addEventListener("click", function () { toggleCaseStudy(b); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
