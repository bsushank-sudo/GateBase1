/* GateBase v2.3 — views-route500.js: The 500 Route module
   Two datasets, one route: Simulated (36-agent stress test) + Organic
   (real sub-500 aspirants collected from GATE communities). */
window.GH = window.GH || {};

GH.viewState.route500 = GH.viewState.route500 || { tab: "sim", filter: "all" };
GH.route500Tab = function (t) { GH.viewState.route500.tab = t; GH.refresh(); };
GH.route500Filter = function (f) { GH.viewState.route500.filter = f; GH.refresh(); };

GH.views.route500 = function () {
  var vs = GH.viewState.route500 || {};
  var tab = vs.tab || "sim";

  var head =
    '<div class="page-head"><div><h1>The 500 Route</h1>' +
    '<p>Two datasets, one destination: a 36-agent, 863-day simulation, plus ten real aspirants who actually finished under the line — from r/GATEtard, Quora, GATE Overflow and topper interviews.</p></div>' +
    '<span class="chip chip-accent">Sim + real toppers</span></div>' +
    '<div class="tabs">' +
    '<button class="tab ' + (tab === "sim" ? "on" : "") + '" onclick="GH.route500Tab(\'sim\')">Simulated Data</button>' +
    '<button class="tab ' + (tab === "organic" ? "on" : "") + '" onclick="GH.route500Tab(\'organic\')">Organic Data — Real People</button></div>';

  if (tab === "organic") return head + GH.route500Organic();
  return head + GH.route500Sim();
};

/* ================= SECTION 1: SIMULATED DATA ================= */
GH.route500Sim = function () {
  var s = GH.DATA.ROUTE500.sim;

  /* which phase is active today? */
  var today = new Date();
  var active = null, past = 0;
  GH.DATA.ROUTE500.phases.forEach(function (p) {
    if (new Date(p.iso) <= today) { active = p; past++; }
  });
  var gate29 = new Date("2029-02-11");
  var postGate = today > gate29;

  var hero =
    '<div class="grid g4">' +
    '<div class="card stat"><div class="lbl">Crossed rank 500 in 2029</div><div class="num">' + s.winners + '<small> of ' + s.agents + '</small></div><div class="sub">+' + s.conversions + ' more in GATE 2030</div></div>' +
    '<div class="card stat"><div class="lbl">Winner study hours</div><div class="num">' + s.winnerHours + '<small> h</small></div><div class="sub">vs ' + s.fieldHours + ' h for the 25 who missed</div></div>' +
    '<div class="card stat"><div class="lbl">Winner consistency</div><div class="num">' + s.winnerCons + '</div><div class="sub">vs ' + s.fieldCons + ' — the floor is ~88%</div></div>' +
    '<div class="card stat"><div class="lbl">The line itself</div><div class="num">' + s.rankLineMarks + '<small> marks</small></div><div class="sub">≈ rank 500 of ' + s.candidates + ' candidates</div></div>' +
    '</div>' +
    '<div class="callout mt14"><span class="c-ic">' + GH.icon("zap", 16) + '</span><div><b>The one-line verdict:</b> hours win (+0.96), but only when spread over 90%+ of the days; the app saves nobody who games it; and every winner still had a life — ' + s.winnerEnt + ' of deliberate fun. The route below is what the eleven actually did. Every pattern is cross-checked against ten real toppers in the <b>Organic</b> tab.</div></div>';

  /* what separated winners */
  var sep =
    '<div class="section-title">What separated the eleven</div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th>Behavior</th><th>Winners</th><th>Field</th><th>What the gap means</th></tr>';
  GH.DATA.ROUTE500.separator.forEach(function (r) {
    sep += '<tr><td><b>' + r[0] + '</b></td><td class="win-cell">' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>';
  });
  sep += '</table></div>';

  /* the route */
  var route =
    '<div class="section-title">The route — five phases, hour loads from the winners</div>' +
    '<div class="grid g2">';
  GH.DATA.ROUTE500.phases.forEach(function (p, i) {
    var isActive = !postGate && active && active.id === p.id;
    var isPast = past > i + (isActive ? 1 : 0);
    route += '<div class="card' + (isActive ? '" style="border-color:var(--accent-border);box-shadow:0 0 0 3px var(--accent-soft)' : '') + '">' +
      '<div class="card-head"><h2>' + p.name + '</h2>' +
      (isActive ? '<span class="chip chip-accent">you are here</span>' : (isPast ? '<span class="chip chip-green">done window</span>' : '<span class="chip chip-gray">upcoming</span>')) + '</div>' +
      '<div class="small" style="font-weight:700;color:var(--text)">' + p.window + ' · ' + p.load + '</div>' +
      '<p style="margin-top:6px;font-size:13.3px">' + p.focus + '</p>' +
      '<div class="mt8"><span class="chip chip-accent">Exit: ' + p.exit + '</span></div></div>';
  });
  route += '</div>' +
    '<p class="hint" style="margin-top:10px">Loads are averages across all calendar days — including exams, festivals and sick days. A semester weekday runs 2.5–3 h, weekends and breaks 4–5 h.</p>';

  /* non-negotiables */
  var rules =
    '<div class="section-title">The six non-negotiables</div><div class="grid g3">';
  GH.DATA.ROUTE500.rules.forEach(function (r) {
    rules += '<div class="card tight"><div class="row" style="justify-content:space-between"><span class="chip chip-accent">Rule ' + r.n + '</span></div>' +
      '<h3 style="margin:10px 0 5px">' + r.title + '</h3>' +
      '<p style="font-size:12.9px">' + r.body + '</p>' +
      '<div class="callout mt8" style="padding:9px 12px;font-size:12.3px"><span class="c-ic">' + GH.icon("chart", 14) + '</span><div>' + r.data + '</div></div></div>';
  });
  rules += '</div>';

  /* deadly patterns */
  var kill =
    '<div class="section-title">The seven deadly patterns — and what they cost</div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th>Pattern</th><th>Body<br>count</th><th>Where they finished</th><th>Autopsy</th></tr>';
  GH.DATA.ROUTE500.killers.forEach(function (k) {
    kill += '<tr><td><b>' + k.name + '</b></td><td style="text-align:center"><b>' + k.kills + '</b></td><td class="kill-cell">' + k.fate + '</td><td>' + k.why + '</td></tr>';
  });
  kill += '</table></div>';

  /* protocols */
  var prot =
    '<div class="section-title">When life attacks the plan</div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th style="width:150px">Attack</th><th>Protocol</th><th style="width:34%">Backed by</th></tr>';
  GH.DATA.ROUTE500.protocols.forEach(function (p) {
    prot += '<tr><td><b>' + p.attack + '</b></td><td>' + p.rule + '</td><td>' + p.backed + '</td></tr>';
  });
  prot += '</table></div>';

  /* 2030 net */
  var n = GH.DATA.ROUTE500.net2030;
  var net =
    '<div class="section-title">The 2030 safety net</div>' +
    '<div class="grid g2"><div class="card tight">' +
    '<div class="card-head"><h2>If 2029 lands short</h2><span class="chip chip-gray">' + n.crossed + ' of ' + n.tried + ' converted</span></div>' +
    '<p style="font-size:13.3px">' + n.rate + ' of retakers crossed in 2030 — all from ' + n.band + ', all with a <b>named</b>, fixable defect (exam skill, one subject, health). Volume misses did not convert. Decide by April 2029.</p>' +
    '<div class="callout warn mt8" style="padding:10px 13px;font-size:12.6px"><span class="c-ic">' + GH.icon("alert", 15) + '</span><div>' + n.heartbreak + '</div></div>' +
    '</div><div class="card tight">' +
    '<div class="card-head"><h2>Who converted</h2></div>' +
    n.conversions.map(function (c) {
      return '<div class="ms"><div class="ms-date" style="width:64px">' + c[1] + '</div><div class="ms-body"><div class="ms-label">' + c[0] + '</div><div class="ms-pass">' + c[2] + ' in 2030 — ' + c[3] + '</div></div><span class="chip chip-green">→ ' + c[2] + '</span></div>';
    }).join("") +
    '</div></div>';

  /* cross-link footer for sim tab */
  var foot =
    '<div class="card mt14" style="border-color:var(--accent-border)">' +
    '<div class="card-head"><h2>Start the route now</h2></div>' +
    '<div class="row wrap" style="gap:12px">' +
    '<button class="btn btn-primary" onclick="GH.go(\'roadmap\')">' + GH.icon("map", 15) + 'Open Step 1 in the Roadmap</button>' +
    '<button class="btn btn-soft" onclick="GH.go(\'pyq\');GH.viewState.pyq={tab:\'practice\'};GH.refresh();">' + GH.icon("play", 15) + 'Wire the quiz gate — test a topic</button>' +
    '<button class="btn btn-soft" onclick="GH.route500Tab(\'organic\')">' + GH.icon("users", 15) + 'See how real people did it</button>' +
    '</div>' +
    '<p class="hint" style="margin-top:12px">Honesty note: this tab comes from a calibrated simulation (36 agents × 863 days, seeded and reproducible), not a crystal ball. The full 20-page autopsy ships as <b>GateBase_500_Route_Stress_Test_Report.pdf</b> in the app ZIP. Patterns are the payload; exact numbers are informed estimates. The <b>Organic</b> tab holds the real-world receipts.</p>' +
    '</div>';

  return hero + sep + route + rules + kill + prot + net + foot;
};

/* ================= SECTION 2: ORGANIC DATA — REAL PEOPLE ================= */
GH.route500Organic = function () {
  var o = GH.DATA.ROUTE500.organic;
  var filter = GH.viewState.route500.filter || "all";
  var html = "";

  /* intro */
  html += '<div class="card mb14">' +
    '<div class="card-head"><h2>What this section is</h2><span class="chip chip-green">10 real stories · 4 platforms</span></div>' +
    '<p style="font-size:13.4px">' + o.intro.what + '</p>' +
    '<div class="og-meta" style="margin-top:10px"><span><b>Collected from:</b> ' + o.intro.where + '</span></div>' +
    '<div class="og-meta"><span><b>Method:</b> ' + o.intro.method + '</span></div>' +
    '</div>';

  /* the 5-month bridge */
  html += '<div class="section-title">' + o.bridge.title + '</div>' +
    '<div class="grid g2">' +
    '<div class="card tight"><div class="card-head"><h2>' + o.bridge.simSide.h + '</h2><span class="chip chip-gray">36 agents</span></div>' +
    '<p style="font-size:13px">' + o.bridge.simSide.body + '</p></div>' +
    '<div class="card tight" style="border-color:var(--accent-border)"><div class="card-head"><h2>' + o.bridge.realSide.h + '</h2><span class="chip chip-accent">real people</span></div>' +
    '<p style="font-size:13px">' + o.bridge.realSide.body + '</p></div>' +
    '</div>' +
    '<div class="callout mt14"><span class="c-ic">' + GH.icon("zap", 16) + '</span><div><b>Resolution:</b> ' + o.bridge.verdict + '</div></div>';

  /* filter chips */
  html += '<div class="section-title">The topper files<span class="cnt">' + o.stories.length + '</span></div>' +
    '<div class="chip-row" style="margin-bottom:14px">' +
    o.intro.contexts.map(function (c) {
      return '<button class="chip ' + (filter === c[0] ? "chip-accent" : "chip-gray") + '" style="cursor:pointer;border:none;font-family:inherit" onclick="GH.route500Filter(\'' + c[0] + '\')">' + c[1] + '</button>';
    }).join("") +
    '</div>';

  /* story cards */
  var tagChip = { college: ["chip-green", "in college"], job: ["chip-amber", "with a job"], fulltime: ["chip-accent", "full-time"] };
  var shown = 0;
  html += '<div class="grid g2">';
  o.stories.forEach(function (st) {
    if (filter !== "all" && st.tag !== filter) return;
    shown++;
    var tc = tagChip[st.tag] || ["chip-gray", st.tag];
    html += '<div class="card tight og-story">' +
      '<div class="card-head" style="margin-bottom:8px"><h2 style="font-size:15.5px">' + st.name + '</h2>' +
      '<div class="chip-row"><span class="chip ' + tc[0] + '">' + tc[1] + '</span></div></div>' +
      '<div class="og-meta">' +
      '<span><b>' + st.rank + '</b></span><span>' + st.year + '</span><span>· ' + st.platform + '</span></div>' +
      '<div class="og-meta" style="margin-top:4px"><span><b>Window:</b> ' + st.window + '</span></div>' +
      '<div class="og-meta" style="margin-top:2px"><span><b>Hours:</b> ' + st.hours + '</span></div>' +
      '<div class="og-meta" style="margin-top:2px"><span><b>Base:</b> ' + st.base + '</span></div>' +
      '<div class="og-moves">' + st.moves.map(function (m) { return '<div class="og-move">' + m + '</div>'; }).join("") + '</div>' +
      '<div class="chip-row" style="margin-top:10px">' + st.stack.map(function (x) { return '<span class="chip chip-gray">' + x + '</span>'; }).join("") + '</div>' +
      '<div class="og-quote">"' + st.quote + '"</div>' +
      '<div class="og-meta" style="margin-top:9px"><span><b>Outcome:</b> ' + st.outcome + '</span></div>' +
      '</div>';
  });
  html += '</div>';
  if (!shown) html += '<div class="card tight"><p class="hint">No stories in this filter.</p></div>';

  /* consensus */
  html += '<div class="section-title">What nearly all of them did — the organic consensus</div><div class="grid g2">';
  o.consensus.forEach(function (c) {
    html += '<div class="card tight"><div class="row" style="justify-content:space-between"><span class="chip chip-accent">' + c.who + '</span></div>' +
      '<h3 style="margin:9px 0 5px">' + c.n + '. ' + c.title + '</h3>' +
      '<p style="font-size:12.8px">' + c.body + '</p></div>';
  });
  html += '</div>';

  /* marks reality */
  html += '<div class="section-title">Marks → rank, as the community reported it</div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th>Marks</th><th>Where it landed</th><th>Context</th></tr>';
  o.marksReality.forEach(function (r) {
    html += '<tr><td class="win-cell">' + r[0] + '</td><td><b>' + r[1] + '</b></td><td>' + r[2] + '</td></tr>';
  });
  html += '</table></div>' +
    '<p class="hint" style="margin-top:8px">The sim\'s calibrated line (69.5 marks = rank 500) sits inside the community band — two datasets, one conclusion: ~70+ marks is the mission.</p>';

  /* source stack */
  html += '<div class="section-title">The sources they actually followed</div>';
  o.stack.forEach(function (s) {
    var inner = '<div class="row" style="align-items:flex-start"><div class="res-ic">' + GH.icon(s.url ? "external" : "book", 15) + '</div>' +
      '<div class="res-main"><div class="res-name">' + s.name + '</div><div class="res-note" style="margin-top:3px">' + s.note + '</div></div>' +
      (s.url ? '<span class="res-go">' + GH.icon("link", 15) + '</span>' : '') + '</div>';
    html += s.url
      ? '<a class="res-card" href="' + s.url + '" target="_blank" rel="noopener">' + inner + '</a>'
      : '<div class="res-card">' + inner + '</div>';
  });

  /* agreement */
  html += '<div class="section-title">Sim vs organic — the cross-check</div>' +
    '<div class="card">' +
    '<p style="font-size:13.3px;margin-top:0">' + o.agree.intro + '</p>' +
    o.agree.points.map(function (p, i) {
      return '<div class="callout mt8" style="padding:10px 13px;font-size:12.9px"><span class="c-ic">' + GH.icon(i === 4 ? "alert" : "check", 15) + '</span><div><b>' + p.h + '.</b> ' + p.body + '</div></div>';
    }).join("") +
    '</div>';

  /* footer */
  html += '<div class="card mt14" style="border-color:var(--accent-border)">' +
    '<div class="card-head"><h2>Use both datasets</h2></div>' +
    '<div class="row wrap" style="gap:12px">' +
    '<button class="btn btn-primary" onclick="GH.route500Tab(\'sim\')">' + GH.icon("chart", 15) + 'See the simulated route</button>' +
    '<button class="btn btn-soft" onclick="GH.go(\'resources\')">' + GH.icon("link", 15) + 'Open the Resources module</button>' +
    '</div>' +
    '<p class="hint" style="margin-top:12px">These are public posts by real aspirants — usernames generalized, quotes lightly trimmed, ranks and years exactly as stated by the authors. Nobody here was paid to recommend anything: that is why the stack is 90% free. Stories are evidence, not guarantees — your route is the <b>Simulated</b> tab, phased for YOUR calendar; the toppers prove the route works when followed honestly.</p>' +
    '</div>';

  return html;
};
