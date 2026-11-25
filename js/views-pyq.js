/* GateBase v2 — views-pyq.js: 10-year intelligence + real papers + attempt tracker + practice hub */
window.GH = window.GH || {};

GH.viewState.pyq = GH.viewState.pyq || { tab: "papers" };
GH.pyqTab = function (t) { GH.viewState.pyq.tab = t; GH.refresh(); };

GH.views.pyq = function () {
  var vs = GH.viewState.pyq || {};
  var tab = vs.tab || "papers";
  var p = GH.progress.pyq();

  var head =
    '<div class="page-head"><div><h1>PYQ Vault</h1><p>Eleven real papers (2016-2026) bundled offline, the 10-year analysis behind your plan, and practice that adapts to you.</p></div>' +
    '<span class="chip chip-accent" style="padding:8px 14px">' + p.attemptedYears + '/11 papers attempted</span></div>' +
    '<div class="tabs">' +
    '<button class="tab ' + (tab === "papers" ? "on" : "") + '" onclick="GH.pyqTab(\'papers\')">Papers &amp; Tracker</button>' +
    '<button class="tab ' + (tab === "analysis" ? "on" : "") + '" onclick="GH.pyqTab(\'analysis\')">10-Year Analysis</button>' +
    '<button class="tab ' + (tab === "practice" ? "on" : "") + '" onclick="GH.pyqTab(\'practice\')">Practice</button>' +
    '<button class="tab ' + (tab === "keys" ? "on" : "") + '" onclick="GH.pyqTab(\'keys\')">Answer Keys</button></div>';

  if (tab === "analysis") return head + GH.pyqAnalysis();
  if (tab === "practice") return head + GH.pyqPractice();
  if (tab === "keys") return head + GH.pyqKeys();
  return head + GH.pyqPapers();
};

/* ---------- Papers & tracker ---------- */
GH.pyqPapers = function () {
  var p = GH.progress.pyq();
  var html = "";

  /* summary strip */
  html += '<div class="grid g4 mb14">' +
    '<div class="card stat tight"><div class="lbl">Papers attempted</div><div class="num">' + p.attemptedYears + '<small>/11</small></div></div>' +
    '<div class="card stat tight"><div class="lbl">Attempts logged</div><div class="num">' + p.attempts + '</div></div>' +
    '<div class="card stat tight"><div class="lbl">Average score</div><div class="num">' + (p.avg == null ? "—" : p.avg) + '<small>/100</small></div></div>' +
    '<div class="card stat tight"><div class="lbl">Best score</div><div class="num">' + (p.best == null ? "—" : p.best) + '<small>/100</small></div></div></div>';

  /* score trend */
  if (p.list.length) {
    var byYear = {};
    p.list.forEach(function (a) { if (typeof a.score === "number") { (byYear[a.year] = byYear[a.year] || []).push(a.score); } });
    var years = Object.keys(byYear).sort();
    if (years.length > 1) {
      html += '<div class="card mb14"><div class="card-head"><h2>Score trend</h2><span class="hint">average per year, /100</span></div><div class="act-bars" style="height:72px">';
      years.forEach(function (y) {
        var arr = byYear[y], avg = arr.reduce(function (x, v) { return x + v; }, 0) / arr.length;
        html += '<i class="hot" style="height:' + Math.max(5, avg) + '%" title="GATE ' + y + ': ' + Math.round(avg) + '/100"></i>';
      });
      html += '</div><div class="row mt8" style="gap:4px">' + years.map(function (y) { return '<span class="hint" style="flex:1;text-align:center">' + y.slice(2) + '</span>'; }).join("") + '</div></div>';
    }
  }

  /* source links */
  html += '<div class="section-title">Official sources</div><div class="grid g3 mb14">' +
    GH.DATA.PYQ.sources.map(function (s) {
      return '<a class="card tight" href="' + s.url + '" target="_blank" rel="noopener" style="display:block"><div class="row" style="align-items:flex-start"><div class="res-ic">' + GH.icon("external", 16) + '</div><div><div class="res-name">' + s.name + '</div><div class="res-note mt8" style="margin-top:4px">' + s.detail + '</div></div></div></a>';
    }).join("") + '</div>';

  /* year cards */
  html += '<div class="section-title">The papers — bundled offline in this app</div><div class="grid g2">';
  GH.DATA.PYQ.papers.forEach(function (pp) {
    var attempts = GH.state.pyqAttempts.filter(function (a) { return a.year === pp.year; });
    var best = attempts.length ? Math.max.apply(null, attempts.filter(function (a) { return typeof a.score === "number"; }).map(function (a) { return a.score; }).concat([-1])) : -1;
    var status = attempts.length ? (best >= 60 ? '<span class="chip chip-green">best ' + best + '/100</span>' : '<span class="chip chip-amber">best ' + (best < 0 ? "—" : best) + '/100</span>') : '<span class="chip chip-gray">not attempted</span>';

    html += '<div class="year-card">' +
      '<div class="row" style="align-items:flex-start"><div style="flex:1"><div class="year-big">' + pp.year + '</div><div class="small" style="margin-top:2px">' + pp.org + (pp.note ? ' · ' + pp.note : '') + '</div></div>' + status + '</div>' +
      '<div class="year-actions">' +
      pp.sessions.map(function (ss, i) { return '<button class="btn btn-primary btn-sm" onclick="window.open(\'pyq/' + ss.file + '\',\'_blank\')">' + GH.icon("file", 14) + ss.label + '</button>'; }).join("") +
      '<button class="btn btn-ghost btn-sm" onclick="GH.logAttempt(' + pp.year + ')">' + GH.icon("plus", 14) + 'Log attempt</button>' +
      '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.google.com/search?q=GATE+' + pp.year + '+CSE+answer+key+official">Answer key ↗</a>' +
      '</div>' +
      (attempts.length ? '<div class="mt8 small">' + attempts.slice(-3).map(function (a) { return GH.fmtDate(a.date) + " · " + (typeof a.score === "number" ? a.score + "/100" : "untimed") + (a.notes ? " · " + GH.esc(a.notes) : ""); }).join("<br>") + '</div>' : "") +
      '</div>';
  });
  html += '</div>';
  return html;
};

/* ---------- Answer Keys (v2.5: baked in, lazy-rendered from the practice bank) ---------- */
GH.pyqKeys = function () {
  var subs = GH.BANK_SUBJECTS || {};
  var cur = GH.viewState.pyq.sub || "ds";
  var qs = (GH.DATA.QUESTIONS || []).filter(function (q) { return q.subject === cur; });
  var sName = subs[cur] || cur;

  var html = '<div class="callout mb14"><span class="c-ic">' + GH.icon("info", 16) + '</span><div><b>Baked in, works offline.</b> Every practice-bank answer with its worked explanation — no internet needed. The same key powers the AI Coach ("explain DS question 12"). For the real GATE papers, each year card in Papers &amp; Tracker links to the official key.</div></div>';

  /* subject chips */
  html += '<div class="chip-row mb14">' + Object.keys(subs).map(function (sid) {
    return '<button class="chip' + (sid === cur ? " chip-accent" : "") + '" style="cursor:pointer" onclick="GH.viewState.pyq.sub=\'' + sid + '\';GH.refresh()">' + subs[sid] + "</button>";
  }).join("") + "</div>";

  html += '<div class="tbl-wrap"><table class="tbl"><tr><th style="width:52px">#</th><th>Question</th><th style="width:110px">Answer</th><th>Why</th></tr>';
  qs.forEach(function (q, i) {
    var n = (q.id || "").split("-").pop();
    var ans = Array.isArray(q.answer)
      ? q.answer.map(function (a) { return "ABCD"[a]; }).join(",")
      : (q.options ? "ABCD"[q.answer] : String(q.answer));
    var ansTxt = q.options ? ans + " · " + GH.esc(q.options[Array.isArray(q.answer) ? q.answer[0] : q.answer]) : ans;
    html += '<tr><td><b>' + n + "</b></td><td><div class='key-q'>" + GH.esc(q.q) + "</div>" + (q.options ? '<div class="key-opts hint">' + q.options.map(function (o, j) { return "(" + "ABCD"[j] + ") " + GH.esc(o); }).join("  ") + "</div>" : "") + "</td><td><b>" + ansTxt + "</b><div class=\"hint\">" + (q.marks || 1) + " marks · " + (q.difficulty || "") + "</div></td><td>" + GH.esc(q.explanation || "") + "</td></tr>";
  });
  html += "</table></div>";
  html += '<div class="mt14"><span class="link-plain" onclick="GH.viewState.pyq={tab:\'practice\'};GH.refresh()">Practice these live in the Practice tab ' + GH.icon("arrowR", 13) + "</span></div>";
  return html;
};

GH.logAttempt = function (year) {
  var paper = GH.DATA.PYQ.papers.find(function (x) { return x.year === year; });
  var sessOpts = paper.sessions.map(function (s, i) { return '<option value="' + s.label + '">' + s.label + '</option>'; }).join("");
  GH.modal("Log attempt · GATE " + year,
    '<div class="field"><label>Session</label><select id="attSess" class="sel" style="width:100%">' + sessOpts + '</select></div>' +
    '<div class="field"><label>Score out of 100 (leave blank if untimed)</label><input id="attScore" type="number" min="0" max="100" placeholder="e.g. 52"></div>' +
    '<div class="field"><label>Notes (what to revise)</label><textarea id="attNotes" rows="2" placeholder="e.g. weak in TOC pumping lemma, ran out of time in CN"></textarea></div>',
    '<button class="btn btn-ghost" onclick="GH.closeModal()">Cancel</button><button class="btn btn-primary" onclick="GH.saveAttempt(' + year + ')">Save attempt</button>');
};
GH.saveAttempt = function (year) {
  var score = document.getElementById("attScore").value;
  var att = {
    year: year, session: document.getElementById("attSess").value,
    score: score === "" ? null : Math.max(0, Math.min(100, Number(score))),
    date: GH.todayStr(), notes: document.getElementById("attNotes").value.trim()
  };
  GH.mutate(function (s) { s.pyqAttempts.push(att); });
  GH.bumpActivity();
  GH.closeModal(); GH.refresh();
  GH.chat.bot("Logged: **GATE " + year + "** attempt" + (att.score != null ? " · **" + att.score + "/100**" : " (untimed)") + ".\n\n" + (att.score == null ? "Add a score next time and I can track your trend." : att.score >= 60 ? "That's inside your working target band (60-65). The plan is working — keep the autopsies honest." : "Below 60 is normal until mid-2028 — every attempt before that is diagnostic, not a verdict. What felt weakest?"));
  GH.toast("GATE " + year + " attempt logged" + (att.score != null ? " · " + att.score + "/100" : ""), true);
};

/* ---------- 10-year analysis ---------- */
GH.pyqAnalysis = function () {
  var A = GH.DATA.ANALYSIS;
  var html = '<div class="grid g4 mb14">' +
    '<div class="card stat tight"><div class="lbl">Questions</div><div class="num">65</div><div class="sub">3 hours · computer-based</div></div>' +
    '<div class="card stat tight"><div class="lbl">Total marks</div><div class="num">100</div><div class="sub">GA 15 + Maths ~15 + Core ~70</div></div>' +
    '<div class="card stat tight"><div class="lbl">CS appeared 2025</div><div class="num">1.7L</div><div class="sub">170,825 · 16.1% qualified</div></div>' +
    '<div class="card stat tight"><div class="lbl">Average raw score</div><div class="num">&lt;20</div><div class="sub">the median candidate is under-prepared</div></div></div>';

  html += '<div class="section-title">Subject weightage, 2016-2025 (avg marks / 100)</div><div class="card">';
  A.weightage.forEach(function (w) {
    html += GH.barRow('<span title="' + GH.esc(w.subject) + '">' + w.short + "</span>", 100 * w.avg / 20, w.avg.toFixed(1));
  });
  html += '<p class="hint" style="margin-top:12px">Bars scaled to 20 marks. Source: set-averaged analysis of the actual papers 2016-2025.</p></div>';

  html += '<div class="section-title">The tiers — where the paper\u2019s 100 marks live</div><div class="grid g3">';
  A.tiers.forEach(function (t) {
    html += '<div class="card"><div class="card-head"><h2 style="font-size:15px">' + t.name + '</h2><span class="chip chip-accent">' + t.marks + '</span></div><p style="font-size:13px">' + t.subjects + '</p><p class="hint mt8" style="margin-top:10px">' + t.character + '</p></div>';
  });
  html += '</div>';

  html += '<div class="section-title">Movers — what changed across the decade</div><div class="grid g3">';
  A.movers.forEach(function (m) {
    html += '<div class="card tight"><div class="row" style="justify-content:space-between"><b style="font-size:14px">' + m.name + '</b>' + GH.trendChip(m.trend) + '</div><p style="font-size:12.9px;margin-top:7px">' + m.verdict + '</p></div>';
  });
  html += '</div>';

  html += '<div class="section-title">The recurring 26 — concepts GATE keeps paying for</div><div class="tbl-wrap"><table class="tbl"><tr><th>Concept</th><th>Subject</th><th>Frequency</th><th>How it appears</th></tr>';
  A.recurring.forEach(function (r) { html += '<tr><td><b>' + r.concept + '</b></td><td>' + r.subject + '</td><td class="num-cell">' + r.frequency + '</td><td style="color:var(--muted)">' + r.form + '</td></tr>'; });
  html += '</table></div>';

  html += '<div class="grid g2 mt14"><div class="card"><div class="card-head"><h2>Qualifying cutoffs (official)</h2></div><div class="tbl-wrap" style="border:none"><table class="tbl"><tr><th>Year</th><th>Gen</th><th>OBC</th><th>SC/ST/PwD</th></tr>' +
    A.cutoffs.map(function (c) { return '<tr><td><b>' + c.year + '</b></td><td class="num-cell">' + c.general + '</td><td class="num-cell">' + c.obc + '</td><td class="num-cell">' + c.sc + '</td></tr>'; }).join("") + '</table></div><p class="hint" style="margin-top:10px">Your SC line has been ~20 in 2025-26 — but admission cutoffs via category lists are far more favorable than the qualifying line.</p></div>' +

    '<div class="card"><div class="card-head"><h2>Marks → outcome (recent cycles)</h2></div><div class="tbl-wrap" style="border:none"><table class="tbl"><tr><th>Marks</th><th>AIR</th><th>Unlocks</th></tr>' +
    A.bands.map(function (b) { return '<tr><td class="num-cell"><b>' + b.marks + '</b></td><td style="white-space:nowrap">' + b.air + '</td><td style="color:var(--muted)">' + b.unlocks + '</td></tr>'; }).join("") + '</table></div></div></div>';

  html += '<div class="section-title">Your targets (SC category)</div><div class="grid g3">' +
    '<div class="card tight" style="border-color:var(--green-border)"><span class="chip chip-green">Floor</span><div class="stat mt8" style="margin-top:10px"><div class="num">' + A.targets.floor.marks + '</div><div class="sub">' + A.targets.floor.meaning + '</div></div></div>' +
    '<div class="card tight" style="border-color:var(--accent-border)"><span class="chip chip-accent">Working</span><div class="stat mt8" style="margin-top:10px"><div class="num">' + A.targets.working.marks + '</div><div class="sub">' + A.targets.working.meaning + '</div></div></div>' +
    '<div class="card tight" style="border-color:var(--amber-border)"><span class="chip chip-amber">Stretch</span><div class="stat mt8" style="margin-top:10px"><div class="num">' + A.targets.stretch.marks + '</div><div class="sub">' + A.targets.stretch.meaning + '</div></div></div></div>';

  html += '<div class="section-title">Five conclusions the data forces</div><div class="grid g2">';
  A.conclusions.forEach(function (c) {
    html += '<div class="card tight"><h3 style="font-size:13.8px">' + c.title + '</h3><p style="font-size:12.9px;margin-top:7px">' + c.body + '</p></div>';
  });
  html += '</div><div class="section-title">Question types</div><div class="tbl-wrap"><table class="tbl"><tr><th>Type</th><th>Marks</th><th>Negative</th><th>Since</th><th>Volume</th></tr>' +
    A.questionTypes.map(function (q) { return '<tr><td><b>' + q.type + '</b> <span class="hint">(' + q.full + ')</span></td><td>' + q.marks + '</td><td style="color:' + (q.negative.indexOf("Yes") === 0 ? "var(--red)" : "var(--green)") + '">' + q.negative + '</td><td>' + q.since + '</td><td>' + q.share + '</td></tr>'; }).join("") + '</table></div>';
  return html;
};

/* ---------- Practice hub ---------- */
GH.pyqPractice = function () {
  var q = GH.progress.quiz();
  var html = '<div class="grid g3">' +
    '<div class="card" style="border-color:var(--accent-border)"><div class="res-ic" style="width:40px;height:40px">' + GH.icon("play", 19) + '</div><h2 style="margin:12px 0 6px">Learning Session</h2><p style="font-size:13px">Easy questions first, difficulty rises as you prove yourself. Built-in unlock system per subject — hard questions stay locked until you\u2019re ready.</p><button class="btn btn-primary mt14" onclick="GH.quiz.open(\'path\')">Start session</button></div>' +
    '<div class="card"><div class="res-ic" style="width:40px;height:40px">' + GH.icon("target", 19) + '</div><h2 style="margin:12px 0 6px">Topic Quiz</h2><p style="font-size:13px">Pick a subject, get 8 GATE-style questions from its unlocked difficulty pool. Instant explanations on every answer.</p><button class="btn btn-ghost mt14" onclick="GH.quiz.open(\'topic\')">Choose subject</button></div>' +
    '<div class="card"><div class="res-ic" style="width:40px;height:40px">' + GH.icon("award", 19) + '</div><h2 style="margin:12px 0 6px">Quick Quiz (GATE rules)</h2><p style="font-size:13px">10 random questions across the syllabus, scored the GATE way: negative marking on MCQs, none on NAT/MSQ.</p><button class="btn btn-ghost mt14" onclick="GH.quiz.open(\'gate\')">Take the quiz</button></div></div>';

  if (q.bySubject.length) {
    html += '<div class="section-title">Your accuracy by subject</div><div class="card">' +
      q.bySubject.map(function (r) { return GH.barRow('<span title="' + GH.esc(r.name) + '">' + r.name.split(" ")[0] + "</span>", r.acc, r.acc + "%"); }).join("") +
      '<p class="hint" style="margin-top:10px">Weakest subjects first — the AI Coach also uses this list when suggesting what to study.</p></div>';
  }

  var hist = GH.state.quizHistory.slice(-8).reverse();
  if (hist.length) {
    html += '<div class="section-title">Recent sessions</div><div class="card">' + hist.map(function (h) {
      var sub = h.subject === "mixed" ? "Mixed" : ((GH.subjectById(h.subject) || {}).name || h.subject);
      return '<div class="ms"><div class="ms-date" style="width:86px">' + h.date + '</div><div class="ms-body"><div class="ms-label">' + (h.mode === "path" ? "Learning session" : h.mode === "gate" ? "GATE-style quiz" : "Topic quiz") + ' · ' + sub + '</div></div><span class="chip ' + (h.correct / h.total >= 0.6 ? "chip-green" : "chip-amber") + '">' + h.correct + "/" + h.total + '</span></div>';
    }).join("") + '</div>';
  } else {
    html += '<div class="empty mt14">No quiz sessions yet — start with a Learning Session. Easy first, always.</div>';
  }
  return html;
};
