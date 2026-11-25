/* GateBase v2.4 — views-jntuh.js: JNTUH Sem Command module
   One module, three tabs: Sem Papers (PYQs) / Important Topics / Repeated Models.
   Goal: 8-9 CGPA at MRCE without reading the syllabus like a maniac. */
window.GH = window.GH || {};

GH.viewState.jntuh = GH.viewState.jntuh || { tab: "pyq", sem: "1-1", subj: "MA101BS" };
GH.jntuhTab = function (t) { GH.viewState.jntuh.tab = t; GH.refresh(); };
GH.jntuhSem = function (s) {
  var v = GH.viewState.jntuh; v.sem = s;
  var subs = GH.DATA.JNTUH.structure[s].filter(function (x) { return GH.DATA.JNTUH.syllabus[x.code + ": " + x.name] || GH.DATA.JNTUH.repeats[x.code] || GH.DATA.JNTUH.repeatTopics[x.code]; });
  v.subj = subs.length ? subs[0].code : (GH.DATA.JNTUH.structure[s][0] || {}).code;
  GH.refresh();
};
GH.jntuhSubj = function (c) { GH.viewState.jntuh.subj = c; GH.refresh(); };

GH.views.jntuh = function () {
  var vs = GH.viewState.jntuh, D = GH.DATA.JNTUH;
  var head =
    '<div class="page-head"><div><h1>JNTUH Sem Command</h1>' +
    '<p>Your regulation is <b>R25</b> (' + D.meta.batch + '). The 8-9 CGPA plan: max the easy 40 internal marks, exploit the either-or choice, and study from repeated questions — not the whole syllabus. Papers, topics and models for all 8 semesters, on one screen.</p></div>' +
    '<span class="chip chip-accent">R25 · 8-9 CGPA route</span></div>' +
    '<div class="tabs">' +
    '<button class="tab ' + (vs.tab === "pyq" ? "on" : "") + '" onclick="GH.jntuhTab(\'pyq\')">Sem Papers (PYQs)</button>' +
    '<button class="tab ' + (vs.tab === "topics" ? "on" : "") + '" onclick="GH.jntuhTab(\'topics\')">Important Topics</button>' +
    '<button class="tab ' + (vs.tab === "models" ? "on" : "") + '" onclick="GH.jntuhTab(\'models\')">Repeated Models</button></div>';
  if (vs.tab === "topics") return head + GH.jntuhTopics();
  if (vs.tab === "models") return head + GH.jntuhModels();
  return head + GH.jntuhPyq();
};

GH.jntuhSemChips = function () {
  var vs = GH.viewState.jntuh;
  var sems = ["1-1", "1-2", "2-1", "2-2", "3-1", "3-2", "4-1", "4-2"];
  return '<div class="chip-row">' + sems.map(function (s) {
    return '<button class="chip ' + (vs.sem === s ? "chip-accent" : "chip-gray") + '" onclick="GH.jntuhSem(\'' + s + '\')">' + s + '</button>';
  }).join("") + '</div>';
};

/* ================= TAB 1: SEM PAPERS (PYQs) ================= */
GH.jntuhPyq = function () {
  var D = GH.DATA.JNTUH, vs = GH.viewState.jntuh;
  var sessions = D.papers[vs.sem] || [];
  var totalPapers = sessions.reduce(function (a, s) { return a + s.papers.length; }, 0);

  var intro =
    '<div class="callout"><span class="c-ic">' + GH.icon("file", 16) + '</span><div><b>' + totalPapers + ' paper links for ' + vs.sem + '</b> across ' + sessions.length + ' exam sessions (the last ~5 years of JNTUH regular exams). Click any subject button → the paper download page opens → hit <b>Download</b>. Works in any normal browser with internet. R25 has no old papers yet (your batch is the first) — R18/R22 papers below share the same subjects and question bank, and JNTUH recycles models heavily.</div></div>';

  var sessionHtml = sessions.map(function (s) {
    var papers = s.papers.map(function (p) {
      return '<a class="chip chip-gray jntuh-paper" href="' + p.url + '" target="_blank" rel="noopener">' + p.subject.replace(/\s+/g, " ").trim() + ' ' + GH.icon("download", 12) + '</a>';
    }).join("");
    return '<div class="card mt14"><div class="card-head" style="justify-content:space-between"><div class="section-title" style="margin:0">' + s.label + '</div>' +
      '<a class="chip chip-accent" href="' + s.page + '" target="_blank" rel="noopener">All branches ' + GH.icon("external", 11) + '</a></div>' +
      '<div class="chip-row mt8">' + papers + '</div></div>';
  }).join("");

  var oldPattern =
    '<div class="section-title mt14">Old pattern papers → R25 marks (how to practice)</div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th></th><th>R18/R22 paper (what you download)</th><th>R25 exam (what you write)</th></tr>' +
    '<tr><td><b>Total</b></td><td>70 external (30 internal)</td><td><b>60 external (40 internal)</b></td></tr>' +
    '<tr><td><b>Part A</b></td><td>10 short questions × 1 mark</td><td>5 short questions × 2 marks, compulsory, all units</td></tr>' +
    '<tr><td><b>Part B</b></td><td>5 units × 2 questions either-or, 12 marks each</td><td>5 units × 2 questions either-or, <b>10 marks each</b></td></tr>' +
    '<tr><td><b>Strategy</b></td><td colspan="2">Solve the paper fully, then re-scale: pick 1 of each unit pair, write to 10-mark depth, keep answers tighter than the old 12-mark answers. The <b>questions themselves transfer</b> — models repeat across regulations.</td></tr>' +
    '</table></div>';

  var portals =
    '<div class="section-title mt14">More paper sources</div>' +
    '<div class="grid g2">' +
    '<a class="card link-plain" href="https://studentservices.jntuh.ac.in/oss/syllabus.html?type=previousQPapers" target="_blank" rel="noopener"><b>Official JNTUH portal</b> ' + GH.icon("external", 12) + '<div class="small muted">Previous question papers by course & regulation (when populated)</div></a>' +
    '<a class="card link-plain" href="https://www.jntufastupdates.com/jntuh-question-papers/" target="_blank" rel="noopener"><b>JNTUH paper library</b> ' + GH.icon("external", 12) + '<div class="small muted">All semesters, every regulation, regular + supply</div></a>' +
    '<a class="card link-plain" href="https://jntuh-iq.vercel.app" target="_blank" rel="noopener"><b>JNTUH Important Questions</b> ' + GH.icon("external", 12) + '<div class="small muted">Unit-wise repeated-question PDFs, R18/R22/R25</div></a>' +
    '<a class="card link-plain" href="https://jntuh.ac.in/syllabus" target="_blank" rel="noopener"><b>JNTUH official syllabus page</b> ' + GH.icon("external", 12) + '<div class="small muted">Regulation books and academic regulations</div></a>' +
    '</div>';

  return GH.jntuhSemChips() + intro + sessionHtml + oldPattern + portals;
};

/* ================= TAB 2: IMPORTANT TOPICS ================= */
GH.jntuhTopics = function () {
  var D = GH.DATA.JNTUH, vs = GH.viewState.jntuh;
  var subs = D.structure[vs.sem];
  var theory = subs.filter(function (x) { return !/lab|workshop|project|internship|elective/i.test(x.name + " " + x.code); });

  var subjChips = '<div class="chip-row mt8">' + theory.map(function (x) {
    return '<button class="chip ' + (vs.subj === x.code ? "chip-accent" : "chip-gray") + '" onclick="GH.jntuhSubj(\'' + x.code + '\')">' + x.name + '</button>';
  }).join("") + '</div>';

  var cur = theory.filter(function (x) { return x.code === vs.subj; })[0] || theory[0] || { code: "", name: "", credits: 0 };

  /* R25 syllabus units for this subject */
  var key = null, sylEntry;
  for (var k in D.syllabus) { if (k.indexOf(cur.code + ":") === 0) { key = k; break; } }
  sylEntry = key ? D.syllabus[key] : null;

  /* repeated topics per unit (older-reg IQ data) */
  var rt = D.repeatTopics[cur.code];

  var body = "";
  if (sylEntry) {
    body += '<div class="section-title">R25 units — where the marks sit</div>';
    body += '<div class="grid g2">' + (sylEntry.order || []).map(function (un) {
      var u = sylEntry.units[un];
      var extra = rt && rt[String(["I","II","III","IV","V"].indexOf(un) + 1)];
      var h = '<div class="card"><div class="card-head"><span class="chip chip-accent">Unit ' + un + '</span><b>' + (u.title || "") + '</b></div><ul class="jntuh-topics">' +
        (u.topics || []).map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul>';
      if (extra && extra.length) {
        h += '<div class="small muted mt8">' + GH.icon("zap", 11) + ' Most repeated here: ' + extra.slice(0, 6).join(" · ") + '</div>';
      }
      return h + '</div>';
    }).join("") + '</div>';
  } else if (rt) {
    body += '<div class="section-title">Unit-wise most-repeated topics (from R18/R22 exams)</div><div class="grid g2">' +
      Object.keys(rt).map(function (u) {
        return '<div class="card"><div class="card-head"><span class="chip chip-accent">Unit ' + u + '</span></div><ul class="jntuh-topics">' +
          rt[u].map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></div>';
      }).join("") + '</div>';
  } else {
    body += '<div class="empty mt14">Detailed topics for ' + cur.name + ' are not in the bundled R25 book (labs / electives have no fixed units). Use the PYQs tab papers and the Repeated Models tab instead — for electives, past papers of the same elective name are the best guide.</div>';
  }

  /* pattern + strategy */
  var P = D.pattern;
  var patternCard =
    '<div class="section-title mt14">How R25 marks work (official regulations)</div>' +
    '<div class="grid g2">' +
    '<div class="card"><b>Internal — 40 marks (CIE)</b><ul class="jntuh-topics">' +
    '<li>Mid-1 (first 50% syllabus) + Mid-2 (rest): each 30 marks = 10 objective + 20 descriptive, 2 hours</li>' +
    '<li><b>CBT</b> at sem end = a third 30-mark shot; final = <b>best 2 of 3</b></li>' +
    '<li>+5 assignments (two, averaged) +5 viva/PPT/poster — collect these 10</li></ul></div>' +
    '<div class="card"><b>External — 60 marks (SEE, 3 hours)</b><ul class="jntuh-topics">' +
    '<li>Part A: 5 × 2 marks short, compulsory, touches all 5 units</li>' +
    '<li>Part B: 5 × 10 marks — each unit has 2 questions, <b>pick 1 of each pair</b></li>' +
    '<li>Drawing: 5 × 12 either-or · Labs: 40 internal + 60 external</li></ul></div>' +
    '</div>' +
    '<div class="card mt14"><div class="card-head"><b>Grade table (absolute — your % directly sets the grade)</b></div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th>Grade</th><th>Points</th><th>Marks in a course</th>' + P.grades.map(function (g) { return '<tr><td><b>' + g[0] + '</b></td><td>' + g[1] + '</td><td>' + g[2] + '</td></tr>'; }).join("") + '</table></div>' +
    '<div class="small muted mt8">' + P.absolute + ' ' + P.sgpa + '</div></div>';

  var strategyCards =
    '<div class="section-title mt14">The 8-9 CGPA playbook (without the mania)</div>' +
    D.strategy.map(function (s) {
      return '<div class="callout mt8"><span class="c-ic">' + GH.icon("zap", 15) + '</span><div><b>' + s[0] + '.</b> ' + s[1] + '</div></div>';
    }).join("");

  /* course map */
  var mapCard =
    '<div class="section-title mt14">Your R25 course map — ' + vs.sem + '</div>' +
    '<div class="tbl-wrap"><table class="tbl"><tr><th>Code</th><th>Subject</th><th>Credits</th></tr>' +
    D.structure[vs.sem].map(function (x) { return '<tr><td class="mono">' + x.code + '</td><td>' + x.name + '</td><td>' + x.credits + '</td></tr>'; }).join("") + '</table></div>' +
    '<div class="small muted mt8">Total ' + D.structure[vs.sem].reduce(function (a, x) { return a + x.credits; }, 0) + ' credits this semester. DevSecOps alignment: DevOps (3-1) → Cryptography & Network Security (3-2) → Cyber Security (4-1) — the same stack as your Parallel Tracks.</div>';

  return GH.jntuhSemChips() + '<div class="section-title mt14">' + vs.sem + ' subjects</div>' + subjChips + body + patternCard + strategyCards + mapCard;
};

/* ================= TAB 3: REPEATED MODELS ================= */
GH.jntuhModels = function () {
  var D = GH.DATA.JNTUH, vs = GH.viewState.jntuh;
  var withSets = [];
  ["1-1", "1-2", "2-1", "2-2", "3-1", "3-2", "4-1"].forEach(function (s) {
    D.structure[s].forEach(function (x) {
      if (D.repeats[x.code] || D.repeatTopics[x.code]) withSets.push({ sem: s, code: x.code, name: x.name });
    });
  });

  var cur = withSets.filter(function (x) { return x.code === vs.subj; })[0];
  if (!cur) cur = withSets[0];

  var subjChips = '<div class="chip-row">' + withSets.map(function (x) {
    return '<button class="chip ' + (cur && cur.code === x.code ? "chip-accent" : "chip-gray") + '" onclick="GH.jntuhSubj(\'' + x.code + '\')">' + x.name + '</button>';
  }).join("") + '</div>';

  var body = "";
  var rep = cur && D.repeats[cur.code];
  if (rep) {
    body += '<div class="callout"><span class="c-ic">' + GH.icon("target", 15) + '</span><div><b>' + rep.subject + '</b> — repeated-question set mined from R' + rep.regs.join("/R").toUpperCase() + ' exams. The same models keep returning under R25. Study the <b>Study First</b> list until you can write each answer cold, then sweep the rest.</div></div>';
    body += '<div class="grid g2 mt14">' +
      '<div class="card"><div class="card-head"><span class="chip chip-red">Study FIRST</span><b>' + rep.studyFirst.length + ' topics</b></div><ul class="jntuh-topics jntuh-p1">' +
      rep.studyFirst.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></div>' +
      '<div class="card"><div class="card-head"><span class="chip chip-amber">Extra-high priority</span><b>' + rep.extraHigh.length + ' topics</b></div><ul class="jntuh-topics jntuh-p2">' +
      rep.extraHigh.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></div></div>';
    if (rep.all.length) {
      body += '<details class="card mt8 jntuh-det"><summary>Full repeated-question bank — ' + rep.all.length + ' questions</summary><ul class="jntuh-topics mt8">' +
        rep.all.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul></details>';
    }
  } else if (cur && D.repeatTopics[cur.code]) {
    var rt = D.repeatTopics[cur.code];
    body += '<div class="callout"><span class="c-ic">' + GH.icon("target", 15) + '</span><div><b>' + cur.name + '</b> — unit-wise most-repeated topics from R18/R22 JNTUH papers. For the full question text, pair this with the papers in the Sem Papers tab.</div></div>' +
      '<div class="grid g2 mt14">' + Object.keys(rt).map(function (u) {
        return '<div class="card"><div class="card-head"><span class="chip chip-accent">Unit ' + u + '</span></div><ul class="jntuh-topics">' + rt[u].map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></div>';
      }).join("") + '</div>';
  }

  /* guarantee sets */
  var gk = Object.keys(D.guarantees);
  if (gk.length) {
    body += '<div class="section-title mt14">"Guarantee" sets — R25 (near-certain repeats)</div><div class="grid g2">' +
      gk.map(function (code) {
        var g = D.guarantees[code];
        var nm = (D.structure["1-1"].concat(D.structure["1-2"]).filter(function (x) { return x.code === code; })[0] || { name: code }).name;
        return '<div class="card jntuh-guar"><div class="card-head"><span class="chip chip-green">GUARANTEE</span><b>' + nm + '</b></div><ul class="jntuh-topics">' +
          g.questions.map(function (q) { return '<li>' + q + '</li>'; }).join("") + '</ul>' +
          '<div class="small muted mt8">These four models have appeared in almost every recent paper. If you can write only four answers in this subject, write these.</div></div>';
      }).join("") + '</div>';
  }

  var how =
    '<div class="section-title mt14">How JNTUH repetition actually works</div>' +
    '<div class="card"><ul class="jntuh-topics">' +
    '<li><b>The model bank is small.</b> Each unit effectively draws from 8-15 recurring question models. Solve 5 years of papers and you have seen most of the bank — the exam becomes a memory of a pattern, not a surprise.</li>' +
    '<li><b>Cross-regulation transfer.</b> The repeated sets here are mined from R18/R22/R25 exams. Subjects did not change — Maths is still Matrices & Calculus, Chemistry is still water treatment and polymers. R25 keeps the same units, so old models keep returning.</li>' +
    '<li><b>Two-question cushion.</b> Because each unit offers 2 questions and you pick 1, you can safely ignore the least-repeated 30-40% of every unit. That is the whole trick behind "8-9 CGPA without reading the whole syllabus".</li>' +
    '<li><b>Where the data came from.</b> Unit-wise repeated-question sets compiled from JNTUH previous papers (R18/R22/R25) via the JNTUH Important Questions project, plus the official R25 syllabus and academic regulations. Verify any claim against the papers themselves in the Sem Papers tab.</li>' +
    '</ul></div>';

  return subjChips + body + how;
};
