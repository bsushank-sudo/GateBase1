/* GateBase v2.1 — ai.js: the AI Coach engine. Progress intake in plain English,
   syllabus Q&A, today-plans, opportunity help. Works fully offline; deeper answers online when hosted.
   v2.1: the coach lives in a full AI module (views-ai.js) — this engine binds to it. */
window.GH = window.GH || {};

GH.chat = {
  el: {}, intake: false,
  WELCOME: "Welcome to your mission control. I'm the AI Coach — the offline brain is always on, and you can plug in a bigger one.\n\nWhat I do:\n• **Answer like detailed notes** — concepts, strategy, PYQ walkthroughs\n• **Track your progress** — \"finished pointers in C\" or \"solved GATE 2020, got 52\" and I update everything\n• **Plan your day** — \"what should I study today?\"\n• **Explain any practice question** — \"explain DS question 12\"\n\nFor deeper, ChatGPT-style notes: **Connect an AI** (top bar) — a local model on your own machine (free, private — great on a 4 GB GPU with the right model) or a cloud key. Opportunity hunting lives in the **Radar** module; I cross-check your finds here.\n\nTwo targets, one mission: **GATE Feb 2029** first, **GATE Feb 2030** as backup.",
  boot: function () {
    GH.state.chatLog = GH.state.chatLog || [];
    if (!GH.state.chatLog.length) {
      GH.state.chatLog.push({ role: "bot", text: this.WELCOME });
      GH.save();
    }
  },
  /* bind the engine to the AI module DOM (re-run after every module render) */
  bind: function () {
    this.el = { msgs: document.getElementById("aiMsgs"), chips: document.getElementById("aiChips"), input: document.getElementById("aiInput"), mode: document.getElementById("aiMode") };
    this.renderChips();
    this.updateMode();
    this.scroll();
  },
  /* every AI entry point lands in the full AI module — never a corner popup */
  go: function (intake) {
    if (GH.currentView !== "ai") GH.go("ai"); else this.focus();
    if (intake) this.startIntake();
  },
  focus: function () { var self = this; setTimeout(function () { if (self.el.input) self.el.input.focus(); }, 130); },
  startIntake: function () {
    var last = GH.lastActivityDate();
    var name = GH.state.settings.name ? ", " + GH.state.settings.name : "";
    var since = last ? " since " + GH.fmtDate(last) : " so far";
    this.bot("Check-in time" + name + "!" + (last ? "" : " Let's log your first activity.") + "\n\nWhat have you completed" + since + "? Plain English works:\n• \"finished pointers in C\"\n• \"completed the Linux module\"\n• \"solved the GATE 2020 paper, got 52\"\n• \"learned tree traversals\"");
    this.intake = true;
    this.focus();
  },
  updateMode: function () {
    var el = this.el.mode;
    if (!el) return;
    if (GH.llm.active()) {
      el.innerHTML = '<span class="dot on"></span>' + GH.esc(GH.llm.def().label) + " · " + GH.esc(GH.state.llm.model || "");
      el.className = "ai-status on";
    } else {
      el.innerHTML = '<span class="dot"></span>offline brain · always on';
      el.className = "ai-status";
    }
  },
  renderChips: function () {
    if (!this.el.chips) return;
    var chips = [];
    if (!GH.llm.active()) chips.push({ t: "Connect an AI (local or cloud)", fn: "GH.ai.setupDrawer()" });
    else chips.push({ t: "Explain OS question 3", fn: "" });
    GH.DATA.QUICK.slice(0, 6).forEach(function (c) { chips.push({ t: c, fn: "" }); });
    chips = chips.slice(0, 7);
    this.el.chips.innerHTML = chips.map(function (c) {
      return '<button class="chip"' + (c.fn ? ' onclick="' + c.fn + '" style="border-color:var(--accent);color:var(--accent)"' : ' onclick="GH.chat.sendChip(this)"') + '>' + GH.esc(c.t) + "</button>";
    }).join("");
  },
  sendChip: function (el) { this.el.input.value = el.textContent; this.send(); },
  send: function () {
    var txt = this.el.input.value.trim();
    if (!txt) return;
    if (GH.llm.streaming) { GH.llm.stop(); return; }
    this.el.input.value = "";
    this.user(txt);
    this.focus();
    var quick = GH.ai.quick(txt);
    if (quick) {
      if (quick.kind === "pyq" && GH.llm.active()) {
        GH.llm.chatStream(txt, quick.pyqCtx);
        return;
      }
      var self = this;
      this.typing();
      setTimeout(function () {
        self.removeTyping();
        self.bot(quick.res.reply, quick.res.links);
        if (quick.res.after) quick.res.after();
      }, 380);
      return;
    }
    if (GH.llm.active()) { GH.llm.chatStream(txt); return; }
    var self2 = this;
    this.typing();
    setTimeout(function () {
      self2.removeTyping();
      var res = GH.ai.respond(txt);
      self2.bot(res.reply, res.links);
      if (res.after) res.after();
    }, 420);
  },
  typing: function () {
    if (!this.el.msgs) return;
    var t = document.createElement("div");
    t.className = "msg bot typing"; t.id = "typingMsg"; t.textContent = "Coach is thinking…";
    this.el.msgs.appendChild(t); this.scroll();
  },
  removeTyping: function () { var t = document.getElementById("typingMsg"); if (t) t.remove(); },
  fmt: function (text) { return GH.md(text); },
  paint: function (role, text, links, skipLog) {
    if (!skipLog) {
      GH.state.chatLog.push({ role: role, text: text, links: links });
      if (GH.state.chatLog.length > 80) GH.state.chatLog = GH.state.chatLog.slice(-80);
      GH.save();
    }
    /* paint only when the AI module is on screen; the log always records */
    if (!this.el.msgs || !document.body.contains(this.el.msgs)) return;
    var d = document.createElement("div");
    d.className = "msg " + (role === "user" ? "user" : "bot");
    d.innerHTML = this.fmt(text);
    if (links && links.length) {
      var row = document.createElement("div");
      links.forEach(function (l) {
        var a = document.createElement("a");
        a.className = "m-link"; a.href = l.url; a.target = "_blank"; a.rel = "noopener";
        a.innerHTML = GH.icon(l.icon || "external", 13) + " " + GH.esc(l.label);
        row.appendChild(a);
      });
      d.appendChild(row);
    }
    this.el.msgs.appendChild(d);
    this.scroll();
  },
  bot: function (text, links) { this.paint("bot", text, links); },
  user: function (text) { this.paint("user", text); },
  scroll: function () { var m = this.el.msgs; if (!m) return; setTimeout(function () { m.scrollTop = m.scrollHeight; }, 30); },

  /* ---------- streaming LLM message lifecycle ---------- */
  streamEls: function () {
    return { root: document.getElementById("streamMsg"), note: document.getElementById("streamNote"), body: document.getElementById("streamBody"), think: document.getElementById("streamThink") };
  },
  streamingBegin: function (p) {
    if (!this.el.msgs) return;
    this.removeTyping();
    var d = document.createElement("div");
    d.className = "msg bot streaming"; d.id = "streamMsg";
    d.innerHTML = '<div class="s-note" id="streamNote">Connecting to ' + GH.esc(p.label) + '…</div>' +
      '<div class="s-think" id="streamThink" style="display:none"></div>' +
      '<div class="s-body" id="streamBody"><span class="s-cursor"></span></div>';
    this.el.msgs.appendChild(d);
    var sendBtn = document.getElementById("aiSend");
    if (sendBtn) { sendBtn.classList.add("stop"); sendBtn.innerHTML = GH.icon("x", 17); sendBtn.setAttribute("aria-label", "Stop"); }
    this.scroll();
  },
  streamNote: function (text) {
    var e = this.streamEls();
    if (!e.note) return;
    if (text) { e.note.style.display = ""; e.note.textContent = text; }
    else e.note.style.display = "none";
  },
  streamingTick: function (answer, think, hideThink) {
    var e = this.streamEls();
    if (!e.body) return;
    e.body.innerHTML = GH.md(answer || "") + '<span class="s-cursor"></span>';
    if (think && e.think) {
      e.think.style.display = hideThink ? "none" : "";
      e.think.innerHTML = '<b class="th-h">reasoning…</b><div class="th-b">' + GH.md(think) + "</div>";
    }
    this.scroll();
  },
  streamingEnd: function (o) {
    var e = this.streamEls();
    this.restoreSend();
    if (!e.root) { this.bot(o.answer || "", null); return; }
    var html = "";
    if (o.think) {
      if (o.thinkHidden) html += '<details class="s-think-det"><summary>' + GH.icon("sparkles", 13) + ' reasoned ' + o.think.length + ' chars — show</summary><div class="th-b">' + GH.md(o.think) + "</div></details>";
      else html += '<div class="s-think"><b class="th-h">reasoning</b><div class="th-b">' + GH.md(o.think) + "</div></div>";
    }
    html += '<div class="s-body">' + GH.md(o.answer || "(empty reply — try again or rephrase)") + "</div>";
    if (o.meta) html += '<div class="s-meta">' + GH.esc(o.meta) + "</div>";
    e.root.className = "msg bot";
    e.root.removeAttribute("id");
    e.root.innerHTML = html;
    /* record */
    GH.state.chatLog.push({ role: "bot", text: o.answer || "", think: o.think ? String(o.think).slice(0, 4000) : undefined, meta: o.meta });
    if (GH.state.chatLog.length > 80) GH.state.chatLog = GH.state.chatLog.slice(-80);
    GH.save();
    this.scroll();
    if (GH.currentView === "ai") { /* update chips for new state */ }
    this.renderChips();
  },
  streamingError: function (msg, partial) {
    var e = this.streamEls();
    this.restoreSend();
    if (!e.root) { this.bot(msg); return; }
    e.root.className = "msg bot";
    e.root.removeAttribute("id");
    e.root.innerHTML = (partial ? '<div class="s-body" style="opacity:.7">' + GH.md(partial) + "</div>" : "") +
      '<div class="s-err">' + GH.icon("alert", 14) + " " + GH.esc(msg) + "</div>";
    GH.state.chatLog.push({ role: "bot", text: "[connection problem] " + msg });
    GH.save();
    this.scroll();
  },
  streamingAbort: function (answer, think, hidden) {
    this.streamingEnd({ answer: (answer || "") + "\n\n_(stopped)_", think: think, thinkHidden: hidden, meta: "stopped by you" });
  },
  restoreSend: function () {
    var sendBtn = document.getElementById("aiSend");
    if (sendBtn) { sendBtn.classList.remove("stop"); sendBtn.innerHTML = GH.icon("send", 17); sendBtn.setAttribute("aria-label", "Send"); }
  }
};

/* ================= the brain ================= */
GH.ai = GH.ai || {};

/* bank subjects (practice question IDs) -> display names */
GH.BANK_SUBJECTS = {
  ga: "General Aptitude", c: "Programming in C", ds: "Data Structures", dl: "Digital Logic",
  discrete: "Discrete Maths", maths: "Engineering Maths", algo: "Algorithms", coa: "Computer Organization",
  toc: "Theory of Computation", dbms: "DBMS", os: "Operating Systems", cn: "Computer Networks", cd: "Compiler Design"
};

/* ---------- quick actions: always local, fast, deterministic ---------- */
GH.ai.quick = function (raw) {
  var q = raw.toLowerCase().trim();

  /* 1. navigation */
  var nav = raw.match(/^(?:open|go to|show me|show|take me to)\s+(the\s+)?([a-z ]+)$/i);
  if (nav) {
    var target = nav[2].trim();
    var map = { roadmap: "roadmap", "study path": "roadmap", syllabus: "syllabus", papers: "pyq", "pyq": "pyq", vault: "pyq", practice: "pyq", analysis: "pyq", tracks: "tracks", "parallel tracks": "tracks", devsecops: "tracks", radar: "tracks", opportunities: "tracks", "opportunity radar": "tracks", live: "tracks", resources: "resources", progress: "progress", updates: "updates", dashboard: "dashboard", home: "dashboard", settings: "settings", jntuh: "jntuh", "sem command": "jntuh", "sem papers": "jntuh", cgpa: "jntuh", repeated: "jntuh", "important topics": "jntuh" };
    for (var k in map) {
      if (target.indexOf(k) >= 0) {
        if (map[k] === "pyq" && /practice/.test(target)) GH.viewState.pyq = { tab: "practice" };
        if (map[k] === "tracks" && /radar|opportunit/.test(target)) GH.viewState.tracks = { tab: "radar" };
        if (map[k] === "pyq" && /analysis|weightage/.test(target)) GH.viewState.pyq = { tab: "analysis" };
        if (map[k] === "pyq" && /key/.test(target)) GH.viewState.pyq = { tab: "keys" };
        if (map[k] === "jntuh" && /paper/.test(target)) GH.viewState.jntuh = { tab: "pyq", sem: (GH.viewState.jntuh || {}).sem || "1-1" };
        if (map[k] === "jntuh" && /topic/.test(target)) GH.viewState.jntuh = { tab: "topics", sem: (GH.viewState.jntuh || {}).sem || "1-1" };
        if (map[k] === "jntuh" && /repeat|model/.test(target)) GH.viewState.jntuh = { tab: "models" };
        var go = map[k];
        return { kind: "local", res: { reply: "Opening " + target + ".", after: function () { if (go === "settings") GH.openSettings(); else GH.go(go); } } };
      }
    }
  }

  /* 2. AI setup / provider intents */
  if (/^(connect|use|setup|set up|switch|change)\b.*(ai|llm|model|ollama|gemini|openai|groq|cloud|local|provider|deepseek)|^connect (an? )?(ai|llm)|api key|which (ai|llm|model)|provider/.test(q) && !/explain|question/.test(q)) {
    return { kind: "local", res: { reply: "Opening the AI panel — pick **local** (Ollama/LM Studio, free, private) or **cloud** (Gemini/OpenAI/Groq/…). For local you never host anything: the model runs on your own machine and this page talks to it directly.", after: function () { GH.ai.setupDrawer(); } } };
  }
  if (GH.llm.active() && /disconnect|turn off (the )?(ai|llm)|use offline/.test(q)) {
    GH.llm.disconnect();
    return { kind: "local", res: { reply: "Disconnected — back to the offline brain. Reconnect anytime from the top bar.", after: function () { GH.chat.updateMode(); GH.chat.renderChips(); } } };
  }

  /* 3. model speed / VRAM questions (the 4 GB fast lane) */
  if (/slow|vram|\bgpu\b|4\s?gb|8\s?b\b|tok(en)?s?\/s|deepseek.*(slow|8b|fast)|(?:why.*(model|ai)).*(slow|fast)/.test(q)) {
    var pts = GH.WHY_SLOW.points.map(function (p) { return "• " + p; }).join("\n\n");
    var tail = GH.llm.def().id === "ollama" && GH.llm.active()
      ? "\n\nOpening **Speed & VRAM** — it reads Ollama live and shows the fast-lane models that fit your card."
      : "\n\nConnect **Ollama** from the top bar, then open **Speed & VRAM** — it shows which model fits your 4 GB card and pulls it in one tap.";
    return { kind: "local", res: { reply: GH.WHY_SLOW.headline + "\n\n" + pts + tail, after: function () { if (GH.llm.def().id === "ollama" && GH.llm.active()) GH.ai.speedDrawer(); } } };
  }

  /* 4. PYQ attempt logging */
  var mYear = raw.match(/(?:gate\s*)?(20[12]\d)/);
  var mScore = q.match(/(?:got|scored|score|secured|marks?)\D{0,10}(\d{1,3})/);
  var mScore2 = q.match(/(\d{1,3})\s*(?:\/\s*100|marks|\/100)/);
  var pyqVerb = /attempted|solved|gave|took|wrote/.test(q);
  if (mYear && pyqVerb && !/explain|question/.test(q) && parseInt(mYear[1], 10) >= 2016 && parseInt(mYear[1], 10) <= 2026) {
    var year = parseInt(mYear[1], 10);
    var score = null;
    if (mScore) score = Math.min(100, parseInt(mScore[1], 10));
    else if (mScore2) score = Math.min(100, parseInt(mScore2[1], 10));
    var restText = raw.split(/[,;+]| and /i).filter(function (cl) { return !/20[12]\d/.test(cl); }).join(", ");
    var resP = GH.ai.parseProgress(restText);
    var extra = resP.changes.length ? GH.ai.applyProgress(resP.changes) : [];
    GH.mutate(function (s) {
      s.pyqAttempts.push({ year: year, session: "Paper", score: score, date: GH.todayStr(), notes: "" });
      s.checkins.push({ date: GH.todayStr(), text: raw, changes: ["GATE " + year + (score != null ? " · " + score + "/100" : " logged")].concat(extra) });
    });
    GH.bumpActivity();
    var p = GH.progress.pyq();
    var verdict = score == null ? "Untimed practice counts too — log the score when you do a timed pass." : score >= 60 ? "That's inside your working target band (60-65). The plan is working." : score >= 40 ? "On-track for this stage of the campaign — every early attempt is diagnostic, not a verdict." : "Early days — expected. The mock ladder in Jan 2029 is where scores climb. What felt weakest?";
    var head = extra.length ? "Logged:\n" + extra.map(function (l) { return "• **" + l + "**"; }).join("\n") + "\n• **GATE " + year + (score != null ? " · " + score + "/100" : "") + "**" : "Logged: **GATE " + year + "**" + (score != null ? " · **" + score + "/100**" : " (untimed)");
    return { kind: "local", res: { reply: head + "\n\n" + verdict + "\n\nPapers attempted: " + p.attemptedYears + "/11 · average: " + (p.avg == null ? "—" : p.avg) + ".", after: function () { GH.refresh(); } } };
  }

  /* 5. progress completion */
  if (/(finished|completed|done with|done|learned|learnt|revised|covered|watched|read|practiced|practised|solved|mastered|started)/.test(q) && !/question|explain/.test(q)) {
    var res = GH.ai.parseProgress(raw);
    if (res.changes.length || res.candidates.length) return { kind: "local", res: GH.ai.progressReply(raw, res) };
  }

  /* 6. add opportunity */
  var mAdd = raw.match(/add\s+(?:an?\s+)?(?:new\s+)?(?:hackathon|internship|opportunity|event|program|competition)[:\s-]* (.+)/i);
  if (mAdd || /^add (hackathon|internship|opportunity|event|program)/i.test(raw)) {
    var name = mAdd ? mAdd[1] : raw.replace(/^add\s+/i, "");
    var dl = name.match(/(?:deadline\s*)?(?:(\d{1,2}[\/-]\d{1,2}(?:[\/-]\d{2,4})?)|((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?)|(\d{4}-\d{2}-\d{2}))/i);
    var deadline = dl ? dl[0] : "";
    GH.mutate(function (s) { s.customOpps.push({ name: GH.ai.cleanName(name, deadline), link: "", deadline: deadline, location: "", notes: "added via AI coach" }); });
    GH.bumpActivity();
    return { kind: "local", res: { reply: "Tracked: **" + GH.ai.cleanName(name, deadline) + "**" + (deadline ? " (deadline " + deadline + ")" : "") + ".\n\nIt's in your pipeline under Parallel Tracks → Opportunity Radar.", after: function () { GH.refresh(); } } };
  }

  /* 7. today's plan / analytics */
  if (/what (should|do|can) i (study|do|learn|work)|today'?s plan|plan for today|what next|next step/.test(q)) return { kind: "local", res: GH.ai.todayPlan() };
  if (/my (progress|analytics|stats|status|numbers)|how am i doing|my readiness/.test(q)) return { kind: "local", res: GH.ai.analytics() };

  /* 8. PYQ practice-bank question lookup ("explain question 12 of DS") */
  var pq = GH.ai.matchPyqQuestion(raw);
  if (pq) {
    if (pq.notFound) return { kind: "local", res: { reply: pq.notFound } };
    return { kind: "pyq", pyqCtx: pq.ctx, res: { reply: pq.baked, links: pq.links, after: pq.after } };
  }

  /* 9. greetings */
  if (/^(hi|hello|hey|yo|namaste|hlo)\b/.test(q) || /what can you do|help me|how do you work/.test(q)) {
    var conn = GH.llm.active()
      ? "You're connected to **" + GH.llm.def().label + "** (" + GH.state.llm.model + ") — ask anything and I'll answer in full study-note style."
      : "Right now I'm on the **offline brain**. For full study-note answers, connect an AI from the top bar — local (free, private) or cloud.";
    return { kind: "local", res: { reply: "Hey" + (GH.state.settings.name ? " " + GH.state.settings.name : "") + "! Quick refresher — I can:\n• **Explain like notes**: concepts, PYQ questions (\"explain DS question 12\"), strategy\n• **Log your progress**: \"finished pointers in C\", \"solved GATE 2020, got 52\"\n• **Plan today**: \"what should I study today?\"\n• **Cross-check opportunities** you find on the Radar\n\n" + conn } };
  }

  return null;
};

/* ---------- practice-bank question matcher ---------- */
GH.ai.matchPyqQuestion = function (raw) {
  var q = raw.toLowerCase();
  if (!/explain|solve|show|walk|what.*question|question\s*\d|q\s*\d/.test(q)) return null;
  var m = q.match(/(?:question|q\.?|problem|exercise)\s*(?:no\.?\s*)?(\d{1,3})/);
  if (!m) return null;
  var n = parseInt(m[1], 10);
  if (!n || n > 200) return null;
  /* find subject mention */
  var subj = null;
  var text = q.replace(/(?:explain|solve|show|walk me through|what is|about)\s*(?:me)?\s*/g, " ");
  Object.keys(GH.DATA.SUBJECT_ALIASES || {}).forEach(function (id) {
    (GH.DATA.SUBJECT_ALIASES[id] || []).forEach(function (a) {
      if (text.indexOf(a) >= 0 && a.trim().length > 2) { if (!subj || a.trim().length > 3) subj = id; }
    });
  });
  var bankAlias = { ds: "ds", dsa: "ds", "data structures": "ds", "data structure": "ds", os: "os", "operating system": "os", "operating systems": "os", cn: "cn", "computer networks": "cn", network: "cn", dbms: "dbms", database: "dbms", toc: "toc", "theory of computation": "toc", automata: "toc", coa: "coa", "computer organization": "coa", "computer organisation": "coa", algo: "algo", algorithm: "algo", algorithms: "algo", "digital logic": "dl", dl: "dl", "discrete": "discrete", "discrete maths": "discrete", "maths": "maths", "math": "maths", aptitude: "ga", ga: "ga", "c programming": "c", c: "c", compiler: "cd", cd: "cd" };
  Object.keys(bankAlias).forEach(function (a) { if (!subj && new RegExp("\\b" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(text)) subj = bankAlias[a]; });
  if (!subj) {
    return { notFound: "Which subject? I couldn't spot one. Try: **\"explain DS question 12\"**, or \"explain OS question 3\", \"explain TOC question 5\"… Subjects in the bank: " + Object.keys(GH.BANK_SUBJECTS).join(", ") + "." };
  }
  var id = subj + "-" + n;
  var question = (GH.DATA.QUESTIONS || []).find(function (x) { return x.id === id; });
  if (!question) {
    var count = (GH.DATA.QUESTIONS || []).filter(function (x) { return x.subject === subj; }).length;
    return { notFound: "No question " + n + " in **" + (GH.BANK_SUBJECTS[subj] || subj) + "** — the bank has " + count + " there (1-" + count + "). Try \"explain " + subj.toUpperCase() + " question 1\"." };
  }
  var sName = GH.BANK_SUBJECTS[subj] || subj;
  var topicObj = null;
  try { topicObj = GH.topicById(question.topic); } catch (e) {}
  var tName = topicObj ? topicObj.topic.name : (question.topic || "").replace(/^[a-z]+-/, "").replace(/-/g, " ");
  var ansTxt = Array.isArray(question.answer)
    ? question.answer.map(function (a) { return "ABCD"[a]; }).join(", ")
    : (question.options ? "ABCD"[question.answer] + " — " + question.options[question.answer] : String(question.answer));
  var lines = [];
  lines.push("**" + sName + " · Question " + n + "** — " + (question.marks || 1) + " marks · " + (question.difficulty || "") + " · " + tName);
  lines.push("");
  lines.push("**Question:** " + question.q);
  if (question.options) lines.push("**Options:** " + question.options.map(function (o, i) { return "(" + "ABCD"[i] + ") " + o; }).join("   "));
  lines.push("");
  lines.push("**Answer: " + ansTxt + "**");
  if (question.explanation) lines.push("\n**Why:** " + question.explanation);
  lines.push("\n_(From the baked practice bank — answer keys are offline. The same bank powers the Practice tab.)_");
  return {
    baked: lines.join("\n"),
    links: [{ label: "Practice this topic", url: "JS:PYQPRACTICE", icon: "play" }, { label: "Answer keys (all subjects)", url: "JS:GO:keys", icon: "vault" }],
    after: null,
    ctx: { q: question, subjectName: sName, topicName: tName }
  };
};

GH.ai.respond = function (raw) {
  var q = raw.toLowerCase().trim();

  /* quick actions first (shared with the LLM path) */
  var quick = GH.ai.quick(raw);
  if (quick) return quick.res || quick;

  /* opportunities -> the Radar module owns hunting now; coach cross-checks */
  if (/hackathon|internship|opportunit|near me|radar|scholarship deadlines|mext/.test(q) && !/syllabus|weightage/.test(q)) {
    if (/mext|scholarship/.test(q)) {
      var kbMext = GH.DATA.KB.find(function (e) { return e.id === "kb-mext"; });
      if (kbMext) return { reply: kbMext.answer };
    }
    return {
      reply: "The hunt lives in the **Radar** now — opening it and running a live sweep. I stay here for Q&A and cross-checking what you find.",
      links: [{ label: "Opportunity Radar", url: "JS:GO:radar", icon: "search" }],
      after: function () { GH.viewState.tracks = { tab: "radar" }; GH.go("tracks"); GH.radarSweep(); }
    };
  }

  /* subject-specific Q&A (weightage / resources / topics) */
  var subj = GH.ai.matchSubject(q);
  var wantsW = /weight|marks|how many|average|worth|important|priorit/.test(q);
  var wantsR = /resource|learn|study|video|book|nptel|where|material|course|from where/.test(q);
  var wantsT = /topic|syllabus|chapter|what.*cover|concept|contains/.test(q);
  if (subj && (wantsW || wantsR || wantsT)) {
    var s = GH.subjectById(subj);
    if (wantsW) return { reply: GH.ai.weightage(subj) };
    if (wantsR) return GH.ai.resources(subj);
    return { reply: "**" + s.name + "** — " + s.marksAvg + " avg marks · " + s.trend + " · " + s.window + ":\n\n" + s.topics.map(function (t) { return "• **" + t.name + "** (" + t.difficulty + "): " + t.asks; }).join("\n") + "\n\n" + s.insight };
  }

  /* KB keyword match */
  var best = null, bestLen = 0;
  GH.DATA.KB.forEach(function (e) {
    e.keywords.forEach(function (kw) { if (q.indexOf(kw) >= 0 && kw.length > bestLen) { best = e; bestLen = kw.length; } });
  });
  if (best && bestLen >= 5) {
    var links = [];
    if (best.id === "kb-overflow") links.push({ label: "GATE Overflow", url: "https://gateoverflow.in" });
    return { reply: best.answer, links: links };
  }

  /* subject mention alone -> weightage card */
  if (subj) return { reply: GH.ai.weightage(subj) };

  /* fuzzy topic search */
  var f = GH.ai.fuzzyTopic(q);
  if (f) return { reply: "That sounds like **" + f.topic.name + "** in **" + f.subject.name + "**:\n• What GATE asks: " + f.topic.asks + "\n• Mastery target: " + f.topic.mastery + "\n• Difficulty: " + f.topic.difficulty + (f.topic.frequency ? " · PYQ frequency: " + f.topic.frequency : "") + "\n\n" + GH.ai.resources(f.subject.id).reply };

  /* fallback — point at connectable AIs */
  return {
    reply: "That one's outside the offline brain — I'm built for your syllabus, plan, progress and PYQs.\n\nTry:\n• A subject: \"weightage of Computer Networks\", \"resources for TOC\"\n• A PYQ: \"explain DS question 12\"\n• The plan: \"what should I study today?\"\n\nOr connect an AI (top bar → **Connect**) — local models are free and private, cloud keys give you the biggest models."
  };
};

/* ---- subject helpers (ported & tuned) ---- */
GH.ai.matchSubject = function (q) {
  var t = " " + q + " ", best = null, bestLen = 0;
  Object.keys(GH.DATA.SUBJECT_ALIASES).forEach(function (id) {
    GH.DATA.SUBJECT_ALIASES[id].forEach(function (a) {
      if (t.indexOf(a) >= 0 && a.trim().length > bestLen) { best = id; bestLen = a.trim().length; }
    });
  });
  return best;
};
GH.ai.weightage = function (sid) {
  var s = GH.subjectById(sid);
  var row = GH.DATA.ANALYSIS.weightage.find(function (w) { return w.short.toLowerCase() === s.short.toLowerCase(); });
  var marks = row ? row.marks.join(", ") : "varies";
  var avg = row ? row.avg : s.marksAvg;
  return "**" + s.name + "** — 10-year analysis (2016-2025):\n• Year-by-year marks: " + marks + "\n• Average: **" + avg + " marks** (range " + s.marksRange + ")\n• Trend: " + s.trend + " · Tier " + s.tier + " · Study window: " + s.window + "\n\n" + s.insight;
};
GH.ai.resources = function (sid) {
  var step = GH.DATA.ROADMAP.find(function (r) { return r.subjects.indexOf(sid) >= 0; });
  var s = GH.subjectById(sid);
  if (step) {
    return { reply: "**Best free sources for " + s.name + ":**\n" + step.resources.filter(function (r) { return r.url; }).map(function (r) { return "• **" + r.name + "** — " + r.note; }).join("\n") + "\n\nRule: one spine, finish it. PYQs on GATE Overflow after every topic.", links: step.resources.filter(function (r) { return r.url; }).slice(0, 4).map(function (r) { return { label: r.name.slice(0, 34), url: r.url }; }) };
  }
  return { reply: "See the Resources module for the full zero-cost stack." };
};
GH.ai.fuzzyTopic = function (q) {
  var words = q.split(/\s+/).filter(function (w) { return w.length > 3; });
  for (var i = 0; i < GH.DATA.SYLLABUS.length; i++) {
    var s = GH.DATA.SYLLABUS[i];
    for (var j = 0; j < s.topics.length; j++) {
      var t = s.topics[j], name = t.name.toLowerCase(), asks = t.asks.toLowerCase();
      for (var w = 0; w < words.length; w++) {
        if (name.indexOf(words[w]) >= 0 || asks.indexOf(words[w]) >= 0) return { topic: t, subject: s };
      }
    }
  }
  return null;
};

/* ---- progress parsing ---- */
GH.ai.VERB = /(finished|completed|done with|done|learned|learnt|revised|covered|watched|read|practiced|practised|solved|mastered|started)/;
GH.ai.parseProgress = function (raw) {
  var changes = [], candidates = [];
  var clauses = raw.split(/,| and |;|\+/i);
  var usedWords = {};
  clauses.forEach(function (clause) {
    var c = clause.toLowerCase();
    if (!GH.ai.VERB.test(c)) return;
    var rest = c.replace(GH.ai.VERB, " ").replace(/\b(the|a|an|my|of|in|module|chapter|unit|topic|topics|section|part|paper|questions?|videos?|course|playlist)\b/g, " ").replace(/\s+/g, " ").trim();
    if (!rest) return;

    /* roadmap step match */
    var step = GH.ai.matchKeyed(GH.DATA.ROADMAP, rest, usedWords);
    if (step) { changes.push({ type: "roadmap", item: step }); return; }
    /* devsecops node match */
    var node = GH.ai.matchKeyed(GH.DATA.DS_TRACK, rest, usedWords);
    if (node) { changes.push({ type: "ds", item: node }); return; }
    /* syllabus topic match */
    var topic = GH.ai.fuzzyTopic(rest);
    if (topic) { changes.push({ type: "topic", item: topic }); return; }
    /* subject mention -> roadmap step for that subject */
    var subj = GH.ai.matchSubject(" " + rest + " ");
    if (subj) {
      var step2 = GH.DATA.ROADMAP.find(function (r) { return r.subjects.indexOf(subj) >= 0; });
      if (step2) { changes.push({ type: "roadmap", item: step2 }); return; }
    }
    /* collect candidates */
    GH.DATA.ROADMAP.slice(0, 5).forEach(function (r) { candidates.push(r.title); });
    GH.DATA.DS_TRACK.slice(0, 3).forEach(function (r) { candidates.push(r.title); });
  });
  return { changes: changes, candidates: Array.from(new Set(candidates)).slice(0, 6) };
};
GH.ai.matchKeyed = function (list, text, used) {
  var best = null, bestScore = 0;
  list.forEach(function (item) {
    (item.keys || []).forEach(function (k) {
      k = k.trim().toLowerCase();
      if (!k) return;
      var score = 0;
      if (text.indexOf(k) >= 0) score = k.length * 2;
      else {
        var parts = k.split(/\s+/).filter(function (p) { return p.length > 2 && text.indexOf(p) >= 0; });
        if (parts.length >= 2) score = parts.join(" ").length;
      }
      if (score > bestScore) { best = item; bestScore = score; }
    });
  });
  return bestScore >= 6 ? best : null;
};
GH.ai.applyProgress = function (changes) {
  changes.forEach(function (ch) {
    if (ch.type === "roadmap") GH.state.roadmap[ch.item.id] = GH.todayStr();
    if (ch.type === "ds") GH.state.ds[ch.item.id] = GH.todayStr();
    if (ch.type === "topic") GH.state.topics[ch.item.topic.id] = "done";
  });
  GH.save();
  GH.bumpActivity();
  return changes.map(function (ch) {
    if (ch.type === "topic") return ch.item.topic.name + " → done";
    return ch.item.title + " → done";
  });
};
GH.ai.progressReply = function (raw, res) {
  if (res.changes.length) {
    var lines = GH.ai.applyProgress(res.changes);
    var streak = GH.progress.streak();
    var next = GH.progress.roadmapCurrent();
    GH.mutate(function (s) { s.checkins.push({ date: GH.todayStr(), text: raw, changes: lines }); });
    return {
      reply: "Logged! Here's what I updated:\n" + lines.map(function (l) { return "• **" + l + "**"; }).join("\n") + "\n\n" + (streak >= 2 ? streak + "-day streak intact — the shonen arc continues." : "Streak started. Consistency is the strongest jutsu.") + (next ? "\n\nNext on the path: **" + next.title + "** (" + next.phase + ")." : ""),
      after: function () { GH.refresh(); }
    };
  }
  return { reply: "I couldn't match that to your roadmap, tracks or syllabus topics. Did you mean one of these?\n" + res.candidates.map(function (c, i) { return (i + 1) + ". " + c; }).join("\n") + "\n\nYou can also say things like \"learned tree traversals\" or \"completed Docker\"." };
};
GH.ai.cleanName = function (name, deadline) {
  var n = name.replace(deadline || "@@@", "").replace(/deadline/i, "").replace(/[,;]+$/, "").trim();
  return n.charAt(0).toUpperCase() + n.slice(1);
};

/* ---- composed answers ---- */
GH.ai.todayPlan = function () {
  var cur = GH.progress.roadmapCurrent();
  var qz = GH.progress.quiz();
  var d = GH.daysTo(GH.DATA.EXAMS.primary.date);
  var weak = qz.bySubject.length && qz.bySubject[0].acc < 70 ? qz.bySubject[0].name : null;
  var lines = [];
  lines.push("Here's today, ranked:");
  if (cur) lines.push("1. **" + cur.title + "** (" + cur.phase + ") — the current roadmap step. Open it for sources; close it with the checkpoint: " + cur.checkpoint);
  if (weak) lines.push("2. A **" + weak + "** learning session (your weakest quiz subject) — 15 minutes in the practice tab");
  lines.push((weak ? "3" : "2") + ". The **20-minute aptitude block** — non-negotiable, it's 15 fixed marks");
  lines.push((weak ? "4" : "3") + ". If energy is left: one topic's PYQs on GATE Overflow");
  return { reply: lines.join("\n") + "\n\nGATE 2029 is " + d + " days out. " + (GH.progress.streak() ? "Streak: " + GH.progress.streak() + " days — protect it." : "Log something today to start a streak."), links: cur ? [{ label: "Roadmap", url: "JS:GO:roadmap" }, { label: "Practice", url: "JS:PYQPRACTICE" }] : [{ label: "Practice", url: "JS:PYQPRACTICE" }] };
};
GH.ai.analytics = function () {
  var pr = GH.progress, t = pr.topics(), q = pr.quiz(), p = pr.pyq();
  return {
    reply: "**Your numbers right now:**\n• Overall readiness: **" + pr.readiness() + "%**\n• Roadmap: " + pr.roadmapDone() + "/" + GH.DATA.ROADMAP.length + " steps\n• Syllabus: " + t.done + "/" + t.total + " topics (" + t.mastered + " mastered)\n• PYQ papers: " + p.attemptedYears + "/11" + (p.avg != null ? " · avg " + p.avg + "/100 · best " + p.best : "") + "\n• DevSecOps: " + pr.dsDone() + "/" + GH.DATA.DS_TRACK.length + " nodes\n• Quizzes: " + q.count + " sessions" + (q.overall == null ? " · " + q.overall + "% accuracy" : "") + "\n• Streak: " + pr.streak() + " days\n\n" + (q.bySubject.length && q.bySubject[0].acc < 60 ? "Weakest link: **" + q.bySubject[0].name + "** (" + q.bySubject[0].acc + "%) — that's your next session." : "No weak link visible yet — keep logging and I'll flag one.")
  };
};
GH.ai.opps = function () {
  var open = GH.DATA.OPPS.filter(function (o) { return GH.windowOpen(o.cycle); });
  var lines = open.length ? "Windows **open right now** (checked against this month):\n" + open.map(function (o) { return "• **" + o.name + "** — " + o.window + (o.loc === "online" ? " · online (granted)" : o.loc === "hyd" ? " · reachable from " + GH.state.settings.pincode : ""); }).join("\n") : "Nothing on the watchlist is in-window this month — the launchpad searches below still surface one-off events.";
  return {
    reply: lines + "\n\nYour rule: **online = granted**, Hyderabad = reachable, everything else flagged. Want a live sweep of fresh hackathons and internships?",
    links: [{ label: "Run live check", url: "JS:SWEEP", icon: "search" }, { label: "Unstop", url: "https://unstop.com" }, { label: "MLH hackathons", url: "https://mlh.io/seasons" }, { label: "Internshala", url: "https://internshala.com" }]
  };
};

/* ---- online AI (only meaningful when hosted by the Next.js server) ---- */
GH.askOnline = function (text) {
  GH.chat.user(text);
  GH.chat.typing();
  var history = (GH.state.chatLog || []).slice(-6).map(function (m) { return { role: m.role, content: m.text }; });
  fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.concat([{ role: "user", content: text }]) }) })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      GH.chat.removeTyping();
      GH.chat.bot(j.reply || "The online AI returned an empty answer — ask again or rephrase.");
    })
    .catch(function () {
      GH.chat.removeTyping();
      GH.chat.bot("Couldn't reach the online AI (it only works when GateBase is served by its host server, and needs internet). I've still got you covered offline for syllabus, plan and progress questions.");
    });
};

/* link-button dispatcher (JS: links instead of URLs) */
document.addEventListener("click", function (e) {
  var a = e.target.closest(".m-link");
  if (!a) return;
  var href = a.getAttribute("href");
  if (href && href.indexOf("JS:") === 0) {
    e.preventDefault();
    var cmd = href.slice(3);
    if (cmd === "GO:roadmap") GH.go("roadmap");
    else if (cmd === "GO:radar") { GH.viewState.tracks = { tab: "radar" }; GH.go("tracks"); }
    else if (cmd === "GO:keys") { GH.viewState.pyq = { tab: "keys" }; GH.go("pyq"); }
    else if (cmd === "PYQPRACTICE") { GH.viewState.pyq = { tab: "practice" }; GH.go("pyq"); }
    else if (cmd === "SWEEP") GH.radarSweep();
    else if (cmd.indexOf("ONLINE:") === 0) GH.askOnline(decodeURIComponent(cmd.slice(8)));
  }
}, false);
