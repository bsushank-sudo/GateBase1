/* GateBase v2 — app.js: core (state, storage, router, icons, helpers) + dashboard */
window.GH = window.GH || {};

/* ================= icons ================= */
GH.PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  book: '<path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17h16"/>',
  vault: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  layers: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
  chart: '<path d="M3 21h18"/><path d="M7 17v-6M12 17V7M17 17v-9"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="7" cy="18" r="2" fill="var(--surface)"/>',
  check: '<path d="M4 12l5 5L20 7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  pin: '<path d="M12 21s-7-5.7-7-11a7 7 0 0 1 14 0c0 5.3-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 13v6H5V6h6"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16.6 16.6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  chevD: '<path d="M6 9l6 6 6-6"/>',
  arrowR: '<path d="M4 12h14"/><path d="M13 5l7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  upload: '<path d="M12 16V5M7 10l5-5 5 5"/><path d="M4 19h16"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v5h-5"/>',
  flame: '<path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3.5C10 9 11 6 12 3z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/>',
  wifi: '<path d="M5 12a10 10 0 0 1 14 0"/><path d="M8.5 15.5a5 5 0 0 1 7 0"/><path d="M12 19h.01"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M9 14.2 7 22l5-3 5 3-2-7.8"/>',
  alert: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V13M12 16.5h.01"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.5h.01"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 15l.9 2.6L22.5 18l-2.6.9L19 21.5l-.9-2.6L15.5 18l2.6-.9z"/>',
  briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3"/>',
  terminal: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.5-4.8-3.5-5.6"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.7-4.7 4.2 1.3 6.1L12 16.8 6.4 19.8l1.3-6.1L3 9.5l6.3-.7z"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  grad: '<path d="M12 4 2 9l10 5 10-5-10-5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6V5M12 19v2.4M2.6 12H5M19 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/>',
  moon: '<path d="M20.2 13.1A8.2 8.2 0 0 1 10.9 3.8a8.2 8.2 0 1 0 9.3 9.3z"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M4 9v6M20 9v6M9 4h6M9 20h6M4 10h3M4 14h3M17 10h3M17 14h3M10 4v3M14 4v3M10 17v3M14 17v3"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 1 1 .8-8.9A5.5 5.5 0 0 1 18.4 11 3.5 3.5 0 0 1 17.5 18z"/>'
};
GH.icon = function (name, size) {
  return '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (GH.PATHS[name] || '') + '</svg>';
};

/* ================= theme (light / dark) ================= */
GH.THEME_KEY = "gatebase-theme";
GH.theme = {
  current: function () { return document.documentElement.classList.contains("dark") ? "dark" : "light"; },
  apply: function (t) {
    document.documentElement.classList.toggle("dark", t === "dark");
    try { localStorage.setItem(GH.THEME_KEY, t); } catch (e) {}
    ["themeIcon", "themeIcon2"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = GH.icon(t === "dark" ? "sun" : "moon", 17);
    });
  },
  toggle: function () { GH.theme.apply(GH.theme.current() === "dark" ? "light" : "dark"); },
  init: function () {
    var t = null;
    try { t = localStorage.getItem(GH.THEME_KEY); } catch (e) {}
    if (!t) t = (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    GH.theme.apply(t);
  }
};

/* ================= toast (lightweight confirmations) ================= */
GH.toast = function (text, openAI) {
  var t = document.getElementById("toast");
  if (!t) return;
  t.innerHTML = '<span class="t-ic">' + GH.icon("sparkles", 17) + '</span><span class="t-txt">' + GH.esc(text) + '</span>' +
    (openAI ? '<button class="t-btn" onclick="GH.chat.go()">Open AI Coach</button>' : '');
  t.classList.add("show");
  clearTimeout(GH._toastT);
  GH._toastT = setTimeout(function () { t.classList.remove("show"); }, 5200);
};

/* ================= state ================= */
GH.KEY = "gatebase-v2";
GH.DEFAULT = {
  settings: { name: "", pincode: "500085", city: "Kukatpally, Hyderabad" },
  roadmap: {}, ds: {}, topics: {},
  pyqAttempts: [], quizHistory: [], checkins: [],
  activity: {}, opps: {}, customOpps: [],
  newsCache: [], lastFetch: 0, lastCheckinAsk: 0, chatLog: []
};
GH.state = null;
GH.load = function () {
  try { GH.state = JSON.parse(localStorage.getItem(GH.KEY)) || null; } catch (e) { GH.state = null; }
  if (!GH.state || typeof GH.state !== "object") GH.state = JSON.parse(JSON.stringify(GH.DEFAULT));
  for (var k in GH.DEFAULT) if (!(k in GH.state)) GH.state[k] = JSON.parse(JSON.stringify(GH.DEFAULT[k]));
};
GH.save = function () { try { localStorage.setItem(GH.KEY, JSON.stringify(GH.state)); } catch (e) {} };
GH.mutate = function (fn) { fn(GH.state); GH.save(); GH.refreshNavBadges(); };
GH.bumpActivity = function () {
  var d = GH.todayStr();
  GH.state.activity[d] = (GH.state.activity[d] || 0) + 1;
  GH.save();
};

/* ================= utils ================= */
GH.esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
GH.todayStr = function () { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
GH.daysTo = function (iso) { return Math.ceil((new Date(iso + "T23:59:59+05:30") - new Date()) / 86400000); };
GH.fmtDate = function (iso) { var d = new Date(iso + (iso.length === 10 ? "T12:00:00" : "")); return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); };
GH.niceDate = function () { return new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
GH.SEMS = [
  { n: 1, start: "2026-08-01", end: "2026-12-31" }, { n: 2, start: "2027-01-01", end: "2027-05-31" },
  { n: 3, start: "2027-08-01", end: "2027-12-31" }, { n: 4, start: "2028-01-01", end: "2028-05-31" },
  { n: 5, start: "2028-08-01", end: "2028-12-31" }, { n: 6, start: "2029-01-01", end: "2029-05-31" },
  { n: 7, start: "2029-08-01", end: "2029-12-31" }, { n: 8, start: "2030-01-01", end: "2030-05-31" }
];
GH.semInfo = function () {
  var now = GH.todayStr();
  for (var i = 0; i < GH.SEMS.length; i++) {
    var s = GH.SEMS[i];
    if (now >= s.start && now <= s.end) return { n: s.n, label: "Semester " + s.n, end: s.end, endsIn: GH.daysTo(s.end) };
  }
  var y = new Date().getFullYear(), m = new Date().getMonth();
  return { n: 0, label: (m >= 5 && m <= 7 ? "Summer break" : "Semester break"), end: null, endsIn: 0 };
};
GH.subjectById = function (id) { for (var i = 0; i < GH.DATA.SYLLABUS.length; i++) if (GH.DATA.SYLLABUS[i].id === id) return GH.DATA.SYLLABUS[i]; return null; };
GH.topicById = function (id) { for (var i = 0; i < GH.DATA.SYLLABUS.length; i++) { var s = GH.DATA.SYLLABUS[i]; for (var j = 0; j < s.topics.length; j++) if (s.topics[j].id === id) return { topic: s.topics[j], subject: s }; } return null; };

/* progress computations (shared) */
GH.progress = {
  roadmapDone: function () { return GH.DATA.ROADMAP.filter(function (r) { return GH.state.roadmap[r.id]; }).length; },
  roadmapCurrent: function () { for (var i = 0; i < GH.DATA.ROADMAP.length; i++) if (!GH.state.roadmap[GH.DATA.ROADMAP[i].id]) return GH.DATA.ROADMAP[i]; return null; },
  dsDone: function () { return GH.DATA.DS_TRACK.filter(function (r) { return GH.state.ds[r.id]; }).length; },
  topics: function () {
    var total = 0, done = 0, learning = 0, mastered = 0;
    GH.DATA.SYLLABUS.forEach(function (s) { s.topics.forEach(function (t) { total++; var st = GH.state.topics[t.id]; if (st === "done" || st === "mastered") done++; if (st === "mastered") mastered++; if (st === "learning") learning++; }); });
    return { total: total, done: done, learning: learning, mastered: mastered };
  },
  pyq: function () {
    var years = {}, list = GH.state.pyqAttempts;
    list.forEach(function (a) { years[a.year] = true; });
    var scored = list.filter(function (a) { return typeof a.score === "number"; });
    var avg = scored.length ? Math.round(scored.reduce(function (x, a) { return x + a.score; }, 0) / scored.length) : null;
    var best = scored.length ? Math.max.apply(null, scored.map(function (a) { return a.score; })) : null;
    return { attemptedYears: Object.keys(years).length, attempts: list.length, avg: avg, best: best, list: list };
  },
  quiz: function () {
    var bySub = {}, totalQ = 0, totalC = 0;
    GH.state.quizHistory.forEach(function (h) { totalQ += h.total; totalC += h.correct; if (h.subject && h.subject !== "mixed") { bySub[h.subject] = bySub[h.subject] || { t: 0, c: 0 }; bySub[h.subject].t += h.total; bySub[h.subject].c += h.correct; } });
    var rows = [];
    for (var k in bySub) { var r = bySub[k]; rows.push({ id: k, name: (GH.subjectById(k) || {}).name || k, acc: Math.round(100 * r.c / r.t), t: r.t }); }
    rows.sort(function (a, b) { return a.acc - b.acc; });
    return { overall: totalQ ? Math.round(100 * totalC / totalQ) : null, count: GH.state.quizHistory.length, bySubject: rows, totalQ: totalQ };
  },
  streak: function () {
    var days = Object.keys(GH.state.activity), set = {};
    days.forEach(function (d) { set[d] = true; });
    var streak = 0, cur = new Date();
    var iso = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    if (!set[iso(cur)]) { cur.setDate(cur.getDate() - 1); if (!set[iso(cur)]) return 0; }
    while (set[iso(cur)]) { streak++; cur.setDate(cur.getDate() - 1); }
    return streak;
  },
  readiness: function () {
    var t = GH.progress.topics(), q = GH.progress.quiz(), p = GH.progress.pyq();
    var topics = t.total ? t.done / t.total : 0;
    var road = GH.progress.roadmapDone() / GH.DATA.ROADMAP.length;
    var ds = GH.progress.dsDone() / GH.DATA.DS_TRACK.length;
    var quiz = q.overall == null ? 0 : q.overall / 100;
    var pyq = Math.min(1, p.attemptedYears / 11);
    return Math.round(100 * (0.40 * topics + 0.25 * road + 0.15 * quiz + 0.10 * pyq + 0.10 * ds));
  }
};

/* svg helpers */
GH.ring = function (pct, size, stroke, color) {
  size = size || 62; stroke = stroke || 6; color = color || "var(--accent)";
  var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, Math.max(0, pct / 100)));
  return '<svg class="ring" width="' + size + '" height="' + size + '"><circle class="bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '" fill="none"/><circle class="fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '" fill="none" stroke="' + color + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '"/></svg>';
};
GH.ringWrap = function (pct, label, val) {
  return '<div class="ring-wrap"><div style="position:relative;width:62px;height:62px">' + GH.ring(pct) + '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13.5px">' + val + '</div></div><div class="r-lbl">' + label + '</div></div>';
};
GH.barRow = function (label, pct, right) {
  return '<div class="row" style="gap:12px;margin-bottom:10px"><div style="width:120px;font-size:12.5px;font-weight:650;color:var(--muted)" class="row">' + label + '</div><div class="bar"><i style="width:' + Math.min(100, pct) + '%"></i></div><div style="font-size:12px;font-weight:750;min-width:52px;text-align:right">' + right + '</div></div>';
};
GH.trendChip = function (t) {
  var map = { rising: ["chip-green", "↑ rising"], easing: ["chip-amber", "↓ easing"], volatile: ["chip-amber", "~ volatile"], stable: ["chip-gray", "stable"], fixed: ["chip-accent", "fixed"] };
  var m = map[t] || map.stable;
  return '<span class="chip ' + m[0] + '">' + m[1] + '</span>';
};

/* ================= nav / router ================= */
GH.NAV = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "roadmap", label: "Roadmap", icon: "map" },
  { id: "route500", label: "The 500 Route", icon: "target" },
  { id: "jntuh", label: "JNTUH Sem Command", icon: "grad" },
  { id: "syllabus", label: "Syllabus", icon: "book" },
  { id: "pyq", label: "PYQ Vault", icon: "vault" },
  { id: "tracks", label: "Parallel Tracks", icon: "layers" },
  { id: "resources", label: "Resources", icon: "link" },
  { id: "progress", label: "My Progress", icon: "chart" },
  { id: "updates", label: "Updates", icon: "bell" }
];
GH.currentView = "dashboard";
GH.viewState = {};  /* per-view ui state (tabs, filters) */
GH.views = {}; GH.after = {};

GH.renderNav = function () {
  var el = document.getElementById("nav");
  var html = '<div class="nav-label">Mission</div>';
  GH.NAV.forEach(function (n) {
    html += '<a class="nav-item' + (GH.currentView === n.id ? " active" : "") + '" onclick="GH.go(\'' + n.id + '\')">' + GH.icon(n.icon, 18) + '<span>' + n.label + '</span><span class="nav-badge" data-badge="' + n.id + '"></span></a>';
  });
  html += '<div class="nav-label">AI</div><a class="nav-item' + (GH.currentView === "ai" ? " active" : "") + '" onclick="GH.chat.go()">' + GH.icon("chat", 18) + '<span>AI Coach</span></a>';
  el.innerHTML = html;
  GH.refreshNavBadges();
};
GH.refreshNavBadges = function () {
  if (!document.querySelector("[data-badge]")) return;
  var b = {
    roadmap: GH.progress.roadmapDone() + "/" + GH.DATA.ROADMAP.length,
    tracks: GH.progress.dsDone() + "/" + GH.DATA.DS_TRACK.length,
    pyq: GH.progress.pyq().attemptedYears + "/11",
    syllabus: GH.progress.topics().done + "/" + GH.progress.topics().total,
    progress: GH.progress.streak() ? GH.progress.streak() + "d" : ""
  };
  document.querySelectorAll("[data-badge]").forEach(function (el) {
    var v = b[el.getAttribute("data-badge")]; el.textContent = v || ""; el.style.display = v ? "" : "none";
  });
};
GH.go = function (view) {
  GH.currentView = view;
  document.body.classList.toggle("in-ai", view === "ai");
  document.querySelectorAll(".nav-item").forEach(function (el) { el.classList.remove("active"); });
  GH.renderNav();
  GH.toggleSidebar(false);
  var known = { ai: "AI Coach", dashboard: "Dashboard" };
  var title = (GH.NAV.find(function (n) { return n.id === view; }) || {}).label || known[view] || "GateBase";
  document.getElementById("topbarTitle").textContent = title;
  document.title = title + " · GateBase";
  GH.refresh();
  window.scrollTo(0, 0);
};
GH.refresh = function () {
  var v = GH.views[GH.currentView];
  document.getElementById("view").innerHTML = v ? v() : '<div class="empty">Module not found.</div>';
  if (GH.after[GH.currentView]) GH.after[GH.currentView]();
  GH.refreshNavBadges();
};

/* ================= drawer / modal / sidebar ================= */
GH.drawer = function (title, html) {
  document.getElementById("drawer").innerHTML = '<div class="drawer-in"><button class="btn-icon drawer-close" onclick="GH.closeDrawer()">' + GH.icon("x", 18) + '</button>' + title + html + '</div>';
  document.getElementById("drawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("open");
};
GH.closeDrawer = function () { document.getElementById("drawer").classList.remove("open"); document.getElementById("drawerBackdrop").classList.remove("open"); };
GH.modal = function (title, bodyHtml, actionsHtml) {
  var m = document.getElementById("modal");
  m.innerHTML = '<h2>' + title + '</h2>' + bodyHtml + '<div class="modal-actions">' + (actionsHtml || '<button class="btn btn-ghost" onclick="GH.closeModal()">Close</button>') + '</div>';
  document.getElementById("modalWrap").classList.add("open");
};
GH.closeModal = function () { document.getElementById("modalWrap").classList.remove("open"); };
GH.toggleSidebar = function (force) {
  var sb = document.getElementById("sidebar"), bd = document.getElementById("sidebarBackdrop");
  var open = typeof force === "boolean" ? force : !sb.classList.contains("open");
  sb.classList.toggle("open", open); bd.classList.toggle("open", open);
};

/* ================= settings ================= */
GH.openSettings = function () {
  GH.modal("Settings",
    '<div class="field"><label>Your name (optional)</label><input id="setName" value="' + GH.esc(GH.state.settings.name) + '" placeholder="What should the AI coach call you?"></div>' +
    '<div class="field"><label>Pincode (opportunity reachability)</label><input id="setPin" value="' + GH.esc(GH.state.settings.pincode) + '"></div>' +
    '<div class="field"><label>Area / City</label><input id="setCity" value="' + GH.esc(GH.state.settings.city) + '"></div>' +
    '<div class="callout mt8"><span class="c-ic">' + GH.icon("info", 17) + '</span><div>Progress lives in this browser (localStorage). Export a backup file regularly — especially before clearing browser data or switching devices.</div></div>',
    '<button class="btn btn-ghost" onclick="GH.exportData()">' + GH.icon("download", 15) + 'Export backup</button>' +
    '<button class="btn btn-ghost" onclick="document.getElementById(\'importFile\').click()">' + GH.icon("upload", 15) + 'Import</button>' +
    '<button class="btn btn-soft" onclick="GH.saveSettings()">Save</button>');
};
GH.saveSettings = function () {
  GH.mutate(function (s) {
    s.settings.name = document.getElementById("setName").value.trim();
    s.settings.pincode = document.getElementById("setPin").value.trim() || "500085";
    s.settings.city = document.getElementById("setCity").value.trim() || "Kukatpally, Hyderabad";
  });
  GH.closeModal(); GH.refresh();
};
GH.exportData = function () {
  var blob = new Blob([JSON.stringify(GH.state, null, 2)], { type: "application/json" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "gatebase-backup-" + GH.todayStr() + ".json";
  a.click(); URL.revokeObjectURL(a.href);
};
GH.importData = function (input) {
  var f = input.files[0]; if (!f) return;
  var r = new FileReader();
  r.onload = function () {
    try {
      var parsed = JSON.parse(r.result);
      if (!parsed || typeof parsed !== "object" || !("settings" in parsed)) throw new Error("bad");
      GH.state = parsed; GH.save(); GH.closeModal(); GH.refresh();
      GH.chat && GH.chat.bot("Backup restored. Everything is back where you left it.");
    } catch (e) { alert("That file is not a valid GateBase backup."); }
  };
  r.readAsText(f);
};
GH.resetData = function () {
  if (!confirm("Reset ALL progress in this browser? This cannot be undone (export a backup first).")) return;
  GH.state = JSON.parse(JSON.stringify(GH.DEFAULT)); GH.save(); GH.closeModal(); GH.refresh();
};

/* ================= online status ================= */
GH.online = function () { return navigator.onLine; };
GH.HOSTED = function () { return location.protocol === "http:" || location.protocol === "https:"; };
GH.renderNetPill = function () {
  var el = document.getElementById("netPill");
  if (!el) return;
  el.className = "net-pill" + (GH.online() ? "" : " off");
  el.innerHTML = '<span class="dot"></span>' + (GH.online() ? "online" : "offline");
};

/* ================= check-in engine ================= */
GH.checkinDue = function () { return Date.now() - (GH.state.lastCheckinAsk || 0) > 22 * 3600 * 1000; };
GH.markCheckinAsked = function () { GH.mutate(function (s) { s.lastCheckinAsk = Date.now(); }); };
GH.lastActivityDate = function () {
  var days = Object.keys(GH.state.activity).sort();
  return days.length ? days[days.length - 1] : null;
};

/* ================= DASHBOARD ================= */
GH.views.dashboard = function () {
  var ex = GH.DATA.EXAMS, sem = GH.semInfo(), pr = GH.progress;
  var d29 = GH.daysTo(ex.primary.date), d30 = GH.daysTo(ex.backup.date);
  var t = pr.topics(), q = pr.quiz(), p = GH.progress.pyq();
  var streak = pr.streak(), current = pr.roadmapCurrent();
  var name = GH.state.settings.name ? (", " + GH.state.settings.name) : "";
  var hour = new Date().getHours();
  var greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  /* activity bars: last 14 days */
  var maxA = 1, vals = [];
  for (var i = 13; i >= 0; i--) {
    var d = new Date(); d.setDate(d.getDate() - i);
    var iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    var v = GH.state.activity[iso] || 0; vals.push({ v: v, today: i === 0 }); maxA = Math.max(maxA, v);
  }
  var bars = vals.map(function (x) { return '<i class="' + (x.today ? "today" : x.v ? "hot" : "") + '" style="height:' + Math.max(6, 100 * x.v / maxA) + '%" title="' + x.v + ' actions"></i>'; }).join("");

  /* next milestone */
  var ms = GH.DATA.SEMESTER.milestones.find(function (m) { return new Date(m.iso) >= new Date(GH.todayStr()); }) || GH.DATA.SEMESTER.milestones[GH.DATA.SEMESTER.milestones.length - 1];

  /* banner */
  var banner = "";
  if (GH.checkinDue()) {
    var last = GH.lastActivityDate();
    banner = '<div class="banner"><div class="b-main"><div class="b-title">' + GH.icon("sparkles", 16) + ' Time for a progress check-in</div><div class="b-sub">' + (last ? "Your last logged activity was " + GH.fmtDate(last) + "." : "Tell the AI Coach what you have been working on.") + ' Tell me what you finished — I will update everything.</div></div><button class="btn" onclick="GH.checkinFlow()">Tell AI Coach</button></div>';
  }

  var modules = [
    { id: "route500", icon: "target", color: "var(--red)", name: "The 500 Route", sub: GH.DATA.ROUTE500.sim.winners + " of " + GH.DATA.ROUTE500.sim.agents + " agents made it · " + GH.DATA.ROUTE500.organic.stories.length + " real toppers confirm the route", pct: null },
    { id: "jntuh", icon: "grad", color: "var(--c-amber)", name: "JNTUH Sem Command", sub: "R25 · 223 paper links · repeated models for 8-9 CGPA", pct: null },
    { id: "roadmap", icon: "map", color: "var(--accent)", name: "Roadmap", sub: pr.roadmapDone() + " of " + GH.DATA.ROADMAP.length + " steps done", pct: 100 * pr.roadmapDone() / GH.DATA.ROADMAP.length, right: pr.roadmapDone() + "/" + GH.DATA.ROADMAP.length },
    { id: "syllabus", icon: "book", color: "var(--green)", name: "Syllabus", sub: t.done + " of " + t.total + " topics · " + t.learning + " in progress", pct: 100 * t.done / t.total, right: t.done + "/" + t.total },
    { id: "pyq", icon: "vault", color: "var(--c-amber)", name: "PYQ Vault", sub: p.attemptedYears + " of 11 real papers attempted", pct: 100 * p.attemptedYears / 11, right: p.attemptedYears + "/11" },
    { id: "tracks", icon: "layers", color: "var(--c-cyan)", name: "Parallel Tracks", sub: "DevSecOps " + pr.dsDone() + "/" + GH.DATA.DS_TRACK.length + " · opportunity radar", pct: 100 * pr.dsDone() / GH.DATA.DS_TRACK.length, right: pr.dsDone() + "/" + GH.DATA.DS_TRACK.length },
    { id: "resources", icon: "link", color: "var(--c-violet)", name: "Resources", sub: "Zero-cost library with live links", pct: null },
    { id: "progress", icon: "chart", color: "var(--red)", name: "My Progress", sub: q.count + " quiz sessions · " + (q.overall == null ? "no data" : q.overall + "% accuracy"), pct: q.overall == null ? 0 : q.overall, right: q.overall == null ? "" : q.overall + "%" },
    { id: "updates", icon: "bell", color: "var(--c-slate)", name: "Updates", sub: GH.state.newsCache.length ? GH.state.newsCache.length + " updates cached" : "GATE news & schedule watch", pct: null },
    { id: "ai", icon: "chat", color: "var(--accent)", name: "AI Coach", sub: "Check-ins · opportunity radar · syllabus Q&A", pct: null, go: "chat" }
  ];
  var modHtml = modules.map(function (m) {
    return '<div class="mod-card" onclick="' + (m.go ? "GH.chat.go()" : "GH.go('" + m.id + "')") + '">' +
      '<div class="mod-ic" style="background:color-mix(in srgb,' + m.color + ' 10%,transparent);color:' + m.color + '">' + GH.icon(m.icon, 19) + '</div>' +
      '<div class="mod-name">' + m.name + '</div><div class="mod-sub">' + m.sub + '</div>' +
      (m.pct !== null ? '<div class="mod-bar"><div class="bar" style="height:5px"><i style="background:' + m.color + '"></i></div>' + (m.right ? m.right : "") + '</div>' : "") +
      '</div>';
  }).join("");

  return banner +
  '<div class="page-head"><div><h1>' + greet + name + '</h1><p>' + GH.niceDate() + " · " + sem.label + " · " + GH.esc(GH.state.settings.city) + '</p></div>' +
  '<button class="btn btn-soft" onclick="GH.chat.go()">' + GH.icon("chat", 16) + 'AI Coach</button></div>' +

  '<div class="grid g4">' +
  '<div class="card stat"><div class="lbl">GATE 2029 · primary</div><div class="num">' + d29 + '<small> days</small></div><div class="sub">Expected 3-4 & 10-11 Feb 2029 · your 6th sem</div></div>' +
  '<div class="card stat"><div class="lbl">GATE 2030 · backup</div><div class="num">' + d30 + '<small> days</small></div><div class="sub">Feb 2030 · only if 2029 misses the band</div></div>' +
  '<div class="card stat"><div class="lbl">' + (sem.n ? sem.label : "Break") + '</div><div class="num">' + (sem.n ? sem.endsIn + '<small> days left</small>' : "—") + '</div><div class="sub">Batch 2026-2030 · MRCE CSE</div></div>' +
  '<div class="card stat"><div class="lbl">Study streak</div><div class="num">' + streak + '<small> days</small></div><div class="sub">' + (streak ? "Keep the flame alive." : "Log anything today to start one.") + '</div></div>' +
  '</div>' +

  '<div class="grid g2">' +
  '<div class="card"><div class="card-head"><h2>Today\u2019s focus</h2><span class="chip chip-accent">Step ' + (current ? current.n : 16) + '</span></div>' +
  (current ? '<div class="step-title" style="font-size:16px">' + current.title + '</div><p class="mt8" style="font-size:13.5px">' + current.why.split(". ")[0] + '.</p><div class="row wrap mt14"><button class="btn btn-primary" onclick="GH.openStep(\'' + current.id + '\')">Open step ' + GH.icon("arrowR", 15) + '</button><span class="chip chip-gray">' + current.phase + '</span></div>'
   : '<div class="step-title" style="font-size:16px">All 16 steps complete</div><p class="mt8" style="font-size:13.5px">Everything on the path is marked done. Run mock laps in the PYQ Vault and keep the error notebook sharp.</p><div class="mt14"><button class="btn btn-primary" onclick="GH.go(\'pyq\')">Open PYQ Vault</button></div>') +
  '</div>' +
  '<div class="card"><div class="card-head"><h2>Next milestone</h2><span class="chip chip-gray">' + (GH.daysTo(ms.iso) > 0 ? GH.daysTo(ms.iso) + " days" : "now") + '</span></div>' +
  '<div class="ms-label" style="font-size:15px;font-weight:700">' + ms.label + '</div><p class="mt8" style="font-size:13.5px">Pass condition: ' + ms.pass + '</p><div class="row mt14"><button class="btn btn-ghost" onclick="GH.go(\'roadmap\')">Full timeline ' + GH.icon("arrowR", 14) + '</button></div></div>' +
  '</div>' +

  '<div class="card"><div class="card-head"><h2>My analytics</h2><button class="link-plain" onclick="GH.go(\'progress\')">Full progress →</button></div>' +
  '<div class="row wrap" style="gap:26px;justify-content:space-between">' +
  '<div class="ring-wrap">' + '<div style="position:relative;width:78px;height:78px">' + GH.ring(pr.readiness(), 78, 7) + '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px">' + pr.readiness() + '%</div></div><div class="r-lbl">Overall readiness</div></div>' +
  GH.ringWrap(100 * pr.roadmapDone() / GH.DATA.ROADMAP.length, "Roadmap", pr.roadmapDone() + "/" + GH.DATA.ROADMAP.length) +
  GH.ringWrap(100 * t.done / t.total, "Syllabus topics", t.done + "/" + t.total) +
  GH.ringWrap(100 * p.attemptedYears / 11, "PYQ papers", p.attemptedYears + "/11") +
  GH.ringWrap(100 * pr.dsDone() / GH.DATA.DS_TRACK.length, "DevSecOps", pr.dsDone() + "/" + GH.DATA.DS_TRACK.length) +
  '<div style="flex:1;min-width:170px"><div class="small" style="font-weight:750;margin-bottom:8px">LAST 14 DAYS</div><div class="act-bars">' + bars + '</div></div>' +
  '</div></div>' +

  '<div class="section-title">Modules</div><div class="grid g4">' + modHtml + '</div>';
};

GH.checkinFlow = function () { GH.markCheckinAsked(); GH.chat.go(true); };

/* ================= init ================= */
GH.init = function () {
  GH.theme.init();
  GH.load();
  ["menuIcon", "chatBtnIcon", "fabIcon"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = GH.icon(id === "menuIcon" ? "menu" : "chat", id === "menuIcon" ? 20 : 18);
  });
  GH.renderNav();
  GH.renderNetPill();
  window.addEventListener("online", function () { GH.renderNetPill(); GH.refresh(); GH.chat && GH.chat.updateMode(); });
  window.addEventListener("offline", function () { GH.renderNetPill(); GH.refresh(); GH.chat && GH.chat.updateMode(); });
  GH.go("dashboard");
  if (GH.chat && GH.chat.boot) GH.chat.boot();
};
