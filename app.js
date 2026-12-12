(function () {
  "use strict";

  var els = {
    form: document.getElementById("filter-form"),
    search: document.getElementById("search"),
    domain: document.getElementById("domain"),
    mode: document.getElementById("mode"),
    results: document.getElementById("results"),
    count: document.getElementById("count"),
    empty: document.getElementById("empty"),
    error: document.getElementById("error"),
    retry: document.getElementById("retry"),
    emptyReset: document.getElementById("empty-reset")
  };

  var all = [];

  // Escape text before putting it in HTML (prevents injection).
  function esc(s) {
    var d = document.createElement("div");
    d.textContent = String(s);
    return d.innerHTML;
  }

  // Load data. Add ?error=1 to the URL to preview the error state.
  function loadData() {
    if (new URLSearchParams(location.search).get("error") === "1") {
      throw new Error("Simulated error");
    }
    if (!Array.isArray(window.INTERNSHIPS)) {
      throw new Error("Data missing");
    }
    return window.INTERNSHIPS;
  }

  function buildDomainOptions() {
    var domains = Array.from(new Set(all.map(function (i) { return i.domain; }))).sort();
    els.domain.innerHTML = '<option value="all">All domains</option>' +
      domains.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + "</option>"; }).join("");
  }

  function cardHTML(item) {
    var skills = (item.skills || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    return (
      '<article class="card" aria-labelledby="t' + item.id + '">' +
        '<p class="badge">' + esc(item.domain) + "</p>" +
        '<h2 id="t' + item.id + '">' + esc(item.title) + "</h2>" +
        '<p class="company">' + esc(item.company) + "</p>" +
        '<p class="desc">' + esc(item.description) + "</p>" +
        '<ul class="skills" aria-label="Skills">' + skills + "</ul>" +
        '<dl class="meta">' +
          "<div><dt>Mode</dt><dd>" + esc(item.mode) + "</dd></div>" +
          "<div><dt>Location</dt><dd>" + esc(item.location) + "</dd></div>" +
          "<div><dt>Stipend</dt><dd>" + esc(item.stipend) + "</dd></div>" +
          "<div><dt>Duration</dt><dd>" + esc(item.duration) + "</dd></div>" +
        "</dl>" +
        '<button class="btn" type="button" data-id="' + item.id + '" aria-label="Save ' + esc(item.title) + ' at ' + esc(item.company) + '" aria-pressed="false">Save</button>' +
      "</article>"
    );
  }

  function render() {
    var q = els.search.value.trim().toLowerCase();
    var domain = els.domain.value;
    var mode = els.mode.value;

    var filtered = all.filter(function (i) {
      var hay = [i.title, i.company, i.domain, (i.skills || []).join(" ")].join(" ").toLowerCase();
      return (!q || hay.indexOf(q) !== -1) &&
             (domain === "all" || i.domain === domain) &&
             (mode === "all" || i.mode === mode);
    });

    els.results.innerHTML = filtered.map(cardHTML).join("");
    els.empty.hidden = filtered.length !== 0;
    els.results.hidden = filtered.length === 0;
    els.count.textContent = filtered.length + " of " + all.length + " internships shown";
  }

  function showError() {
    els.results.hidden = true;
    els.empty.hidden = true;
    els.error.hidden = false;
    els.count.textContent = "";
    els.form.querySelectorAll("input,select,button").forEach(function (c) { c.disabled = true; });
  }

  function init() {
    try {
      all = loadData();
      els.error.hidden = true;
      els.form.querySelectorAll("input,select,button").forEach(function (c) { c.disabled = false; });
      buildDomainOptions();
      render();
    } catch (e) {
      showError();
    }
  }

  function clearFilters() {
    els.form.reset();
    render();
    els.search.focus();
  }

  // Events
  els.search.addEventListener("input", render);
  els.domain.addEventListener("change", render);
  els.mode.addEventListener("change", render);
  els.form.addEventListener("submit", function (e) { e.preventDefault(); });
  els.form.addEventListener("reset", function () { setTimeout(render, 0); });
  els.emptyReset.addEventListener("click", clearFilters);
  els.retry.addEventListener("click", function () {
    // Remove ?error=1 so retry can succeed
    history.replaceState(null, "", location.pathname);
    init();
  });

  // Save button toggle (keyboard accessible because it's a real <button>)
  els.results.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-id]");
    if (!btn) return;
    var on = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", String(!on));
    btn.textContent = on ? "Save" : "Saved ✓";
  });

  // Keyboard shortcuts: "/" focuses search, Escape clears it
  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (e.key === "/" && tag !== "INPUT" && tag !== "SELECT") {
      e.preventDefault();
      els.search.focus();
    }
    if (e.key === "Escape" && document.activeElement === els.search && els.search.value) {
      els.search.value = "";
      render();
    }
  });

  init();
})();
