/* GateBase v2 — quiz.js: interactive learning sessions (easy→hard unlocks), topic quizzes, GATE-mode quizzes */
window.GH = window.GH || {};

GH.quiz = GH.quiz || {};
GH.quiz.session = null;

GH.quiz.subjectStats = function () {
  var st = {};
  GH.state.quizHistory.forEach(function (h) {
    (h.detail || []).forEach(function (d) {
      var sid = d.subject; if (!sid) return;
      var diff = d.difficulty || "easy";
      var k = sid + "|" + diff;
      st[k] = st[k] || { t: 0, c: 0 };
      st[k].t++; if (d.ok) st[k].c++;
    });
  });
  return st;
};
GH.quiz.unlocked = function (sid) {
  var st = GH.quiz.subjectStats();
  var easy = st[sid + "|easy"] || { t: 0, c: 0 };
  var med = st[sid + "|medium"] || { t: 0, c: 0 };
  return {
    easy: true,
    medium: easy.t >= 4 && 100 * easy.c / easy.t >= 60,
    hard: med.t >= 4 && 100 * med.c / med.t >= 60
  };
};
GH.quiz.pool = function (sid, includeLocked) {
  var un = includeLocked ? { easy: true, medium: true, hard: true } : GH.quiz.unlocked(sid);
  return GH.DATA.QUESTIONS.filter(function (q) { return q.subject === sid && un[q.difficulty]; });
};

/* ---- mode openers ---- */
GH.quiz.open = function (mode) {
  if (mode === "topic") { GH.quiz.subjectPicker(); return; }
  if (mode === "gate") {
    var pool = GH.DATA.QUESTIONS.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; }
    GH.quiz.start({ mode: "gate", qs: pool.slice(0, 10), title: "GATE-style Quick Quiz" });
    return;
  }
  /* learning path: easy first across subjects, only unlocked levels, ordered by roadmap */
  var order = GH.DATA.ROADMAP.filter(function (r) { return r.subjects.length; }).map(function (r) { return r.subjects[0]; });
  order.unshift("ga");
  var qs = [], seen = {};
  ["easy", "medium", "hard"].forEach(function (diff) {
    order.forEach(function (sid) {
      var un = GH.quiz.unlocked(sid);
      if (!un[diff]) return;
      GH.DATA.QUESTIONS.forEach(function (q) {
        if (q.subject === sid && q.difficulty === diff && !seen[q.id]) { seen[q.id] = 1; qs.push(q); }
      });
    });
  });
  if (!qs.length) qs = GH.DATA.QUESTIONS.filter(function (q) { return q.difficulty === "easy"; });
  var offset = GH.state.quizHistory.length % Math.max(1, qs.length - 8);
  qs = qs.slice(offset).concat(qs.slice(0, offset));
  GH.quiz.start({ mode: "path", qs: qs.slice(0, 8), title: "Learning Session", subject: "mixed" });
};

GH.quiz.subjectPicker = function () {
  var html = '<div class="grid g2" style="max-height:56vh;overflow-y:auto">';
  GH.DATA.SYLLABUS.forEach(function (s) {
    var un = GH.quiz.unlocked(s.id);
    var n = GH.quiz.pool(s.id).length;
    html += '<div class="card tight" style="cursor:pointer" onclick="GH.quiz.startTopic(\'' + s.id + '\')">' +
      '<div class="row" style="justify-content:space-between;gap:8px"><b style="font-size:14px">' + s.name + '</b><span class="chip chip-gray">' + n + " Qs</span></div>" +
      '<div class="chip-row mt8" style="margin-top:8px">' +
      '<span class="chip chip-green">easy</span>' +
      (un.medium ? '<span class="chip chip-green">medium unlocked</span>' : '<span class="chip chip-gray" title="Score 60%+ on 4+ easy questions">medium locked</span>') +
      (un.hard ? '<span class="chip chip-green">hard unlocked</span>' : '<span class="chip chip-gray" title="Score 60%+ on 4+ medium questions">hard locked</span>') +
      '</div></div>';
  });
  GH.modal("Choose a subject", html + '</div>');
};

GH.quiz.startTopic = function (sid) {
  GH.closeModal();
  var pool = GH.quiz.pool(sid).slice();
  if (pool.length < 4) pool = GH.DATA.QUESTIONS.filter(function (q) { return q.subject === sid; });
  for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; }
  var qs = pool.slice(0, Math.min(8, pool.length));
  var sub = GH.subjectById(sid);
  GH.quiz.start({ mode: "topic", qs: qs, subject: sid, title: sub.name });
};

GH.quiz.start = function (cfg) {
  GH.quiz.session = { mode: cfg.mode, qs: cfg.qs, idx: 0, detail: [], correct: 0, gateScore: 0, title: cfg.title, subject: cfg.subject || "mixed", answered: false, picked: null };
  GH.quiz.render();
  document.getElementById("quizWrap").classList.add("open");
};

/* ---- rendering ---- */
GH.quiz.render = function () {
  var s = GH.quiz.session, el = document.getElementById("quizCard");
  if (!s) return;
  if (s.idx >= s.qs.length) { GH.quiz.summary(); return; }
  var q = s.qs[s.idx];
  var dots = s.qs.map(function (qq, i) {
    var cls = i < s.idx ? (s.detail[i] && s.detail[i].ok ? "ok" : "no") : i === s.idx ? "cur" : "";
    return '<i class="' + cls + '"></i>';
  }).join("");

  var body = "";
  if (q.type === "nat") {
    body = '<div class="nat-input"><input id="natAns" inputmode="decimal" placeholder="Type your answer" onkeydown="if(event.key===\'Enter\'){GH.quiz.answerNat()}"><button class="btn btn-primary" onclick="GH.quiz.answerNat()">Check</button></div>' +
      '<div id="feedback"></div>';
  } else {
    var letters = ["A", "B", "C", "D", "E"];
    body = q.options.map(function (o, i) {
      return '<button class="opt" data-i="' + i + '" onclick="GH.quiz.answerMcq(' + i + ')"><span class="o-key">' + letters[i] + '</span><span>' + GH.esc(o) + '</span></button>';
    }).join("") + '<div id="feedback"></div>';
  }

  el.innerHTML =
    '<div class="quiz-top"><div class="row" style="gap:10px"><b style="font-size:15px">' + GH.esc(s.title) + '</b><span class="chip chip-gray">' + (s.idx + 1) + " / " + s.qs.length + '</span></div>' +
    '<div class="row" style="gap:12px"><div class="dots">' + dots + '</div><button class="btn-icon" onclick="GH.quiz.close()">' + GH.icon("x", 17) + '</button></div></div>' +
    '<div class="qq">' + GH.esc(q.q) + '</div>' +
    '<div class="chip-row mb14" style="margin-bottom:14px"><span class="chip ' + (q.difficulty === "easy" ? "chip-green" : q.difficulty === "medium" ? "chip-amber" : "chip-red") + '">' + q.difficulty + '</span><span class="chip chip-gray">' + q.type.toUpperCase() + " · " + q.marks + " mark" + (q.marks > 1 ? "s" : "") + '</span><span class="chip chip-gray">' + ((GH.subjectById(q.subject) || {}).short || "") + '</span></div>' +
    body;
};

GH.quiz.answerMcq = function (i) {
  var s = GH.quiz.session; if (!s || s.answered) return;
  s.answered = true; s.picked = i;
  var q = s.qs[s.idx];
  var ok = Array.isArray(q.answer) ? q.answer.indexOf(i) >= 0 : i === q.answer;
  var letters = ["A", "B", "C", "D", "E"];
  document.querySelectorAll("#quizCard .opt").forEach(function (el) {
    var idx = Number(el.getAttribute("data-i"));
    var right = Array.isArray(q.answer) ? q.answer.indexOf(idx) >= 0 : idx === q.answer;
    if (right) el.classList.add("correct");
    else if (idx === i) el.classList.add("wrong");
    else el.classList.add("dim");
    el.disabled = true;
  });
  GH.quiz.grade(ok, q, "You picked " + letters[i] + (ok ? " — correct!" : ". Correct answer: " + letters[Array.isArray(q.answer) ? q.answer[0] : q.answer]));
};
GH.quiz.answerNat = function () {
  var s = GH.quiz.session; if (!s || s.answered) return;
  var inp = document.getElementById("natAns");
  var raw = (inp.value || "").trim();
  if (!raw) { inp.focus(); return; }
  s.answered = true;
  var q = s.qs[s.idx];
  var ok = GH.quiz.checkNat(raw, q.answer);
  inp.disabled = true;
  GH.quiz.grade(ok, q, ok ? "Correct!" : "The answer is " + q.answer);
};
GH.quiz.checkNat = function (raw, ans) {
  var a = parseFloat(raw), b = parseFloat(ans);
  if (!isNaN(a) && !isNaN(b)) return Math.abs(a - b) < 0.051;
  return String(raw).toLowerCase().trim() === String(ans).toLowerCase().trim();
};

GH.quiz.grade = function (ok, q, verdict) {
  var s = GH.quiz.session;
  if (ok) { s.correct++; if (s.mode === "gate") s.gateScore += q.marks; }
  else if (s.mode === "gate" && q.type === "mcq") s.gateScore -= q.marks === 1 ? 1 / 3 : 2 / 3;
  s.detail.push({ ok: ok, subject: q.subject, difficulty: q.difficulty, id: q.id });
  document.getElementById("feedback").innerHTML =
    '<div class="expl" style="margin-top:14px"><b>' + (ok ? "✓ Correct." : "✗ Not quite.") + '</b> ' + verdict + '<div style="margin-top:8px">' + GH.esc(q.explanation) + '</div></div>' +
    '<button class="btn btn-primary btn-block mt14" style="margin-top:14px" onclick="GH.quiz.next()">' + (s.idx + 1 >= s.qs.length ? "See results" : "Next question") + ' ' + GH.icon("arrowR", 15) + '</button>';
};
GH.quiz.next = function () {
  var s = GH.quiz.session;
  s.answered = false; s.picked = null; s.idx++;
  if (s.idx >= s.qs.length) { GH.quiz.finish(); return; }
  GH.quiz.render();
};

GH.quiz.finish = function () {
  var s = GH.quiz.session;
  GH.mutate(function (st) {
    st.quizHistory.push({ date: GH.todayStr(), mode: s.mode, subject: s.subject, total: s.qs.length, correct: s.correct, detail: s.detail });
  });
  GH.bumpActivity();
  GH.quiz.summary();
};
GH.quiz.summary = function () {
  var s = GH.quiz.session;
  var pct = Math.round(100 * s.correct / s.qs.length);
  var gateLine = s.mode === "gate" ? '<div class="small center mt8" style="margin-top:8px">GATE-scored: <b>' + (Math.round(s.gateScore * 100) / 100) + " / " + s.qs.reduce(function (x, q) { return x + q.marks; }, 0) + ' marks</b> (negative marking applied on MCQs)</div>' : "";
  var weak = [];
  s.detail.forEach(function (d) { if (!d.ok && weak.indexOf(d.subject) < 0) weak.push(d.subject); });
  var weakLine = weak.length ? '<div class="callout warn mt14" style="margin-top:14px"><span class="c-ic">' + GH.icon("target", 15) + '</span><div><b>Revise next:</b> ' + weak.map(function (w) { return (GH.subjectById(w) || {}).name || w; }).join(", ") + '. The AI Coach can point you to the exact sources — ask \u201Cresources for ' + ((GH.subjectById(weak[0]) || {}).name || "it") + '\u201D.</div></div>' : '<div class="callout mt14" style="margin-top:14px"><span class="c-ic">' + GH.icon("check", 15) + '</span><div>Clean sweep. That\u2019s how the exam will feel in Feb 2029.</div></div>';

  document.getElementById("quizCard").innerHTML =
    '<div class="quiz-top"><b style="font-size:15px">Session complete</b><button class="btn-icon" onclick="GH.quiz.close()">' + GH.icon("x", 17) + '</button></div>' +
    '<div class="center"><div class="quiz-score">' + pct + '%</div><div class="small">' + s.correct + " of " + s.qs.length + " correct" + '</div>' + gateLine + '</div>' +
    '<div class="row mt14" style="gap:8px;justify-content:center;flex-wrap:wrap">' +
    '<button class="btn btn-ghost" onclick="GH.quiz.again()">Go again</button>' +
    '<button class="btn btn-primary" onclick="GH.quiz.close();GH.go(\'progress\')">Done — see progress</button></div>' + weakLine;
};
GH.quiz.again = function () {
  var s = GH.quiz.session;
  GH.quiz.close();
  if (s.mode === "gate") GH.quiz.open("gate");
  else if (s.mode === "topic") GH.quiz.startTopic(s.subject);
  else GH.quiz.open("path");
};
GH.quiz.close = function () {
  document.getElementById("quizWrap").classList.remove("open");
  GH.quiz.session = null;
};
