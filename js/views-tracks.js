/* GateBase v2 — views-tracks.js: DevSecOps path + Opportunity Radar (pincode-aware) + Live Learning */
window.GH = window.GH || {};

GH.viewState.tracks = GH.viewState.tracks || { tab: "ds" };
GH.tracksTab = function (t) { GH.viewState.tracks.tab = t; GH.refresh(); };

GH.views.tracks = function () {
  var tab = GH.viewState.tracks.tab || "ds";
  var done = GH.progress.dsDone();
  var head =
    '<div class="page-head"><div><h1>Parallel Tracks</h1><p>DevSecOps skills scheduled around GATE, an opportunity radar that respects your pincode, and the live classes worth your evenings.</p></div></div>' +
    '<div class="tabs">' +
    '<button class="tab ' + (tab === "ds" ? "on" : "") + '" onclick="GH.tracksTab(\'ds\')">DevSecOps Path</button>' +
    '<button class="tab ' + (tab === "radar" ? "on" : "") + '" onclick="GH.tracksTab(\'radar\')">Opportunity Radar</button>' +
    '<button class="tab ' + (tab === "live" ? "on" : "") + '" onclick="GH.tracksTab(\'live\')">Live Learning</button></div>';
  if (tab === "radar") return head + GH.radarView();
  if (tab === "live") return head + GH.liveView();
  return head + GH.dsView();
};

/* ---------- DevSecOps path ---------- */
GH.dsView = function () {
  var done = GH.progress.dsDone();
  var html = '<div class="card tight mb14"><div class="row wrap" style="gap:14px">' +
    '<div class="progress-line" style="flex:1;min-width:220px"><div class="bar" style="height:9px"><i style="width:' + (100 * done / GH.DATA.DS_TRACK.length) + '%"></i></div><b style="font-size:13px">' + done + ' / ' + GH.DATA.DS_TRACK.length + '</b></div>' +
    '<span class="chip chip-gray">Hours cap: Sem 1-3 · 6-8 h/wk → Sem 4-5 · 2-4 h/wk → Jan-Feb 2029 · 0 h</span></div></div>' +
    '<div class="callout warn mb14"><span class="c-ic">' + GH.icon("alert", 16) + '</span><div><b>The one rule:</b> the moment a GATE checkpoint is missed, this track drops to maintenance first. Full pause January-February 2029; full resume March 2029 for internship season.</div></div>';

  GH.DATA.DS_TRACK.forEach(function (n) {
    var isDone = !!GH.state.ds[n.id];
    var res = n.resources.map(function (r) {
      return (r.url ? '<a class="res-card" href="' + r.url + '" target="_blank" rel="noopener">' : '<div class="res-card">') +
        '<div class="res-ic">' + GH.icon(r.url ? "external" : "book", 15) + '</div><div class="res-main"><div class="res-name">' + r.name + '</div><div class="res-note">' + r.note + '</div></div>' + (r.url ? GH.icon("external", 14) : "") + (r.url ? '</a>' : '</div>');
    }).join("");
    html += '<div class="card' + (isDone ? '" style="opacity:.75' : "") + '" style="margin-bottom:14px">' +
      '<div class="row" style="align-items:flex-start;gap:14px">' +
      '<div class="step-num' + (isDone ? '" style="background:var(--green-soft);color:var(--green)' : '') + '">' + (isDone ? GH.icon("check", 15) : n.n) + '</div>' +
      '<div style="flex:1;min-width:0"><div class="row wrap" style="justify-content:space-between;gap:8px"><div class="step-title" style="font-size:15px">' + n.title + '</div><span class="chip chip-gray">' + n.phase + '</span></div>' +
      '<p style="font-size:13px;margin-top:5px">' + n.why + '</p></div>' +
      (isDone ? '<span class="chip chip-green">done</span>' : '<button class="btn btn-soft btn-sm" onclick="GH.completeDs(\'' + n.id + '\')">' + GH.icon("check", 14) + 'Mark done</button>') +
      '</div><div class="mt14" style="padding-left:48px">' + res + '</div></div>';
  });
  return html;
};
GH.completeDs = function (id) {
  var n = GH.DATA.DS_TRACK.find(function (x) { return x.id === id; });
  GH.mutate(function (s) { s.ds[id] = GH.todayStr(); });
  GH.bumpActivity(); GH.refresh();
};

/* ---------- Opportunity Radar ---------- */
/* v2.5: the radar hunt lives HERE (module separation) — the AI Coach only
   cross-checks. Fresh finds are organized into typed sections. */
GH.OPP_SECTIONS = [
  { id: "hack", label: "Hackathons", icon: "zap" },
  { id: "intern", label: "Internships", icon: "briefcase" },
  { id: "live", label: "Live sessions & classes", icon: "radio" },
  { id: "prog", label: "Scholarships & programs", icon: "grad" },
  { id: "comp", label: "Competitions", icon: "award" },
  { id: "other", label: "Worth a look", icon: "search" }
];
GH.oppClassOf = function (item) {
  var t = ((item.title || "") + " " + (item.source || "") + " " + (item.q || "")).toLowerCase();
  if (/hackathon|hack-?a-?thon|ideathon|makeathon|buildathon|hack fest/.test(t)) return "hack";
  if (/internship|\bintern\b|interns|trainee|apprentice|trainee program/.test(t)) return "intern";
  if (/scholarship|fellowship|stipend|grant|free program|student program|summer school/.test(t)) return "prog";
  if (/live class|webinar|masterclass|bootcamp|workshop|live session|live talk|fireside|summit|conference|lecture series|ask me anything/.test(t)) return "live";
  if (/competition|contest|challenge|championship|olympiad|quiz/.test(t)) return "comp";
  return "other";
};
GH.oppGrouped = function (items) {
  var out = {};
  (items || []).forEach(function (n) {
    var c = GH.oppClassOf(n);
    out[c] = out[c] || [];
    out[c].push(n);
  });
  return out;
};
GH.WATCH_GROUPS = [
  { label: "Hackathons & competitions", icon: "zap", keys: ["sih", "mlh", "devpost", "spaceapps", "grid"] },
  { label: "Internships & trainee programs", icon: "briefcase", keys: ["engage", "internshala", "amlss"] },
  { label: "Open source & fellowships", icon: "terminal", keys: ["gsoc", "hacktober"] },
  { label: "Communities & networks", icon: "users", keys: ["mlsa", "gdg", "thub", "unstop"] },
  { label: "Practice & ranking", icon: "star", keys: ["cf"] }
];
GH.locBadge = function (loc) {
  if (loc === "online") return '<span class="chip chip-green">' + GH.icon("wifi", 13) + ' Online — granted</span>';
  if (loc === "hyd") return '<span class="chip chip-green">' + GH.icon("pin", 13) + ' Reachable from ' + GH.esc(GH.state.settings.pincode) + '</span>';
  return '<span class="chip chip-amber">Check travel</span>';
};
GH.windowOpen = function (cycle) {
  var m = new Date().getMonth() + 1;
  return m >= cycle[0] && m <= cycle[1];
};

GH.radarView = function () {
  var s = GH.state.settings;
  var sweeping = !!(GH.viewState.ai && GH.viewState.ai.sweeping);

  var html = '<div class="card mb14" style="border-color:var(--green-border)">' +
    '<div class="loc-rule">' + GH.icon("pin", 16) + '<div>Reachability rule — pincode <b>' + GH.esc(s.pincode) + '</b>, ' + GH.esc(s.city) + '. <b>Online = granted.</b> Hyderabad metro = reachable. Everything else gets flagged.</div></div>' +
    '<div class="row wrap mt14" style="gap:10px">' +
    (sweeping
      ? '<button class="btn btn-primary" disabled><span class="btn-ic spin">' + GH.icon("refresh", 16) + '</span>Checking…</button>'
      : '<button class="btn btn-primary" id="radarBtn" onclick="GH.radarSweep()">' + GH.icon("search", 16) + 'Run live check</button>') +
    '<span class="small" id="radarStatus">' + (GH.online() ? "One tap checks hackathons, internships, live sessions and programs — finds land below, organized by type." : "Offline — watchlist windows still auto-check. Go online and run the live check.") + '</span>' +
    '</div></div>';

  /* fresh finds — organized in typed sections (v2.5, moved from the AI module) */
  var fresh = GH.state.newsCache || [];
  if (sweeping) {
    html += '<div class="ai-sweep"><div class="sw-ic"><span class="spin" style="display:inline-flex">' + GH.icon("refresh", 17) + '</span></div>' +
      '<div><b>Radar check in progress…</b><p>Searching hackathons near ' + GH.esc(s.city) + ', internships for CSE students, Microsoft openings and live classes. Results land below, organized by type.</p></div></div>';
  } else if (fresh.length) {
    var grouped = GH.oppGrouped(fresh);
    html += '<div class="section-title">Fresh finds <span class="cnt">' + fresh.length + '</span>' +
      (GH.state.lastFetch ? ' <span class="hint">· fetched ' + new Date(GH.state.lastFetch).toLocaleString("en-IN") + '</span>' : '') + '</div>';
    GH.OPP_SECTIONS.forEach(function (sec) {
      var list = grouped[sec.id];
      if (!list || !list.length) return;
      html += '<div class="opp-sec"><div class="sec-title"><span class="sec-ic">' + GH.icon(sec.icon, 14) + '</span>' + sec.label + ' <span class="cnt">' + list.length + '</span></div>' +
        '<div class="card tight">' + list.map(function (n) {
          return '<div class="news-item"><div class="res-ic" style="border-radius:8px">' + GH.icon(sec.icon, 15) + '</div><div class="news-main"><div class="news-title">' + GH.esc(n.title) + '</div><div class="news-meta">' + GH.esc(n.source || "") + (n.date ? " · " + GH.esc(n.date) : "") + '</div>' +
            '<div class="row mt8" style="gap:8px"><a class="btn btn-ghost btn-sm" href="' + GH.esc(n.link) + '" target="_blank" rel="noopener">Open ' + GH.icon("external", 13) + '</a>' +
            '<a class="btn btn-ghost btn-sm" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(n.title.slice(0, 80)) + '" target="_blank" rel="noopener">' + GH.icon("play", 13) + 'YouTube</a></div></div></div>';
        }).join("") + '</div></div>';
    });
  } else if (GH.online()) {
    html += '<div class="empty" style="margin-top:14px">No live check yet. Tap <b>Run live check</b> — finds appear here organized by type (hackathons, internships, live sessions…).</div>';
  }

  /* watchlist — windows open now, grouped (v2.5, moved from the AI module) */
  var open = GH.DATA.OPPS.filter(function (o) { return GH.windowOpen(o.cycle); });
  if (open.length) {
    html += '<div class="section-title" style="margin-top:26px">Watchlist · windows open now <span class="cnt">' + open.length + '</span></div>';
    GH.WATCH_GROUPS.forEach(function (g) {
      var items = open.filter(function (o) { return g.keys.indexOf(o.key) >= 0; });
      if (!items.length) return;
      html += '<div class="opp-sec"><div class="sec-title"><span class="sec-ic">' + GH.icon(g.icon, 14) + '</span>' + g.label + ' <span class="cnt">' + items.length + '</span></div>' +
        '<div class="card tight">' + items.map(function (o) {
          var st = GH.state.opps[o.key] || {};
          return '<div class="news-item"><div class="res-ic" style="border-radius:8px">' + GH.icon(g.icon, 15) + '</div><div class="news-main"><div class="news-title">' + o.name + '</div><div class="news-meta"><b>' + o.org + '</b> · ' + o.window + '</div>' +
            '<div class="row mt8" style="gap:8px;flex-wrap:wrap">' + GH.locBadge(o.loc) +
            (st.status ? '<span class="chip chip-gray">' + st.status + '</span>' : '') +
            '<a class="btn btn-ghost btn-sm" href="' + o.url + '" target="_blank" rel="noopener">Open ' + GH.icon("external", 13) + '</a></div></div></div>';
        }).join("") + '</div></div>';
    });
  }

  /* launchpad */
  html += '<div class="section-title">Research launchpad — one-click deep searches</div><div class="grid g3">' +
    GH.DATA.LAUNCHPAD.map(function (l) {
      var url = l.kind === "link" ? l.url : "https://www.google.com/search?q=" + encodeURIComponent(l.q);
      return '<a class="card tight row" href="' + url + '" target="_blank" rel="noopener" style="gap:12px"><div class="res-ic">' + GH.icon(l.kind === "link" ? "external" : "search", 16) + '</div><div class="res-name" style="font-size:13.5px">' + l.label + '</div></a>';
    }).join("") + '</div>';

  /* watchlist */
  html += '<div class="section-title">Watchlist — recurring programs, windows auto-checked every visit</div><div class="grid g2">';
  GH.DATA.OPPS.forEach(function (o) {
    var st = GH.state.opps[o.key] || {};
    var open = GH.windowOpen(o.cycle);
    var statusOpts = ["", "exploring", "applied", "selected", "rejected"];
    html += '<div class="opp-card">' +
      '<div class="row" style="align-items:flex-start;justify-content:space-between;gap:8px"><div class="opp-name">' + o.name + '</div>' + GH.locBadge(o.loc) + '</div>' +
      '<div class="opp-meta"><b>' + o.org + '</b> · ' + o.type + ' · ' + o.elig + '</div>' +
      '<div class="opp-meta">' + o.why + '</div>' +
      '<div class="opp-foot">' +
      '<span class="chip ' + (open ? "chip-green" : "chip-gray") + '">' + (open ? "window open now" : "window: " + o.window) + '</span>' +
      '<select class="sel" onchange="GH.setOpp(\'' + o.key + '\',\'status\',this.value)">' + statusOpts.map(function (x) { return '<option value="' + x + '"' + (st.status === x ? " selected" : "") + '>' + (x ? x[0].toUpperCase() + x.slice(1) : "Track status…") + '</option>'; }).join("") + '</select>' +
      (st.status === "applied" || st.status === "selected" ? '<input class="sel" type="date" value="' + GH.esc(st.deadline || "") + '" onchange="GH.setOpp(\'' + o.key + '\',\'deadline\',this.value)" title="Deadline">' : "") +
      '<a class="btn btn-ghost btn-sm" href="' + o.url + '" target="_blank" rel="noopener">Open ' + GH.icon("external", 13) + '</a>' +
      '</div></div>';
  });
  html += '</div>';

  /* custom pipeline */
  html += '<div class="section-title">My pipeline</div>';
  if (GH.state.customOpps.length) {
    html += '<div class="card">' + GH.state.customOpps.map(function (c, i) {
      return '<div class="news-item"><div class="res-ic">' + GH.icon("briefcase", 15) + '</div><div class="news-main"><div class="news-title">' + GH.esc(c.name) + '</div><div class="news-meta">' + GH.esc(c.location || "") + (c.deadline ? " · deadline " + GH.esc(c.deadline) : "") + (c.notes ? " · " + GH.esc(c.notes) : "") + '</div>' +
        (c.link ? '<a class="btn btn-ghost btn-sm mt8" style="margin-top:8px" href="' + GH.esc(c.link) + '" target="_blank" rel="noopener">Open ' + GH.icon("external", 13) + '</a>' : "") + '</div>' +
        '<button class="btn-icon" onclick="GH.removeOpp(' + i + ')" title="Remove">' + GH.icon("trash", 16) + '</button></div>';
    }).join("") + '</div>';
  } else {
    html += '<div class="empty">Nothing tracked yet. Use the launchpad to research, then add what you find — or tell the AI Coach: \u201Cadd hackathon X, deadline March 15\u201D.</div>';
  }
  html += '<div class="mt14"><button class="btn btn-ghost" onclick="GH.addOppForm()">' + GH.icon("plus", 15) + 'Add opportunity</button></div>';
  return html;
};

GH.setOpp = function (key, field, value) { GH.mutate(function (s) { s.opps[key] = s.opps[key] || {}; if (value) s.opps[key][field] = value; else delete s.opps[key][field]; }); };
GH.removeOpp = function (i) { GH.mutate(function (s) { s.customOpps.splice(i, 1); }); GH.refresh(); };
GH.addOppForm = function () {
  GH.modal("Add opportunity",
    '<div class="field"><label>Name</label><input id="oppName" placeholder="e.g. HackTheMachine 2027"></div>' +
    '<div class="field"><label>Link</label><input id="oppLink" placeholder="https://…"></div>' +
    '<div class="row" style="gap:12px"><div class="field" style="flex:1"><label>Deadline</label><input id="oppDate" type="date"></div>' +
    '<div class="field" style="flex:1"><label>Location</label><input id="oppLoc" placeholder="Online / Hyderabad / …"></div></div>' +
    '<div class="field"><label>Notes</label><input id="oppNotes" placeholder="team, prize, requirements…"></div>',
    '<button class="btn btn-ghost" onclick="GH.closeModal()">Cancel</button><button class="btn btn-primary" onclick="GH.addOppSave()">Save</button>');
};
GH.addOppSave = function () {
  var name = document.getElementById("oppName").value.trim();
  if (!name) return;
  GH.mutate(function (s) {
    s.customOpps.push({ name: name, link: document.getElementById("oppLink").value.trim(), deadline: document.getElementById("oppDate").value, location: document.getElementById("oppLoc").value.trim(), notes: document.getElementById("oppNotes").value.trim() });
  });
  GH.bumpActivity(); GH.closeModal(); GH.refresh();
};

/* live radar sweep (needs internet) — v2.5: runs and renders HERE in the Radar
   tab. The coach gets a logged summary it can cross-check; never a corner popup. */
GH.radarSweep = function () {
  if (!GH.online()) { GH.toast("You're offline — the live check needs internet. Watchlist windows are still checked on every visit."); return; }
  GH.viewState.ai = GH.viewState.ai || {};
  GH.viewState.ai.sweeping = true;
  GH.viewState.tracks = GH.viewState.tracks || {};
  GH.viewState.tracks.tab = "radar";
  if (GH.currentView === "tracks") GH.refresh();
  else GH.go("tracks");
  var queries = ["hackathon Hyderabad students", "internship engineering students India CSE", "Microsoft internship India students", "live webinar masterclass students free"];
  GH.fetchNewsBatch(queries, function (items) {
    GH.mutate(function (s) { s.newsCache = items; s.lastFetch = Date.now(); });
    GH.viewState.ai.sweeping = false;
    GH.refresh();
    GH.chat.bot(GH.aiRadarSummary(items));
    if (GH.currentView !== "tracks") GH.toast("Radar check done — " + items.length + " finds, organized in the Radar tab", true);
  });
};

/* news fetching (shared with Updates) — CORS-friendly proxies, no keys */
GH.fetchNewsBatch = function (queries, cb) {
  var all = [], done = 0;
  queries.forEach(function (q) {
    GH.fetchFeed(q, function (items) {
      all = all.concat(items.map(function (it) { it.q = q; return it; }));
      done++;
      if (done === queries.length) {
        var seen = {}, uniq = [];
        all.forEach(function (it) { var k = (it.title || "").slice(0, 60); if (!seen[k]) { seen[k] = 1; uniq.push(it); } });
        uniq.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        cb(uniq.slice(0, 18));
      }
    });
  });
};
GH.fetchFeed = function (query, cb) {
  var feed = "https://news.google.com/rss/search?q=" + encodeURIComponent(query) + "&hl=en-IN&gl=IN&ceid=IN:en";
  var attempts = [
    { url: "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(feed), type: "json" },
    { url: "https://api.allorigins.win/raw?url=" + encodeURIComponent(feed), type: "xml" }
  ];
  var tryN = function (i) {
    if (i >= attempts.length) { cb([]); return; }
    var a = attempts[i];
    var ctrl = new AbortController(), t = setTimeout(function () { ctrl.abort(); }, 7000);
    fetch(a.url, { signal: ctrl.signal }).then(function (r) { return r.text(); }).then(function (txt) {
      clearTimeout(t);
      var items = [];
      if (a.type === "xml") {
        try {
          var doc = new DOMParser().parseFromString(txt, "text/xml");
          var nodes = doc.querySelectorAll("item");
          nodes.forEach(function (n, idx) {
            if (idx > 6) return;
            var title = (n.querySelector("title") || {}).textContent || "";
            var link = (n.querySelector("link") || {}).textContent || "";
            var pub = (n.querySelector("pubDate") || {}).textContent || "";
            var src = (n.querySelector("source") || {}).textContent || "";
            if (title && link) items.push({ title: title, link: link, date: pub ? pub.slice(5, 16) : "", source: src, ts: pub ? new Date(pub).getTime() : 0 });
          });
        } catch (e) {}
      } else {
        try {
          var j = JSON.parse(txt);
          (j.items || []).slice(0, 6).forEach(function (it) {
            if (it.title && it.link) items.push({ title: it.title, link: it.link, date: it.pubDate ? String(it.pubDate).slice(5, 16) : "", source: (j.feed && j.feed.title) || "", ts: it.pubDate ? new Date(it.pubDate).getTime() : 0 });
          });
        } catch (e) {}
      }
      cb(items);
    }).catch(function () { clearTimeout(t); tryN(i + 1); });
  };
  tryN(0);
};

/* coach summary after a sweep — cross-check hook (v2.5: kept for the coach log) */
GH.aiRadarSummary = function (items) {
  if (!items.length) return "Radar check done — nothing fresh surfaced this time. The watchlist windows in the Radar tab are still your best guide, and the launchpad there goes deeper.";
  var g = GH.oppGrouped(items);
  var parts = GH.OPP_SECTIONS.filter(function (s) { return g[s.id] && g[s.id].length; })
    .map(function (s) { return g[s.id].length + " " + s.label.toLowerCase(); });
  return "Radar check done — **" + items.length + " fresh finds**, organized into sections in the Radar tab: " + parts.join(" · ") + ".\n\nRule: online = granted, Hyderabad = reachable from " + GH.state.settings.pincode + ". Open anything that fits; skip the rest. Want me to cross-check one? Ask here — or use the Radar tab's launchpad for a deeper search.";
};

/* ---------- Live Learning ---------- */
GH.liveView = function () {
  var cats = { "Founders": "var(--accent)", "AI": "var(--c-cyan)", "Tech": "var(--c-violet)", "University": "var(--c-amber)", "Local · in person": "var(--green)" };
  var html = '<div class="callout mb14"><span class="c-ic">' + GH.icon("radio", 16) + '</span><div><b>Why this list:</b> founders and senior engineers teaching live beats recorded content for motivation and networking — and every entry is either free or in-person near ' + GH.esc(GH.state.settings.city) + '. Most need internet; check schedules when online.</div></div><div class="grid g2">';
  GH.DATA.LIVE.forEach(function (l) {
    html += '<div class="card"><div class="row" style="justify-content:space-between;gap:8px"><div class="res-ic" style="width:40px;height:40px">' + GH.icon("radio", 18) + '</div>' +
      (l.loc === "hyd" ? '<span class="chip chip-green">' + GH.icon("pin", 12) + ' in person · Hyderabad</span>' : '<span class="chip chip-gray">online</span>') + '</div>' +
      '<h3 style="margin:12px 0 4px;font-size:14.5px">' + l.name + '</h3>' +
      '<div class="chip-row mt8" style="margin:8px 0"><span class="chip" style="background:color-mix(in srgb,' + (cats[l.cat] || "var(--accent)") + ' 10%,transparent);color:' + (cats[l.cat] || "var(--accent)") + '">' + l.cat + '</span></div>' +
      '<p style="font-size:12.9px">' + l.why + '</p>' +
      '<a class="btn btn-ghost btn-sm mt14" style="margin-top:12px" href="' + l.url + '" target="_blank" rel="noopener">Open ' + GH.icon("external", 13) + '</a></div>';
  });
  return html + '</div>';
};
