/* ============================================================
   HERO — interactive system visualisation.
   Three modes: Automation, AI Agent, Local RAG.
   SVG nodes + animated data particles + simulated activity log.
   This is a clearly-labelled simulation, not real traffic.
   ============================================================ */
(function () {
  "use strict";

  var SVGNS = "http://www.w3.org/2000/svg";
  var root = document.getElementById("heroVisual");
  if (!root) return;

  var data = window.PORTFOLIO_DATA;
  if (!data || !data.hero) return;

  var svg = document.getElementById("heroSvg");
  var logList = document.getElementById("vizLog");
  var tooltip = document.getElementById("vizTooltip");
  var playBtn = document.getElementById("vizPlay");
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".viz-tab"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var narrowQuery = window.matchMedia("(max-width: 720px)");

  var activeMode = "automation";
  var playing = !reduceMotion;
  var inView = true;
  var hidden = false;

  var particles = [];
  var nodes = [];
  var logTimer = 0;
  var logIndex = 0;
  var loopId = null;
  var lastTime = 0;
  var layers = {};

  function el(name, attrs) {
    var node = document.createElementNS(SVGNS, name);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    }
    return node;
  }

  function layoutFor(mode) {
    var m = data.hero.modes[mode];
    if (narrowQuery.matches) {
      return m.nodes.map(function (n, i) {
        return {
          id: n.id, label: n.label, desc: n.desc, kind: n.kind,
          x: 250, y: 62 + i * 100
        };
      });
    }
    return m.nodes.map(function (n) {
      return { id: n.id, label: n.label, desc: n.desc, kind: n.kind, x: n.x, y: n.y };
    });
  }

  function kindColor(kind) {
    if (kind === "entry") return { core: "#22D3EE", ring: "rgba(34,211,238,0.35)" };
    if (kind === "output") return { core: "#F1F5F9", ring: "rgba(241,245,249,0.28)" };
    if (kind === "store") return { core: "#22D3EE", ring: "rgba(34,211,238,0.30)" };
    return { core: "#3B82F6", ring: "rgba(59,130,246,0.35)" };
  }

  function buildMode(mode) {
    var narrow = narrowQuery.matches;
    var viewBox = narrow ? "0 0 500 520" : "0 0 1000 360";
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var pos = layoutFor(mode);
    var m = data.hero.modes[mode];
    var gEdges = el("g", { class: "viz-edges" });
    var gParticles = el("g", { class: "viz-particles" });
    var gNodes = el("g", { class: "viz-nodes" });
    svg.appendChild(gEdges);
    svg.appendChild(gParticles);
    svg.appendChild(gNodes);

    var edges = m.edges.map(function (pair) {
      var a = pos[pair[0]];
      var b = pos[pair[1]];
      var line = el("line", {
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        class: "viz-edge"
      });
      gEdges.appendChild(line);
      return { a: a, b: b };
    });

    nodes = pos.map(function (node) {
      var c = kindColor(node.kind);
      var g = el("g", {
        class: "viz-node",
        tabindex: "0",
        role: "group",
        "aria-label": node.label + ": " + node.desc,
        transform: "translate(" + node.x + "," + node.y + ")"
      });
      g.appendChild(el("circle", { r: narrow ? 20 : 17, class: "viz-node-halo", fill: c.ring }));
      g.appendChild(el("circle", { r: narrow ? 12 : 10, fill: c.core, class: "viz-node-core" }));
      var label = el("text", {
        x: narrow ? 40 : 0,
        y: narrow ? 5 : (node.y > 160 ? 40 : -26),
        "text-anchor": narrow ? "start" : "middle",
        class: "viz-node-label"
      });
      label.textContent = node.label;
      g.appendChild(label);

      g.addEventListener("mouseenter", function (e) { showTip(node, e); });
      g.addEventListener("mousemove", function (e) { positionTip(e); });
      g.addEventListener("mouseleave", hideTip);
      g.addEventListener("focus", function () { showTipAtNode(node); });
      g.addEventListener("blur", hideTip);
      gNodes.appendChild(g);
      return node;
    });

    /* particles: two per edge */
    particles = [];
    while (gParticles.firstChild) gParticles.removeChild(gParticles.firstChild);
    edges.forEach(function (edge, ei) {
      for (var i = 0; i < 2; i++) {
        var p = el("circle", { r: 3.2, class: "viz-particle" });
        gParticles.appendChild(p);
        particles.push({
          node: p,
          edge: edge,
          t: (i * 0.5) + (ei * 0.13),
          speed: 0.28 + (ei % 3) * 0.04
        });
      }
    });

    layers[mode] = { viewBox: viewBox };
    drawStatic();
  }

  function drawStatic() {
    particles.forEach(function (p) {
      var x = p.edge.a.x + (p.edge.b.x - p.edge.a.x) * (p.t % 1);
      var y = p.edge.a.y + (p.edge.b.y - p.edge.a.y) * (p.t % 1);
      p.node.setAttribute("cx", x);
      p.node.setAttribute("cy", y);
    });
  }

  /* ---- tooltip ------------------------------------------------- */
  function nodePercent(node) {
    var narrow = narrowQuery.matches;
    var w = narrow ? 500 : 1000;
    var h = narrow ? 640 : 360;
    return { left: (node.x / w) * 100, top: (node.y / h) * 100 };
  }

  function showTip(node, e) {
    if (!tooltip) return;
    tooltip.innerHTML = "";
    var title = document.createElement("strong");
    title.textContent = node.label;
    var desc = document.createElement("span");
    desc.textContent = node.desc;
    tooltip.appendChild(title);
    tooltip.appendChild(desc);
    tooltip.hidden = false;
    positionTip(e);
  }

  function showTipAtNode(node) {
    if (!tooltip) return;
    var pct = nodePercent(node);
    tooltip.innerHTML = "";
    var title = document.createElement("strong");
    title.textContent = node.label;
    var desc = document.createElement("span");
    desc.textContent = node.desc;
    tooltip.appendChild(title);
    tooltip.appendChild(desc);
    tooltip.hidden = false;
    tooltip.style.left = pct.left + "%";
    tooltip.style.top = pct.top + "%";
    tooltip.style.transform = "translate(-50%, -125%)";
  }

  function positionTip(e) {
    if (!tooltip || tooltip.hidden) return;
    var rect = svg.getBoundingClientRect();
    var x = ((e.clientX - rect.left) / rect.width) * 100;
    var y = ((e.clientY - rect.top) / rect.height) * 100;
    tooltip.style.left = x + "%";
    tooltip.style.top = y + "%";
    tooltip.style.transform = "translate(-50%, -130%)";
  }

  function hideTip() {
    if (tooltip) tooltip.hidden = true;
  }

  /* ---- activity log ------------------------------------------- */
  function resetLog() {
    if (!logList) return;
    logList.innerHTML = "";
    logIndex = 0;
    logTimer = 0;
  }

  function pushLog() {
    if (!logList) return;
    var logs = data.hero.modes[activeMode].logs;
    var text = logs[logIndex % logs.length];
    logIndex++;
    var li = document.createElement("li");
    var tag = document.createElement("span");
    tag.className = "viz-log-tag";
    tag.textContent = "SIM";
    var code = document.createElement("span");
    code.className = "viz-log-text";
    code.textContent = text;
    li.appendChild(tag);
    li.appendChild(code);
    logList.appendChild(li);
    while (logList.children.length > 4) logList.removeChild(logList.firstChild);
  }

  /* ---- loop ---------------------------------------------------- */
  function startLoop() {
    if (loopId !== null) return;
    lastTime = performance.now();
    loopId = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (loopId !== null) {
      cancelAnimationFrame(loopId);
      loopId = null;
    }
  }

  function canAnimate() {
    /* Reduced-motion visitors start paused, but a manual "Play" is honoured. */
    return playing && inView && !hidden;
  }

  function loop(now) {
    var dt = now - lastTime;
    lastTime = now;
    if (!canAnimate()) { loopId = null; return; }

    particles.forEach(function (p) {
      p.t += (dt / 1000) * p.speed;
      var t = p.t % 1;
      p.node.setAttribute("cx", p.edge.a.x + (p.edge.b.x - p.edge.a.x) * t);
      p.node.setAttribute("cy", p.edge.a.y + (p.edge.b.y - p.edge.a.y) * t);
      p.node.setAttribute("opacity", (0.25 + 0.75 * Math.sin(t * Math.PI)).toFixed(3));
    });

    logTimer += dt;
    if (logTimer > 1500) {
      logTimer = 0;
      pushLog();
    }
    loopId = requestAnimationFrame(loop);
  }

  function syncPlayButton() {
    if (!playBtn) return;
    playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    playBtn.setAttribute("aria-label", playing ? "Pause visualisation" : "Play visualisation");
    var label = playBtn.querySelector(".viz-play-label");
    if (label) label.textContent = playing ? "Pause" : "Play";
    playBtn.classList.toggle("is-playing", playing);
  }

  function refreshAnimation() {
    if (canAnimate()) { startLoop(); } else { stopLoop(); }
    syncPlayButton();
  }

  /* ---- mode switching ----------------------------------------- */
  function setMode(mode) {
    if (!data.hero.modes[mode]) return;
    activeMode = mode;
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-mode") === mode;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.setAttribute("tabindex", on ? "0" : "-1");
    });
    buildMode(mode);
    resetLog();
    pushLog();
    refreshAnimation();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { setMode(tab.getAttribute("data-mode")); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        setMode(tabs[next].getAttribute("data-mode"));
      }
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      playing = !playing;
      if (playing) { resetLog(); pushLog(); }
      refreshAnimation();
    });
  }

  /* ---- visibility / offscreen --------------------------------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        inView = entry.isIntersecting;
        refreshAnimation();
      });
    }, { threshold: 0.15 });
    io.observe(root);
  }

  document.addEventListener("visibilitychange", function () {
    hidden = document.hidden;
    refreshAnimation();
  });

  var resizeTimer = null;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      buildMode(activeMode);
      resetLog();
      pushLog();
      refreshAnimation();
    }, 180);
  }
  if (narrowQuery.addEventListener) narrowQuery.addEventListener("change", onResize);
  window.addEventListener("resize", onResize);

  /* ---- init ---------------------------------------------------- */
  buildMode(activeMode);
  pushLog();
  syncPlayButton();
  startLoop();
})();
