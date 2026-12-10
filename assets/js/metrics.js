/* ============================================================
   LIVE NPM METRICS
   Fetches public download + version data from npm's free APIs.
   Falls back to the dated snapshot in data.js on failure, rate
   limits, CORS issues or offline use. Downloads are never
   presented as unique users. No tracking, no keys.
   ============================================================ */
(function () {
  "use strict";

  var CACHE_KEY = "ms_portfolio_npm_v1";
  var CACHE_TTL = 30 * 60 * 1000; // 30 minutes
  var TIMEOUT = 6000;

  function data() {
    return window.PORTFOLIO_DATA;
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.time || !parsed.results) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function writeCache(payload) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch (e) {
      /* storage unavailable */
    }
  }

  function fetchJson(url) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, TIMEOUT);
    return fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .finally(function () { clearTimeout(timer); });
  }

  function setText(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.textContent = value;
  }

  function fmt(n) {
    return Number(n).toLocaleString("en-US");
  }

  /* mode: "live" | "partial" | "snapshot" — drives the label only. */
  function apply(results, mode) {
    var total = 0;

    (data().packages || []).forEach(function (pkg) {
      var found = results[pkg.name] || {};
      var downloads = typeof found.downloads === "number" ? found.downloads : pkg.snapshot;
      var version = found.version || pkg.version;
      total += downloads;
      setText('[data-metric="downloads"][data-pkg="' + pkg.name + '"]', fmt(downloads));
      setText('[data-metric="version"][data-pkg="' + pkg.name + '"]', "v" + version);
    });

    setText('[data-metric="combined"]', fmt(total));

    var label;
    if (mode === "live") {
      label = "Live npm data · weekly downloads";
    } else if (mode === "partial") {
      label = "Partial live data · some values are snapshots";
    } else {
      label = "Snapshot · " + data().combinedSnapshot.asOf;
    }
    setText('[data-metric="source"]', label);

    var wrap = document.querySelector('[data-metric="combined-wrap"]');
    if (wrap) wrap.setAttribute("data-source", mode === "live" ? "live" : "snapshot");
  }

  function fromSnapshot() {
    apply({}, "snapshot");
  }

  function run() {
    if (!data()) return;

    var cached = readCache();
    if (cached && Date.now() - cached.time < CACHE_TTL) {
      apply(cached.results, cached.mode === "live" ? "live" : "partial");
      return;
    }

    var pkgList = data().packages || [];
    var results = {};

    var downloadsReq = pkgList.map(function (pkg) {
      return fetchJson("https://api.npmjs.org/downloads/point/last-week/" + pkg.name)
        .then(function (json) {
          if (json && typeof json.downloads === "number") {
            results[pkg.name] = results[pkg.name] || {};
            results[pkg.name].downloads = json.downloads;
          }
        })
        .catch(function () { /* fall back to snapshot for this package */ });
    });

    var versionsReq = pkgList.map(function (pkg) {
      return fetchJson("https://registry.npmjs.org/" + pkg.name + "/latest")
        .then(function (json) {
          if (json && json.version) {
            results[pkg.name] = results[pkg.name] || {};
            results[pkg.name].version = json.version;
          }
        })
        .catch(function () { /* keep snapshot version */ });
    });

    Promise.all(downloadsReq.concat(versionsReq))
      .then(function () {
        var covered = pkgList.filter(function (pkg) {
          return results[pkg.name] && typeof results[pkg.name].downloads === "number";
        }).length;

        if (covered === 0) {
          fromSnapshot();
          return;
        }

        var mode = covered === pkgList.length ? "live" : "partial";
        apply(results, mode);
        writeCache({ time: Date.now(), results: results, mode: mode });
      })
      .catch(function () {
        fromSnapshot();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
