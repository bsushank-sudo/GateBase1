/* GateBase v2 — views-study.js: syllabus explorer (13 subjects, 76 topics, status tracking) */
window.GH = window.GH || {};

GH.viewState.syllabus = GH.viewState.syllabus || { q: "", tier: 0, open: {} };

GH.syllabusSearch = function (v) { GH.viewState.syllabus.q = v; GH.refreshSyllabus(); };
GH.syllabusTier = function (t) { GH.viewState.syllabus.tier = t; GH.refresh(); };
GH.syllabusToggle = function (id) { GH.viewState.syllabus.open[id] = !GH.viewState.syllabus.open[id]; GH.refresh(); };
GH.refreshSyllabus = function () {
  var el = document.getElementById("view"); el.innerHTML = GH.views.syllabus(); GH.after.syllabus();
  var input = document.getElementById("sylSearch"); if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
};

GH.TOPIC_CYCLE = ["todo", "learning", "done", "mastered"];
GH.cycleTopic = function (topicId, ev) {
  if (ev) ev.stopPropagation();
  var cur = GH.state.topics[topicId] || "todo";
  var idx = GH.TOPIC_CYCLE.indexOf(cur);
  var next = GH.TOPIC_CYCLE[(idx + 1) % 4];
  GH.mutate(function (s) { if (next === "todo") delete s.topics[topicId]; else s.topics[topicId] = next; });
  if (next !== "todo") GH.bumpActivity();
  GH.refresh();
};
GH.topicChip = function (st) {
  return { todo: '<span class="chip chip-gray">not started</span>', learning: '<span class="chip chip-amber">learning</span>', done: '<span class="chip chip-green">done</span>', mastered: '<span class="chip chip-green">mastered</span>' }[st || "todo"];
};

GH.views.syllabus = function () {
  var vs = GH.viewState.syllabus;
  var t = GH.progress.topics();
  var tiers = [
    { v: 0, label: "All subjects" }, { v: 1, label: "Tier 1 · Backbone" }, { v: 2, label: "Tier 2 · Core" }, { v: 3, label: "Tier 3 · Cheap marks" }
  ];

  var html =
    '<div class="page-head"><div><h1>Syllabus Explorer</h1><p>Every topic GATE can ask, with 10-year frequency and your mastery status. Click a topic for details.</p></div>' +
    '<span class="chip chip-accent" style="padding:8px 14px">' + t.done + "/" + t.total + ' topics done</span></div>' +
    '<div class="row wrap" style="gap:12px;margin-bottom:16px"><div class="row" style="flex:1;min-width:240px;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:4px 4px 4px 12px;gap:8px">' + GH.icon("search", 17) +
    '<input id="sylSearch" value="' + GH.esc(vs.q) + '" placeholder="Search topics — try \u2018pumping lemma\u2019, \u2018cache\u2019, \u2018Bayes\u2019…" oninput="GH.syllabusSearch(this.value)" style="border:none;outline:none;flex:1;padding:9px 0;background:transparent"></div></div>' +
    '<div class="filters">' + tiers.map(function (x) { return '<button class="fchip' + (vs.tier === x.v ? " on" : "") + '" onclick="GH.syllabusTier(' + x.v + ')">' + x.label + "</button>"; }).join("") + "</div>";

  var any = false;
  GH.DATA.SYLLABUS.forEach(function (s) {
    if (vs.tier && s.tier !== vs.tier) return;
    var q = vs.q.toLowerCase();
    var topics = s.topics.filter(function (tp) {
      if (!q) return true;
      return (tp.name + " " + tp.asks + " " + s.name).toLowerCase().indexOf(q) >= 0;
    });
    if (q && !topics.length && (s.name + " " + s.insight).toLowerCase().indexOf(q) < 0) return;
    any = true;
    var doneCount = s.topics.filter(function (tp) { var st = GH.state.topics[tp.id]; return st === "done" || st === "mastered"; }).length;
    var open = vs.open[s.id] || (q && topics.length > 0);

    html += '<div class="subject"><div class="subject-head" onclick="GH.syllabusToggle(\'' + s.id + '\')">' +
      '<div style="flex:1;min-width:0"><div class="s-name">' + s.name + '</div><div class="s-meta">' + s.marksAvg + ' avg marks · ' + s.marksRange + ' · ' + s.hours + ' · ' + s.window + '</div></div>' +
      '<div class="row" style="gap:7px">' + GH.trendChip(s.trend) + '<span class="chip ' + (s.tier === 1 ? "chip-green" : s.tier === 2 ? "chip-accent" : "chip-gray") + '">Tier ' + s.tier + '</span></div>' +
      '<div class="progress-line" style="width:110px"><div class="bar green" style="height:6px"><i style="width:' + (100 * doneCount / s.topics.length) + '%"></i></div><span style="font-size:11px;font-weight:750">' + doneCount + "/" + s.topics.length + '</span></div>' +
      '<span class="chev">' + GH.icon(open ? "chevD" : "chevR", 17) + '</span></div>';

    if (open) {
      html += '<div class="subject-body"><p style="font-size:13px;padding:14px 0 6px">' + s.insight + '</p>';
      topics.forEach(function (tp) {
        var st = GH.state.topics[tp.id] || "todo";
        html += '<div class="topic-row"><div class="topic-main" onclick="GH.topicDetail(\'' + tp.id + '\')">' +
          '<div class="topic-name">' + tp.name + '</div><div class="topic-asks">' + tp.asks + '</div></div>' +
          (tp.frequency ? '<span class="chip chip-accent" title="How often this appears in past papers">' + tp.frequency + '</span>' : "") +
          '<span class="chip chip-gray">' + tp.difficulty + '</span>' +
          '<button class="status-btn ' + st + '" title="' + st + '" onclick="GH.cycleTopic(\'' + tp.id + '\',event)">' + (st === "todo" ? GH.icon("plus", 14) : st === "learning" ? GH.icon("clock", 14) : st === "done" ? GH.icon("check", 14) : GH.icon("star", 14)) + '</button></div>';
      });
      html += '</div>';
    }
    html += '</div>';
  });
  if (!any) html += '<div class="empty">No topics match \u2018' + GH.esc(vs.q) + '\u2019.</div>';
  return html;
};

GH.topicDetail = function (topicId) {
  var f = GH.topicById(topicId);
  if (!f) return;
  var tp = f.topic, s = f.subject;
  var step = GH.DATA.ROADMAP.find(function (r) { return r.subjects.indexOf(s.id) >= 0; });
  var res = step ? step.resources.slice(0, 3).map(function (r) {
    return (r.url ? '<a class="res-card" href="' + r.url + '" target="_blank" rel="noopener">' : '<div class="res-card">') +
      '<div class="res-ic">' + GH.icon(r.url ? "external" : "book", 16) + '</div><div class="res-main"><div class="res-name">' + r.name + '</div></div>' + (r.url ? GH.icon("external", 15) : "") + (r.url ? '</a>' : '</div>');
  }).join("") : "";

  GH.modal(tp.name,
    '<div class="chip-row" style="margin:4px 0 14px"><span class="chip chip-accent">' + s.name + '</span><span class="chip chip-gray">' + tp.difficulty + '</span>' + (tp.frequency ? '<span class="chip chip-accent">' + tp.frequency + '</span>' : "") + GH.topicChip(GH.state.topics[tp.id]) + '</div>' +
    '<div class="kv"><div><div class="k">What GATE asks</div><div class="v" style="font-weight:500;font-size:13.5px">' + tp.asks + '</div></div>' +
    '<div><div class="k">Mastery target</div><div class="v" style="font-weight:500;font-size:13.5px">' + tp.mastery + '</div></div>' +
    '<div style="grid-column:1/-1"><div class="k">Subject weight</div><div class="v" style="font-weight:500;font-size:13.5px">' + s.name + ' · ' + s.marksAvg + ' avg marks (' + s.marksRange + ')</div></div></div>' +
    (res ? '<h3 style="margin:6px 0 10px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--faint)">Best free sources</h3>' + res : ""),
    '<button class="btn btn-ghost" onclick="GH.closeModal();GH.go(\'pyq\');GH.viewState.pyq={tab:\'practice\',subject:\'' + s.id + '\'};GH.refresh();">' + GH.icon("play", 15) + 'Practice this subject</button>' +
    '<button class="btn btn-primary" onclick="GH.cycleTopic(\'' + tp.id + '\')">Advance status →</button>');
};
