/* GateBase v2 — views-roadmap.js: the step-by-step study path + semester plan */
window.GH = window.GH || {};

GH.viewState.roadmap = GH.viewState.roadmap || { tab: "path", open: {} };

GH.toggleRoadmapTab = function (tab) { GH.viewState.roadmap.tab = tab; GH.refresh(); };

GH.views.roadmap = function () {
  var done = GH.progress.roadmapDone(), total = GH.DATA.ROADMAP.length;
  var current = GH.progress.roadmapCurrent();
  var tab = GH.viewState.roadmap.tab;

  var head =
    '<div class="page-head"><div><h1>Roadmap</h1><p>One step at a time. Click a step → best free sources with links → mark it done when the checkpoint passes.</p></div></div>' +
    '<div class="tabs"><button class="tab ' + (tab === "path" ? "on" : "") + '" onclick="GH.toggleRoadmapTab(\'path\')">Study Path</button>' +
    '<button class="tab ' + (tab === "plan" ? "on" : "") + '" onclick="GH.toggleRoadmapTab(\'plan\')">Semester Plan</button>' +
    '<button class="tab ' + (tab === "execute" ? "on" : "") + '" onclick="GH.toggleRoadmapTab(\'execute\')">Execution Rules</button></div>';

  if (tab === "plan") return head + GH.roadmapPlanTab();
  if (tab === "execute") return head + GH.roadmapExecTab();

  var html = head +
    '<div class="card tight" style="margin-bottom:22px"><div class="row wrap" style="gap:14px">' +
    '<div class="progress-line" style="flex:1;min-width:220px"><div class="bar" style="height:9px"><i style="width:' + (100 * done / total) + '%"></i></div><b style="font-size:13px">' + done + ' / ' + total + '</b></div>' +
    (current ? '<span class="chip chip-accent">Next up: ' + current.title + '</span>' : '<span class="chip chip-green">All steps complete</span>') +
    '</div></div>';

  var lastPhase = "";
  GH.DATA.ROADMAP.forEach(function (s) {
    var isDone = !!GH.state.roadmap[s.id];
    var isCurrent = current && current.id === s.id;
    if (s.phase !== lastPhase) { lastPhase = s.phase; html += '<div class="section-title">' + s.phase + '</div>'; }
    html +=
      '<div class="step-row' + (isDone ? " done" : "") + (isCurrent ? " current" : "") + '" onclick="GH.openStep(\'' + s.id + '\')">' +
      '<div class="step-num">' + (isDone ? GH.icon("check", 15) : s.n) + '</div>' +
      '<div class="step-main"><div class="step-title">' + s.title + '</div><div class="step-sub">' + s.marks + ' · ' + s.hours + (isDone ? " · completed" : "") + '</div></div>' +
      '<div class="step-side">' + (isCurrent && !isDone ? '<span class="chip chip-accent">current</span>' : isDone ? '<span class="chip chip-green">done</span>' : "") + '<span class="chev">' + GH.icon("chevR", 17) + '</span></div>' +
      '</div>';
  });
  return html;
};

GH.openStep = function (id) {
  var s = GH.DATA.ROADMAP.find(function (r) { return r.id === id; });
  if (!s) return;
  var isDone = !!GH.state.roadmap[s.id];

  var resHtml = s.resources.map(function (r) {
    var inner = '<div class="res-ic">' + GH.icon(r.url ? "external" : "book", 17) + '</div><div class="res-main"><div class="res-name">' + r.name + '</div><div class="res-note">' + r.note + '</div></div>' + (r.url ? '<a class="res-go" href="' + r.url + '" target="_blank" rel="noopener" onclick="event.stopPropagation()">' + GH.icon("external", 16) + '</a>' : "");
    return r.url ? '<a class="res-card" href="' + r.url + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="res-card">' + inner + '</div>';
  }).join("");

  var topicChips = "";
  s.subjects.forEach(function (sid) {
    var sub = GH.subjectById(sid);
    if (sub) topicChips += '<div style="margin-bottom:10px"><div class="small" style="font-weight:750;margin-bottom:5px">' + sub.name + '</div><div class="chip-row">' +
      sub.topics.map(function (t) { return '<span class="chip ' + (GH.state.topics[t.id] === "done" || GH.state.topics[t.id] === "mastered" ? "chip-green" : "chip-gray") + '">' + t.name + '</span>'; }).join("") + '</div></div>';
  });

  GH.drawer(
    '<div class="chip-row" style="margin-bottom:10px"><span class="chip chip-accent">Step ' + s.n + ' of ' + GH.DATA.ROADMAP.length + '</span><span class="chip chip-gray">' + s.phase + '</span></div><h2 style="font-size:21px">' + s.title + '</h2>',
    '<p style="margin-top:12px;font-size:14px">' + s.why + '</p>' +
    '<div class="kv">' +
    '<div><div class="k">Worth in the paper</div><div class="v">' + s.marks + '</div></div>' +
    '<div><div class="k">Effort</div><div class="v">' + s.hours + '</div></div>' +
    '<div style="grid-column:1/-1"><div class="k">Checkpoint (the definition of done)</div><div class="v" style="font-weight:600">' + s.checkpoint + '</div></div>' +
    '</div>' +
    '<div class="drawer-sec"><h3>Learn from the best — free</h3>' + resHtml + '</div>' +
    (topicChips ? '<div class="drawer-sec"><h3>Syllabus topics covered</h3>' + topicChips + '</div>' : "") +
    '<div class="drawer-sec"><h3>Practice</h3><button class="btn btn-ghost" onclick="GH.closeDrawer();GH.go(\'pyq\');GH.viewState.pyq={tab:\'practice\'};GH.refresh();">' + GH.icon("play", 15) + 'Quiz this in the practice tab</button></div>' +
    '<div class="divider"></div>' +
    (isDone
      ? '<div class="loc-rule" style="background:var(--green-soft);border-color:var(--green-border);color:var(--green)">' + GH.icon("check", 16) + ' Marked complete — nice work. Revisit anytime.</div>'
      : '<button class="btn btn-primary btn-block" onclick="GH.completeStep(\'' + s.id + '\')">' + GH.icon("check", 16) + 'Mark as done</button>') +
    '<p class="hint center mt14">Done = you passed the checkpoint test, not just watched the videos.</p>'
  );
};
GH.why0 = function (r) { return r.note; };
GH.completeStep = function (id) {
  var s = GH.DATA.ROADMAP.find(function (r) { return r.id === id; });
  GH.mutate(function (st) { st.roadmap[id] = GH.todayStr(); });
  GH.bumpActivity();
  var next = GH.progress.roadmapCurrent();
  GH.closeDrawer(); GH.refresh();
  GH.chat.bot("Logged: **" + s.title + "** → complete. That\u2019s " + GH.progress.roadmapDone() + "/" + GH.DATA.ROADMAP.length + " steps." + (next ? "\n\nNext up: **" + next.title + "** (" + next.phase + "). Want me to open its sources?" : "\n\nThe full path is complete — mock season mode."));
  GH.toast("Step logged — " + (next ? "next: " + next.title : "path complete"), true);
};

/* ---- semester plan tab ---- */
GH.roadmapPlanTab = function () {
  var now = GH.todayStr();
  var activePhase = GH.DATA.SEMESTER.phases.find(function (p) {
    var w = p.window.match(/([A-Z][a-z]{2}) (\d{4})/);
    if (!w) return false;
    var start = new Date(w[1] + " 1, " + w[2]);
    return start <= new Date();
  });
  var html = '<div class="grid g2">';
  GH.DATA.SEMESTER.phases.forEach(function (p) {
    html += '<div class="card' + (activePhase && activePhase.id === p.id ? '" style="border-color:var(--accent-border);box-shadow:0 0 0 3px var(--accent-soft)' : "") + '">' +
      '<div class="card-head"><h2>' + p.name + '</h2><span class="chip chip-gray">' + p.hours + '</span></div>' +
      '<div class="small" style="font-weight:700;color:var(--text)">' + p.window + '</div>' +
      '<p style="margin-top:6px;font-size:13.3px">' + p.focus + '</p>' +
      '<div class="mt8"><span class="chip chip-accent">Exit test: ' + p.checkpoint + '</span></div></div>';
  });
  html += '</div><div class="section-title">Milestones</div><div class="card">';
  GH.DATA.SEMESTER.milestones.forEach(function (m) {
    var done = new Date(m.iso) < new Date(now);
    html += '<div class="ms' + (done ? " done" : "") + '"><div class="ms-date">' + m.date + '</div><div class="ms-body"><div class="ms-label">' + m.label + '</div><div class="ms-pass">Pass: ' + m.pass + '</div></div>' + (done ? '<span class="chip chip-green">past</span>' : "") + '</div>';
  });
  html += '</div><div class="section-title">College sync (study once, score twice)</div><div class="tbl-wrap"><table class="tbl"><tr><th>Semester</th><th>College teaches</th><th>GATE track</th><th>Sync</th></tr>';
  GH.DATA.SEMESTER.collegeSync.forEach(function (r) {
    html += '<tr><td><b>' + r.sem + '</b></td><td>' + r.college + '</td><td>' + r.gate + '</td><td>' + r.verdict + '</td></tr>';
  });
  html += '</table></div><div class="section-title">Admin timeline (dates that matter)</div><div class="card">' +
    GH.DATA.SEMESTER.admin.map(function (a) { return '<div class="ms"><div class="ms-date" style="width:120px">' + a.when + '</div><div class="ms-body"><div class="ms-label">' + a.action + '</div><div class="ms-pass">' + a.why + '</div></div></div>'; }).join("") +
    '</div>';
  return html;
};

/* ---- execution tab ---- */
GH.roadmapExecTab = function () {
  var html = '<div class="grid g3">';
  GH.DATA.EXECUTION.rules.forEach(function (r) {
    html += '<div class="card"><h2 style="font-size:15px">' + r.title + '</h2><ol style="margin:12px 0 0 18px;font-size:13.3px;color:var(--muted);line-height:1.7">' + r.steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ol></div>';
  });
  html += '</div><div class="section-title">Test-day rules (GATE 2029 morning)</div><div class="tbl-wrap"><table class="tbl"><tr><th>Decision</th><th>Rule</th></tr>';
  GH.DATA.EXECUTION.testDay.forEach(function (t) { html += '<tr><td style="width:220px"><b>' + t.decision + '</b></td><td>' + t.rule + '</td></tr>'; });
  html += '</table></div><div class="section-title">The 7 failure modes (and their antidotes)</div><div class="grid g2">';
  GH.DATA.EXECUTION.failures.forEach(function (f) {
    html += '<div class="card tight"><div class="row" style="align-items:flex-start"><span class="chip chip-red" style="margin-top:2px">' + f.mode + '</span></div><p style="margin-top:8px;font-size:12.8px">' + f.looks + '</p><div class="callout mt8" style="padding:10px 13px;font-size:12.8px"><span class="c-ic">' + GH.icon("zap", 15) + '</span><div><b>Antidote:</b> ' + f.antidote + '</div></div></div>';
  });
  html += '</div><div class="section-title">First 90 days (Sem 1, right now)</div><div class="grid g3">';
  GH.DATA.EXECUTION.first90.forEach(function (f) {
    html += '<div class="card tight"><span class="chip chip-accent">' + f.week + '</span><h3 style="margin:10px 0 5px">' + f.title + '</h3><p style="font-size:12.9px">' + f.body + '</p></div>';
  });
  return html + '</div>';
};
