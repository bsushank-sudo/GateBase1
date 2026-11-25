/* GateBase v2 — views-progress.js: self analytics + AI check-in history + updates module */
window.GH = window.GH || {};

/* ================= PROGRESS ================= */
GH.views.progress = function () {
  var pr = GH.progress, t = pr.topics(), q = pr.quiz(), p = pr.pyq();
  var streak = pr.streak(), ready = pr.readiness();

  /* heatmap: last 56 days */
  var cells = "", maxA = 1;
  var days = [];
  for (var i = 55; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
  days.forEach(function (d) { maxA = Math.max(maxA, GH.state.activity[d.toISOString().slice(0, 10)] || 0); });
  days.forEach(function (d) {
    var v = GH.state.activity[d.toISOString().slice(0, 10)] || 0;
    var lvl = v === 0 ? "" : v / maxA > 0.66 ? "l4" : v / maxA > 0.4 ? "l3" : v / maxA > 0.15 ? "l2" : "l1";
    cells += '<i class="' + lvl + '" title="' + d.toISOString().slice(0, 10) + ': ' + v + ' actions"></i>';
  });

  var html =
    '<div class="page-head"><div><h1>My Progress</h1><p>You don\u2019t fill forms here. Tell the AI Coach what you finished — in plain English — and everything below updates itself.</p></div>' +
    '<button class="btn btn-primary" onclick="GH.chat.go(true)">' + GH.icon("chat", 16) + 'Check in with AI Coach</button></div>' +

    '<div class="card mb14"><div class="row wrap" style="gap:26px;justify-content:space-between">' +
    '<div class="ring-wrap"><div style="position:relative;width:86px;height:86px">' + GH.ring(ready, 86, 8) + '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px">' + ready + '%</div></div><div class="r-lbl">Overall readiness</div></div>' +
    GH.ringWrap(100 * pr.roadmapDone() / GH.DATA.ROADMAP.length, "Roadmap steps", pr.roadmapDone() + "/" + GH.DATA.ROADMAP.length) +
    GH.ringWrap(100 * t.done / t.total, "Syllabus topics", t.done + "/" + t.total) +
    GH.ringWrap(100 * p.attemptedYears / 11, "PYQ papers", p.attemptedYears + "/11") +
    GH.ringWrap(100 * pr.dsDone() / GH.DATA.DS_TRACK.length, "DevSecOps nodes", pr.dsDone() + "/" + GH.DATA.DS_TRACK.length) +
    GH.ringWrap(q.overall == null ? 0 : q.overall, "Quiz accuracy", q.overall == null ? "—" : q.overall + "%") +
    '</div></div>' +

    '<div class="grid g2"><div class="card"><div class="card-head"><h2>Consistency</h2><span class="chip ' + (streak ? "chip-green" : "chip-gray") + '">' + GH.icon("flame", 13) + " " + streak + '-day streak</span></div>' +
    '<div class="heat">' + cells + '</div>' +
    '<p class="hint mt14" style="margin-top:12px">Last 8 weeks. A cell lights up whenever you complete a step, log a paper, pass a quiz or check in with the coach.</p></div>' +

    '<div class="card"><div class="card-head"><h2>Numbers that matter</h2></div>' +
    '<div class="ms"><div class="ms-date" style="width:130px">Quiz sessions</div><div class="ms-body"><div class="ms-label">' + q.count + ' sessions · ' + q.totalQ + ' questions</div></div></div>' +
    '<div class="ms"><div class="ms-date" style="width:130px">PYQ attempts</div><div class="ms-body"><div class="ms-label">' + p.attempts + ' logged' + (p.avg != null ? ' · avg ' + p.avg + '/100' : '') + (p.best != null ? ' · best ' + p.best : '') + '</div></div></div>' +
    '<div class="ms"><div class="ms-date" style="width:130px">Topics</div><div class="ms-body"><div class="ms-label">' + t.done + ' done · ' + t.mastered + ' mastered · ' + t.learning + ' in progress</div></div></div>' +
    '<div class="ms"><div class="ms-date" style="width:130px">Opportunities</div><div class="ms-body"><div class="ms-label">' + Object.keys(GH.state.opps).length + ' tracked in radar · ' + GH.state.customOpps.length + ' in pipeline</div></div></div>' +
    '</div></div>';

  /* weakest subjects from quizzes */
  if (q.bySubject.length) {
    html += '<div class="section-title">Accuracy by subject — weakest first</div><div class="card">' +
      q.bySubject.map(function (r) { return GH.barRow('<span>' + r.name.split(" ").slice(0, 2).join(" ") + '</span>', r.acc, r.acc + "%"); }).join("") +
      (q.bySubject[0] && q.bySubject[0].acc < 60 ? '<div class="callout warn mt14" style="margin-top:14px"><span class="c-ic">' + GH.icon("target", 15) + '</span><div><b>Focus next:</b> ' + q.bySubject[0].name + ' is your weakest (' + q.bySubject[0].acc + '%). One learning session on it today keeps the graph honest.</div></div>' : "") +
      '</div>';
  }

  /* check-in history */
  html += '<div class="section-title">Check-in history</div>';
  var hist = GH.state.checkins.slice(-10).reverse();
  html += hist.length ? '<div class="card">' + hist.map(function (c) {
    return '<div class="news-item"><div class="res-ic">' + GH.icon("chat", 15) + '</div><div class="news-main"><div class="news-meta">' + c.date + '</div><div class="news-title" style="font-weight:550">\u201C' + GH.esc(c.text) + '\u201D</div>' +
      (c.changes && c.changes.length ? '<div class="chip-row mt8" style="margin-top:8px">' + c.changes.map(function (ch) { return '<span class="chip chip-green">' + GH.icon("check", 12) + " " + GH.esc(ch) + '</span>'; }).join("") + '</div>' : "") + '</div></div>';
  }).join("") + '</div>' : '<div class="empty">Your first check-in will appear here. Tell the coach what you studied today — \u201Cfinished pointers in C\u201D is enough.</div>';

  /* data controls */
  html += '<div class="section-title">Your data</div><div class="card"><p style="font-size:13.5px">Everything lives in this browser only. Export a backup before clearing browser data or moving devices; import restores it in one click.</p>' +
    '<div class="row wrap mt14" style="margin-top:14px">' +
    '<button class="btn btn-ghost" onclick="GH.exportData()">' + GH.icon("download", 15) + 'Export backup</button>' +
    '<button class="btn btn-ghost" onclick="document.getElementById(\'importFile\').click()">' + GH.icon("upload", 15) + 'Import backup</button>' +
    '<button class="btn btn-danger" onclick="GH.resetData()">' + GH.icon("trash", 15) + 'Reset everything</button>' +
    '<input type="file" id="importFile" accept="application/json" style="display:none" onchange="GH.importData(this)">' +
    '</div></div>';
  return html;
};

/* ================= UPDATES ================= */
GH.viewState.updates = GH.viewState.updates || {};
GH.views.updates = function () {
  var ex = GH.DATA.EXAMS;
  var d29 = GH.daysTo(ex.primary.date), d30 = GH.daysTo(ex.backup.date);

  var html =
    '<div class="page-head"><div><h1>Updates</h1><p>GATE schedule, syllabus and ecosystem news — each with an article or YouTube link. Fresh when online, cached when offline.</p></div></div>' +

    '<div class="card mb14"><div class="row wrap" style="justify-content:space-between;gap:12px">' +
    '<div><b style="font-size:15px">GATE 2029 — expected schedule</b><p style="font-size:13px;margin-top:4px">' + ex.primary.expected + '</p></div>' +
    '<div class="row" style="gap:18px"><div class="pyq-stat"><b>' + d29 + '</b><span>days to go</span></div><div class="pyq-stat"><b>' + d30 + '</b><span>to GATE 2030</span></div></div></div>' +
    '<div class="divider" style="margin:14px 0"></div>' +
    '<div class="row wrap" style="justify-content:space-between;gap:12px">' +
    '<div class="small">' + (GH.online() ? "You're online — fetch the latest now." : "You're offline — showing the last cached sweep. Connect and fetch for fresh results.") + (GH.state.lastFetch ? ' Last fetched: ' + new Date(GH.state.lastFetch).toLocaleString("en-IN") + "." : "") + '</div>' +
    '<button class="btn btn-primary" onclick="GH.updatesFetch(this)">' + GH.icon("refresh", 15) + 'Fetch latest updates</button></div></div>';

  /* news */
  if (GH.state.newsCache.length) {
    html += '<div class="section-title">Latest — every item links out</div><div class="card">' + GH.state.newsCache.map(function (n) {
      return '<div class="news-item"><div class="res-ic" style="border-radius:9px">' + GH.icon("bell", 15) + '</div><div class="news-main"><div class="news-title">' + GH.esc(n.title) + '</div><div class="news-meta">' + GH.esc(n.source || "") + (n.date ? " · " + GH.esc(n.date) : "") + '</div>' +
        '<div class="row mt8" style="gap:8px"><a class="btn btn-ghost btn-sm" style="margin-top:8px" href="' + GH.esc(n.link) + '" target="_blank" rel="noopener">Read article ' + GH.icon("external", 13) + '</a>' +
        '<a class="btn btn-ghost btn-sm" style="margin-top:8px" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(n.title.slice(0, 80)) + '" target="_blank" rel="noopener">' + GH.icon("play", 13) + 'Watch on YouTube</a></div></div></div>';
    }).join("") + '</div>';
  } else {
    html += '<div class="empty mt14">No updates fetched yet. When online, hit \u201CFetch latest updates\u201D — results stay cached for offline reading.</div>';
  }

  /* timeline */
  html += '<div class="section-title">Schedule watch — what happens when</div><div class="card">' +
    GH.DATA.UPDATES_TIMELINE.map(function (u) {
      return '<div class="ms"><div class="ms-date" style="width:110px">' + u.when + '</div><div class="ms-body"><div class="ms-label">' + u.what + '</div><div class="ms-pass">Check: ' + u.check + '</div></div></div>';
    }).join("") + '</div>';

  /* official portals */
  html += '<div class="section-title">Official portals — verify everything at the source</div><div class="grid g3">' +
    GH.DATA.OFFICIAL_WATCH.map(function (o) {
      return '<a class="card tight" href="' + o.url + '" target="_blank" rel="noopener"><div class="row" style="align-items:flex-start"><div class="res-ic">' + GH.icon("external", 16) + '</div><div><div class="res-name" style="font-size:13px">' + o.name + '</div><div class="res-note" style="margin-top:4px">' + o.note + '</div></div></div></a>';
    }).join("") + '</div>' +

    '<div class="section-title">Syllabus-change watch</div><div class="callout"><span class="c-ic">' + GH.icon("info", 16) + '</span><div>The GATE CSE syllabus has been stable since the 2021 pattern change — but verify against the official brochure when it drops in <b>August 2028</b>. This app\u2019s Syllabus module matches the current official structure; any change announced for 2029 will surface in a news sweep within days, and the official word will be at the GATE 2029 portal.</div></div>';
  return html;
};

GH.updatesFetch = function (btn) {
  if (!GH.online()) { alert("You're offline — connect to the internet first, then fetch. Cached updates remain visible."); return; }
  if (btn) { btn.disabled = true; btn.innerHTML = GH.icon("refresh", 15) + "Fetching…"; }
  GH.fetchNewsBatch(GH.DATA.NEWS_QUERIES.map(function (n) { return n.q; }), function (items) {
    GH.mutate(function (s) { s.newsCache = items; s.lastFetch = Date.now(); });
    GH.refresh();
    GH.chat.bot("Update sweep done — **" + items.length + " items** from around the GATE ecosystem.\n\nEach one links to its article and a YouTube search. The big dates you can\u2019t miss: brochure **Aug 2028**, registration **Sep 2028**, exam **early Feb 2029**.");
    GH.toast("Update sweep done — " + items.length + " items with article + YouTube links", true);
  });
};
