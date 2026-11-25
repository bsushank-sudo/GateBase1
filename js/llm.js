/* GateBase v2.5 — llm.js: the multi-provider AI engine.
   Local servers (Ollama, LM Studio, llama.cpp, Jan, GPT4All, KoboldCpp, vLLM, custom),
   cloud APIs (Gemini, OpenAI, OpenRouter, Groq, DeepSeek, Mistral, xAI, Anthropic, custom),
   plus this site's own server (GateBase Cloud). Streaming, model discovery, test connection,
   one-click local discovery, and the 4GB-VRAM fast lane (curated models, pull with progress,
   GPU/CPU split readout, speed settings). Keys live only in the browser's localStorage. */
window.GH = window.GH || {};

/* ===================== provider registry ===================== */
GH.LLM_PROVIDERS = [
  { id: "offline", label: "Offline brain", icon: "sparkles", group: "Built-in", kind: "offline", engine: "none",
    base: "", sub: "Always on · no setup · curated answers" },
  { id: "ollama", label: "Ollama", icon: "chip", group: "On your machine", kind: "local", engine: "ollama",
    base: "http://localhost:11434", sub: "Free · private · runs on your GPU", needsKey: false,
    cors: 'Quit the Ollama tray app first, then from a terminal run:<br><code>OLLAMA_ORIGINS=* ollama serve</code><br>Windows PowerShell: <code>$env:OLLAMA_ORIGINS="*"; ollama serve</code><br>That one flag lets this page talk to it. Nothing gets hosted anywhere.' },
  { id: "lmstudio", label: "LM Studio", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:1234/v1", sub: "Free · private", needsKey: false,
    cors: 'LM Studio → <b>Developer</b> tab → <b>Start server</b>, and turn <b>CORS on</b> in server settings (newer builds have a CORS toggle).' },
  { id: "llamacpp", label: "llama.cpp server", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:8080/v1", sub: "Free · private", needsKey: false,
    cors: "Start it with <code>llama-server -m model.gguf --port 8080</code>. It allows browser calls by default." },
  { id: "jan", label: "Jan", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:1337/v1", sub: "Free · private", needsKey: false,
    cors: "Jan → Settings → Local API server → enable, keep <b>Enable CORS</b> checked." },
  { id: "gpt4all", label: "GPT4All", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:4891/v1", sub: "Free · private", needsKey: false,
    cors: "GPT4All → Settings → Application → enable <b>Local API server</b>; its server allows browser calls." },
  { id: "koboldcpp", label: "KoboldCpp", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:5001/v1", sub: "Free · private", needsKey: false,
    cors: "Launch KoboldCpp with your model; it listens on :5001 and allows browser calls." },
  { id: "vllm", label: "vLLM", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:8000/v1", sub: "For bigger GPUs / servers", needsKey: false,
    cors: "Run <code>vllm serve model-name</code>. On the same machine the browser reaches it directly." },
  { id: "customlocal", label: "Custom local server", icon: "chip", group: "On your machine", kind: "local", engine: "openai",
    base: "http://localhost:8080/v1", sub: "Any OpenAI-compatible local API", needsKey: false,
    cors: "Point it at any local server that speaks the OpenAI API format (base URL ending in /v1)." },
  { id: "gatebase", label: "GateBase Cloud", icon: "cloud", group: "This site", kind: "hosted", engine: "gatebase",
    base: "/api/assistant", sub: "No key · works in this preview/deployment", needsKey: false,
    cors: "Runs on the same server that serves this page — nothing to configure." },
  { id: "gemini", label: "Google Gemini", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://generativelanguage.googleapis.com/v1beta/openai/", sub: "Free tier · any Gemini model", needsKey: true,
    keyUrl: "https://aistudio.google.com/apikey", keyLabel: "Gemini API key",
    cors: "Get a free key at <b>aistudio.google.com/apikey</b> (AI Studio → Get API key). Paste it here — it is stored only in your browser.", anyKey: true },
  { id: "openai", label: "OpenAI", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://api.openai.com/v1", sub: "GPT models", needsKey: true, keyUrl: "https://platform.openai.com/api-keys", keyLabel: "OpenAI API key", cors: "Key from platform.openai.com/api-keys. Stored only in your browser.", anyKey: true },
  { id: "openrouter", label: "OpenRouter", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://openrouter.ai/api/v1", sub: "One key, hundreds of models", needsKey: true, keyUrl: "https://openrouter.ai/keys", keyLabel: "OpenRouter API key", cors: "Key from openrouter.ai/keys. Stored only in your browser.", anyKey: true },
  { id: "groq", label: "Groq", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://api.groq.com/openai/v1", sub: "Very fast · generous free tier", needsKey: true, keyUrl: "https://console.groq.com/keys", keyLabel: "Groq API key", cors: "Key from console.groq.com/keys. Free tier is generous; Llama models stream fast.", anyKey: true },
  { id: "deepseek", label: "DeepSeek", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://api.deepseek.com/v1", sub: "Cheap deep-chat & reasoner", needsKey: true, keyUrl: "https://platform.deepseek.com/api_keys", keyLabel: "DeepSeek API key", cors: "Key from platform.deepseek.com/api_keys. Stored only in your browser.", anyKey: true },
  { id: "mistral", label: "Mistral", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://api.mistral.ai/v1", sub: "Free tier available", needsKey: true, keyUrl: "https://console.mistral.ai/api-keys", keyLabel: "Mistral API key", cors: "Key from console.mistral.ai/api-keys. Stored only in your browser.", anyKey: true },
  { id: "xai", label: "xAI Grok", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://api.x.ai/v1", sub: "Grok models", needsKey: true, keyUrl: "https://console.x.ai", keyLabel: "xAI API key", cors: "Key from console.x.ai. Stored only in your browser.", anyKey: true },
  { id: "anthropic", label: "Anthropic Claude", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "https://api.anthropic.com/v1", sub: "Claude models",
    needsKey: true, keyUrl: "https://console.anthropic.com/settings/keys", keyLabel: "Anthropic API key",
    headers: { "anthropic-dangerous-direct-browser-access": "true" },
    cors: "Key from console.anthropic.com. GateBase sends the browser-access header Claude requires, automatically.", anyKey: true },
  { id: "customapi", label: "Custom API", icon: "cloud", group: "Cloud APIs", kind: "cloud", engine: "openai",
    base: "", sub: "Any OpenAI-compatible endpoint", needsKey: false, cors: "Paste any endpoint that speaks the OpenAI chat format (usually ends in /v1). Add a key if it needs one." }
];
GH.providerDef = function (id) { return GH.LLM_PROVIDERS.find(function (p) { return p.id === id; }) || null; };

/* local ports auto-probed by "Find local AI" */
GH.LLM_LOCAL_PORTS = [
  { id: "ollama", port: 11434, path: "/api/version", engine: "ollama", label: "Ollama" },
  { id: "lmstudio", port: 1234, path: "/v1/models", engine: "openai", label: "LM Studio" },
  { id: "llamacpp", port: 8080, path: "/v1/models", engine: "openai", label: "llama.cpp" },
  { id: "jan", port: 1337, path: "/v1/models", engine: "openai", label: "Jan" },
  { id: "gpt4all", port: 4891, path: "/v1/models", engine: "openai", label: "GPT4All" },
  { id: "koboldcpp", port: 5001, path: "/v1/models", engine: "openai", label: "KoboldCpp" },
  { id: "vllm", port: 8000, path: "/v1/models", engine: "openai", label: "vLLM" }
];

/* ===================== state ===================== */
GH.LLM_FAST_DEFAULTS = { numPredict: 512, numCtx: 2048, keepAlive: "30m", temp: 0.6, hideThink: true };
GH.llm = {
  streaming: false, ctrl: null, viewState: {},
  cfg: function () {
    if (!GH.state.llm) GH.state.llm = {};
    var f = GH.state.llm.fast || {};
    GH.state.llm.fast = Object.assign({}, GH.LLM_FAST_DEFAULTS, f);
    return GH.state.llm;
  },
  save: function () { GH.save(); },
  def: function () { return GH.providerDef((GH.state.llm && GH.state.llm.provider) || "offline") || GH.providerDef("offline"); },
  active: function () {
    var c = GH.state.llm;
    return !!(c && c.provider && c.provider !== "offline" && c.model);
  },
  usingLocal: function () { var d = this.def(); return d && (d.kind === "local"); },
  label: function () {
    if (!this.active()) return "Offline brain";
    var d = this.def();
    return d.label + " · " + (GH.state.llm.model || "");
  },
  /* ---------- connect / disconnect ---------- */
  connect: function (pid, base, model, cb) {
    var p = GH.providerDef(pid);
    if (!p) return cb && cb(false, "Unknown provider");
    var self = this;
    this.test(pid, base, function (ok, info) {
      if (!ok) return cb && cb(false, info);
      GH.mutate(function (s) {
        s.llm = s.llm || {};
        s.llm.provider = pid;
        s.llm.base = base || p.base;
        s.llm.model = model || (p.engine === "gatebase" ? "assistant" : "");
      });
      /* pick a smart default model if none chosen */
      if (!GH.state.llm.model) {
        self.listModels(function (models) {
          var pick = null;
          if (pid === "ollama") {
            /* prefer a known fast-lane model already installed, else the smallest non-reasoning */
            var order = ["qwen2.5:3b", "llama3.2:3b", "qwen3:4b", "phi3.5", "gemma3:4b", "gemma2:2b", "qwen2.5:1.5b", "llama3.2:1b", "deepseek-r1:1.5b"];
            for (var i = 0; i < order.length; i++) if (models.indexOf(order[i]) >= 0) { pick = order[i]; break; }
            if (!pick) { var nonR1 = models.filter(function (m) { return !/r1|reason/i.test(m); }); pick = nonR1[0] || models[0]; }
          } else pick = models[0];
          if (pick) GH.mutate(function (s) { s.llm.model = pick; });
          cb && cb(true, models);
        });
      } else cb && cb(true, info);
    });
  },
  disconnect: function () {
    GH.mutate(function (s) { s.llm = s.llm || {}; s.llm.provider = "offline"; s.llm.model = ""; });
    GH.llm.viewState.models = null;
  },
  setModel: function (m) { GH.mutate(function (s) { s.llm = s.llm || {}; s.llm.model = m; }); },
  setMode: function (m) { GH.mutate(function (s) { s.llm = s.llm || {}; s.llm.mode = m; }); },
  setKey: function (pid, key) { GH.mutate(function (s) { s.llm = s.llm || {}; s.llm.keys = s.llm.keys || {}; s.llm.keys[pid] = key; }); },
  keyFor: function (pid) { var k = ((GH.state.llm && GH.state.llm.keys) || {})[pid]; return k && k.trim ? k.trim() : ""; },
  setFast: function (k, v) { GH.mutate(function (s) { s.llm = s.llm || {}; s.llm.fast = s.llm.fast || {}; s.llm.fast[k] = v; }); },
  resolvedBase: function () {
    var c = GH.state.llm || {};
    return (c.base && c.base.trim()) || this.def().base;
  },
  /* ---------- health checks ---------- */
  test: function (pid, base, cb) {
    var p = GH.providerDef(pid);
    base = (base && base.trim()) || p.base;
    if (pid === "gatebase") {
      fetch("/api/assistant", { method: "GET" }).then(function () { cb(true, "Server reachable"); })
        .catch(function () { cb(false, "Can't reach this site's server. Open GateBase through its hosted URL or the preview."); });
      return;
    }
    if (p.engine === "ollama") {
      fetch(base + "/api/version").then(function (r) { return r.json(); }).then(function (j) {
        var v = j.version || "?";
        fetch(base + "/api/tags").then(function (r) { return r.json(); }).then(function (t) {
          var n = (t.models || []).length;
          cb(true, "Ollama " + v + " · " + n + " model" + (n === 1 ? "" : "s") + " installed");
        }).catch(function () { cb(true, "Ollama " + v + " reachable (model list needs Ollama 0.1.25+)"); });
      }).catch(function () { cb(false, "No answer from " + base + ". Is Ollama running with CORS allowed? Start it with: OLLAMA_ORIGINS=* ollama serve"); });
      return;
    }
    /* openai-compatible */
    var headers = { "Content-Type": "application/json" };
    var key = this.keyFor(pid);
    if (key) headers["Authorization"] = "Bearer " + key;
    if (p.headers) Object.keys(p.headers).forEach(function (h) { headers[h] = p.headers[h]; });
    fetch(base.replace(/\/$/, "") + "/models", { headers: headers })
      .then(function (r) {
        if (r.status === 401 || r.status === 403) return cb(false, "Server answered but rejected the API key (401/403). Check the key.");
        if (!r.ok) return cb(false, "Server answered with HTTP " + r.status + " — check the base URL.");
        return r.json().then(function (j) {
          var n = (j.data || []).length;
          cb(true, "Connected · " + n + " model" + (n === 1 ? "" : "s") + " available");
        });
      })
      .catch(function () { cb(false, "No answer from " + base + ". If it's a local server, is it running? For Ollama use its preset (it has its own API)."); });
  },
  listModels: function (cb) {
    var p = this.def();
    var base = this.resolvedBase();
    var pid = (GH.state.llm || {}).provider;
    if (!p || p.engine === "none" || p.engine === "gatebase") return cb([]);
    if (p.engine === "ollama") {
      fetch(base + "/api/tags").then(function (r) { return r.json(); })
        .then(function (j) { cb((j.models || []).map(function (m) { return m.name; })); })
        .catch(function () { cb([]); });
      return;
    }
    var headers = {};
    var key = this.keyFor(pid);
    if (key) headers["Authorization"] = "Bearer " + key;
    if (p.headers) Object.keys(p.headers).forEach(function (h) { headers[h] = p.headers[h]; });
    fetch(base.replace(/\/$/, "") + "/models", { headers: headers })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var names = (j.data || []).map(function (m) { return m.id; });
        /* newest first-ish for big lists */
        if (names.length > 40) names = names.slice(0, 60);
        cb(names);
      })
      .catch(function () { cb([]); });
  },
  refreshModels: function (cb) {
    var self = this;
    this.listModels(function (models) {
      self.viewState.models = models;
      cb && cb(models);
    });
  },
  /* ---------- one-click local discovery ---------- */
  probeLocal: function (cb) {
    var found = [], left = GH.LLM_LOCAL_PORTS.length;
    if (!left) return cb([]);
    GH.LLM_LOCAL_PORTS.forEach(function (sp) {
      var ctrl = new AbortController();
      var t = setTimeout(function () { ctrl.abort(); }, 1400);
      fetch("http://localhost:" + sp.port + sp.path, { signal: ctrl.signal })
        .then(function () { clearTimeout(t); found.push(sp); done(); })
        .catch(function () { clearTimeout(t); done(); });
    });
    function done() { if (--left === 0) cb(found); }
  }
};

/* ===================== markdown renderer (chat-safe) ===================== */
GH.md = function (src) {
  if (src == null) return "";
  var s = GH.esc(String(src));
  var blocks = [];
  /* fenced code first */
  s = s.replace(/```([\w+-]*)\n?([\s\S]*?)```/g, function (_, lang, code) {
    blocks.push('<pre class="md-code">' + code.replace(/\n$/, "") + "</pre>");
    return "\u0000B" + (blocks.length - 1) + "\u0000";
  });
  s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>");
  /* tables */
  s = s.replace(/(^\|.+\|)\n(\|[-:| ]+\|)\n((?:\|.*\|\n?)*)/gm, function (_, head, _sep, body) {
    var h = head.split("|").slice(1, -1).map(function (c) { return c.trim(); });
    var rows = body.trim() ? body.trim().split("\n").map(function (r) { return r.split("|").slice(1, -1).map(function (c) { return c.trim(); }); }) : [];
    return '<table class="md-tbl"><tr>' + h.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>" +
      rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  });
  /* headings */
  s = s.replace(/^###\s+(.+)$/gm, '<h4 class="md-h">$1</h4>');
  s = s.replace(/^##\s+(.+)$/gm, '<h3 class="md-h">$1</h3>');
  s = s.replace(/^#\s+(.+)$/gm, '<h3 class="md-h">$1</h3>');
  s = s.replace(/^\s*([-*_])\1{2,}\s*$/gm, '<hr class="md-hr">');
  /* bold / italic */
  s = s.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
  s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>");
  s = s.replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>");
  /* links */
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  /* lists (nested by two-space indent) */
  var lines = s.split("\n"), out = [], inUl = 0, i = 0;
  function closeUl() { while (inUl > 0) { out.push("</" + (inUl-- ? "ul>" : "ul>")); } }
  function closeUl2() { while (inUl > 0) out.push("</ul>"), inUl--; }
  for (i = 0; i < lines.length; i++) {
    var L = lines[i];
    var mUl = L.match(/^(\s*)[-*•]\s+(.*)$/);
    var mOl = L.match(/^(\s*)(\d+)[.)]\s+(.*)$/);
    if (mUl || mOl) {
      var ind = ((mUl || mOl)[1] || "").replace(/\t/g, "  ").length;
      var lvl = ind >= 2 ? 2 : 1;
      if (mUl && mUl[2] && /^\u0000B/.test(mUl[2]) === false && /^\[[ xX]\]\s+/.test(mUl[2])) mUl[2] = mUl[2].replace(/^\[[ xX]\]\s+/, ""); /* task lists -> plain */
      while (inUl > lvl) { out.push("</ul>"); inUl--; }
      if (inUl < lvl) { out.push("<ul>"); inUl++; }
      out.push("<li>" + ((mUl ? mUl[2] : mOl[3]) || "") + "</li>");
      continue;
    }
    closeUl2();
    if (/^\s*$/.test(L)) { out.push(""); continue; }
    if (/^<(h[34]|hr|pre|table|ul)/.test(L.trim()) || /^\u0000B/.test(L.trim())) { out.push(L.trim()); continue; }
    out.push(L.replace(/  \n?$/, "") + "<br>");
  }
  closeUl2();
  s = out.join("\n");
  /* paragraphs: collapse double breaks around block tags */
  s = s.replace(/\n\n+/g, "\n");
  s = s.replace(/\n(<\/?(?:h[34]|hr|pre|table|ul))/g, "\n$1");
  s = s.replace(/(<\/(?:h[34]|pre|table|ul)>|<\/hr>)\n/g, "$1\n");
  /* restore code blocks */
  s = s.replace(/\u0000B(\d+)\u0000/g, function (_, n) { return blocks[+n]; });
  /* strip trailing <br> */
  s = s.replace(/(<br>\s*)+$/g, "");
  return s;
};

/* ===================== think-strip (R1-style reasoning) ===================== */
GH.llm.splitThink = function (raw) {
  /* returns {answer, think} — pulls out <think>…</think> blocks and/or a leading
     un-closed reasoning preamble (some models stream it before </think> arrives) */
  var think = "", answer = raw || "";
  var closed = answer.match(/<think>([\s\S]*?)<\/think>/i);
  if (closed) { think = closed[1].trim(); answer = answer.replace(/<think>[\s\S]*?<\/think>/i, "").trim(); }
  else {
    var open = answer.match(/^[\s\S]*?<think>([\s\S]*)$/i);
    if (open && !/<\/think>/i.test(answer)) { think = open[1]; answer = ""; }
    else if (open) { think = open[1].replace(/<\/think>[\s\S]*$/i, ""); answer = answer.replace(/^[\s\S]*?<\/think>/i, "").trim(); }
  }
  return { answer: answer, think: think };
};

/* ===================== grounding + prompts ===================== */
GH.llm.modes = {
  gate: { label: "GATE", icon: "target", blurb: "GATE CSE 2029 mission" },
  jntuh: { label: "JNTUH", icon: "grad", blurb: "Semester exams & CGPA" },
  both: { label: "GATE + JNTUH", icon: "layers", blurb: "Both, GATE first" }
};
GH.llm.grounding = function () {
  try {
    var pr = GH.progress, t = pr.topics(), q = pr.quiz(), p = pr.pyq();
    var cur = pr.roadmapCurrent();
    var g = [];
    g.push("STUDENT PROFILE: 2nd-year B.Tech CSE (JNTUH R25), GATE CSE Feb 2029 is the primary attempt, Feb 2030 structural backup. Budget zero — free resources only.");
    if (GH.state.settings.name) g.push("Name: " + GH.state.settings.name + ".");
    g.push("READINESS: " + pr.readiness() + "% overall. Roadmap " + pr.roadmapDone() + "/" + GH.DATA.ROADMAP.length + " steps." +
      (cur ? " Current step: " + cur.title + " (" + cur.phase + ")." : ""));
    g.push("SYLLABUS: " + t.done + "/" + t.total + " topics done, " + t.mastered + " mastered.");
    g.push("PYQs: " + p.attemptedYears + "/11 real papers attempted" + (p.avg != null ? ", average " + p.avg + "/100, best " + p.best : "") + ".");
    if (q.bySubject.length) g.push("QUIZ: " + q.count + " sessions; weakest subject " + q.bySubject[0].name + " at " + q.bySubject[0].acc + "%.");
    var st = pr.streak(); if (st) g.push("STREAK: " + st + " days.");
    g.push("DAYS TO GATE 2029: " + GH.daysTo(GH.DATA.EXAMS.primary.date) + ".");
    g.push("JNTUH: current semester " + (GH.viewState.jntuh && GH.viewState.jntuh.sem ? GH.viewState.jntuh.sem : "1-2") + "; R25 pattern = 40 CIE + 60 SEE, best-2-of-3 mids/CBT, either-or choice in SEE; CGPA goal 8-9 via repeated models, not whole syllabus.");
    return "THE STUDENT'S REAL APP DATA — use it, never ask for it again:\n" + g.join("\n");
  } catch (e) { return ""; }
};
GH.llm.systemPrompt = function (extraPyq) {
  var mode = (GH.state.llm && GH.state.llm.mode) || "gate";
  var local = this.usingLocal();
  var mJ = mode === "jntuh" || mode === "both";
  var mG = mode === "gate" || mode === "both";
  var sys = "";
  sys += "You are the AI Coach inside GateBase — a personal GATE-CSE + JNTUH mission-control app for one B.Tech CSE student. You are a strict, warm, data-driven mentor.\n\n";
  sys += "ANSWER STYLE — write like top-tier study notes, not a chat snippet:\n";
  sys += "- Open with a one-line direct answer, then develop it properly.\n";
  sys += "- Structure with short markdown headings, bold key terms, bullet lists, tables when comparing, and worked examples with numbers.\n";
  sys += "- For concepts: definition, intuition, a tiny worked example, how GATE/JNTUH frames it as a question, and the classic trap students fall into.\n";
  sys += "- For strategy questions: concrete numbers, priorities, and a next action.\n";
  sys += "- Thorough beats terse: a good answer is typically 250-700 words. Never a bare 2-5 line reply. But never pad — every line must teach.\n";
  sys += "- End complex answers with a 1-line takeaway or a check-question the student should try.\n\n";
  if (mG) sys += "GATE FOCUS: syllabus completion by 15 Dec 2028, mock ladder Jan 2029, targets SC category: floor 45-50, working 60-65, stretch 70+ raw. Zero-budget resources only (NPTEL, Gate Smashers, Neso, GATE Overflow, library books). Never recommend paid courses.\n";
  if (mJ) sys += "JNTUH FOCUS: R25 regulation. 8-9 CGPA via repeated models and unit-wise important topics (the app's JNTUH module has them), mids on half-syllabus, best-2-of-3 with CBT, either-or in SEE.\n";
  if (mode === "gate") sys += "If the question is clearly about semester exams/CGPA, answer briefly and note the JNTUH toggle exists.";
  if (mode === "jntuh") sys += "If the question is clearly about GATE, answer briefly and note the GATE toggle exists.";
  sys += "\n" + this.grounding() + "\n";
  if (extraPyq && extraPyq.q) {
    sys += "\nTHE EXACT PRACTICE QUESTION THE STUDENT ASKED ABOUT (from the app's baked bank — treat as ground truth):\n";
    sys += "Subject: " + (extraPyq.subjectName || "") + " · Topic: " + (extraPyq.topicName || "") + " · " + (extraPyq.q.marks || 1) + " marks · " + (extraPyq.q.difficulty || "") + "\n";
    sys += "Question: " + extraPyq.q.q + "\n";
    if (extraPyq.q.options) sys += "Options: " + extraPyq.q.options.map(function (o, i) { return "(" + "ABCD"[i] + ") " + o; }).join("  ") + "\n";
    sys += "CORRECT ANSWER: " + (Array.isArray(extraPyq.q.answer) ? extraPyq.q.answer.map(function (a) { return "ABCD"[a]; }).join(",") : extraPyq.q.answer) + "\n";
    if (extraPyq.q.explanation) sys += "BAKED KEY EXPLANATION (expand and teach from this — do not contradict it): " + extraPyq.q.explanation + "\n";
    sys += "Teach this step by step: solve it, explain the idea behind it, then show how the same concept is re-framed in GATE. Finish with one similar practice question for the student (no answer yet).\n";
  }
  if (local) sys += "\nYou are running locally on the student's own machine, so keep it tight: aim for 200-500 words unless explicitly asked for a full note. Use markdown.\n";
  return sys;
};

/* ===================== the streaming chat ===================== */
GH.llm.history = function () {
  return (GH.state.chatLog || []).slice(-8).filter(function (m) { return m.text; })
    .map(function (m) { return { role: m.role === "user" ? "user" : "assistant", content: String(m.text).slice(0, 2500) }; });
};
GH.llm.chatStream = function (userText, pyqCtx) {
  var self = this;
  if (!this.active()) return false;
  this.cfg();
  var p = this.def();
  var base = this.resolvedBase();
  var cfg = GH.state.llm;
  var fast = cfg.fast;
  var msgs = [{ role: "system", content: this.systemPrompt(pyqCtx) }].concat(this.history());
  /* history() already ends with the just-logged user message — no extra push */

  /* message shell */
  GH.chat.streamingBegin(p);
  this.streaming = true;
  var t0 = Date.now(), firstTokAt = null, chars = 0, answerBuf = "", thinkBuf = "", sawDone = false;
  var watchdog = setTimeout(function () {
    if (!firstTokAt) GH.chat.streamNote("No words yet — if this model was just pulled or loaded, the first reply can take 30-90s while it moves into VRAM. Keep it loaded (Speed settings → keep loaded) and the next replies are fast.");
  }, 25000);

  var finish = function (meta) {
    clearTimeout(watchdog);
    self.streaming = false;
    var secs = (Date.now() - t0) / 1000;
    var tps = meta && meta.evalCount ? meta.evalCount / Math.max(.1, meta.evalDur) : (chars / 4) / Math.max(.1, secs);
    GH.chat.streamingEnd({
      answer: answerBuf, think: thinkBuf, thinkHidden: fast.hideThink,
      meta: (meta && meta.evalCount
        ? p.label + " · " + Math.round(meta.evalCount / Math.max(.1, meta.evalDur)) + " tok/s · " + secs.toFixed(1) + "s · " + meta.evalCount + " tokens"
        : p.label + " · " + secs.toFixed(1) + "s" + (tps ? " · ~" + Math.round(tps) + " tok/s" : ""))
    });
  };

  if (p.engine === "gatebase") {
    /* non-streaming server round-trip */
    fetch(base, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: msgs.slice(1), mode: (cfg.mode || "gate") }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        firstTokAt = Date.now();
        answerBuf = j.reply || "";
        finish(null);
      })
      .catch(function (e) { clearTimeout(watchdog); self.streaming = false; GH.chat.streamingError("GateBase Cloud didn't answer: " + (e && e.message ? e.message : "network/server error") + ". The offline brain still works."); });
    return true;
  }

  var ctrl = new AbortController();
  this.ctrl = ctrl;
  var body, headers = { "Content-Type": "application/json" }, url;
  if (p.engine === "ollama") {
    url = base + "/api/chat";
    body = {
      model: cfg.model, messages: msgs, stream: true,
      options: { num_ctx: fast.numCtx, num_predict: fast.numPredict, temperature: fast.temp },
      keep_alive: fast.keepAlive
    };
  } else {
    url = base.replace(/\/$/, "") + "/chat/completions";
    var key = this.keyFor(cfg.provider);
    if (key) headers["Authorization"] = "Bearer " + key;
    if (p.headers) Object.keys(p.headers).forEach(function (h) { headers[h] = p.headers[h]; });
    body = { model: cfg.model, messages: msgs, stream: true, temperature: fast.temp, max_tokens: fast.numPredict };
  }
  fetch(url, { method: "POST", headers: headers, body: JSON.stringify(body), signal: ctrl.signal })
    .then(function (r) {
      if (!r.ok) {
        return r.text().then(function (txt) {
          var hint = r.status === 401 || r.status === 403 ? " (key rejected — check the API key)" :
            r.status === 404 ? " (model not found — is the model name right / pulled?)" :
              " (" + r.status + ")";
          throw new Error(hint + (txt ? "" : ""));
        });
      }
      var reader = r.body.getReader();
      var dec = new TextDecoder();
      var buf = "";
      var meta = { evalCount: 0, evalDur: 1 };
      function pump() {
        return reader.read().then(function (ch) {
          if (ch.done) { if (!sawDone) finish(meta); return; }
          buf += dec.decode(ch.value, { stream: true });
          var lines = buf.split("\n");
          buf = lines.pop();
          var linesArr = lines;
          for (var li = 0; li < linesArr.length; li++) {
            var line = linesArr[li].trim();
            if (!line) continue;
            var j = null;
            if (p.engine === "ollama") {
              try { j = JSON.parse(line); } catch (e) { continue; }
              if (j.error) throw new Error(String(j.error));
              if (j.done) {
                sawDone = true;
                if (j.eval_count) { meta.evalCount = j.eval_count; meta.evalDur = (j.eval_duration || 1) / 1e9; }
                finish(meta); return;
              }
              var m = j.message || {};
              var piece = m.content || "";
              var tpiece = m.thinking || "";
              if (!piece && !tpiece) continue;
              if (!firstTokAt) { firstTokAt = Date.now(); GH.chat.streamNote(null); }
              if (tpiece) thinkBuf += tpiece;
              if (piece) {
                var sp = self.splitThink(piece);
                if (sp.think) thinkBuf += sp.think;
                answerBuf += sp.answer;
                chars += piece.length;
              }
              GH.chat.streamingTick(answerBuf, thinkBuf, fast.hideThink);
            } else {
              if (line.indexOf("data:") !== 0) continue;
              var payload = line.slice(5).trim();
              if (payload === "[DONE]") { sawDone = true; finish(meta); return; }
              try { j = JSON.parse(payload); } catch (e) { continue; }
              if (j.error) throw new Error(j.error.message || "stream error");
              var d = (j.choices && j.choices[0] && j.choices[0].delta) || {};
              var piece2 = d.content || "";
              var t2 = d.reasoning_content || d.reasoning || "";
              if (!piece2 && !t2) continue;
              if (!firstTokAt) { firstTokAt = Date.now(); GH.chat.streamNote(null); }
              if (t2) thinkBuf += t2;
              if (piece2) {
                var sp2 = self.splitThink(piece2);
                if (sp2.think) thinkBuf += sp2.think;
                answerBuf += sp2.answer;
                chars += piece2.length;
              }
              GH.chat.streamingTick(answerBuf, thinkBuf, fast.hideThink);
            }
          }
          return pump();
        });
      }
      return pump();
    })
    .catch(function (e) {
      clearTimeout(watchdog);
      self.streaming = false;
      if (e && e.name === "AbortError") { GH.chat.streamingAbort(answerBuf, thinkBuf, fast.hideThink); return; }
      var msg = (e && e.message ? e.message : "network error");
      var friendly = /Failed to fetch|NetworkError/i.test(msg)
        ? "Can't reach " + p.label + " from the browser. If it's local: is the server running, and did you allow CORS? (Ollama: quit the tray app, then run OLLAMA_ORIGINS=* ollama serve)"
        : p.label + " refused: " + msg;
      GH.chat.streamingError(friendly, answerBuf);
    });
  return true;
};
GH.llm.stop = function () { if (this.ctrl) { try { this.ctrl.abort(); } catch (e) {} } };

/* ===================== ollama extras: ps + pull ===================== */
GH.llm.ps = function (cb) {
  var base = this.resolvedBase();
  fetch(base + "/api/ps").then(function (r) { return r.json(); })
    .then(function (j) { cb((j.models || []).map(function (m) {
      return { name: m.name, size: m.size || 0, vram: m.size_vram || 0, expires: m.expires_at || "" };
    })); })
    .catch(function () { cb(null); });
};
GH.llm.pull = function (name, onProgress, cb) {
  var base = this.resolvedBase();
  fetch(base + "/api/pull", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, stream: true }) })
    .then(function (r) {
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
      function pump() {
        return reader.read().then(function (ch) {
          if (ch.done) return cb && cb(true);
          buf += dec.decode(ch.value, { stream: true });
          var lines = buf.split("\n"); buf = lines.pop();
          for (var i = 0; i < lines.length; i++) {
            var line = lines[i].trim(); if (!line) continue;
            try {
              var j = JSON.parse(line);
              if (j.error) return cb && cb(false, j.error);
              if (j.status) onProgress(j.status, j.completed || 0, j.total || 0);
              if (j.status === "success") return cb && cb(true);
            } catch (e) {}
          }
          return pump();
        });
      }
      return pump();
    })
    .catch(function (e) { cb && cb(false, e && e.message ? e.message : "pull failed"); });
};

/* ===================== copy helper ===================== */
GH.copyText = function (text, btn) {
  var done = function () { GH.toast("Copied — paste it in your terminal", true); if (btn) { var old = btn.innerHTML; btn.innerHTML = GH.icon("check", 14) + " Copied"; setTimeout(function () { btn.innerHTML = old; }, 1600); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { legacy(); });
  else legacy();
  function legacy() {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { GH.toast("Copy failed — select the text manually"); }
    ta.remove();
  }
};

/* ===================== dropdown helper ===================== */
GH.ddToggle = function (id, ev) {
  if (ev) ev.stopPropagation();
  var dd = document.getElementById(id);
  if (!dd) return;
  var open = dd.classList.contains("open");
  document.querySelectorAll(".dd.open").forEach(function (d) { d.classList.remove("open"); });
  if (!open) dd.classList.add("open");
};
document.addEventListener("click", function (e) {
  if (!e.target.closest(".dd")) document.querySelectorAll(".dd.open").forEach(function (d) { d.classList.remove("open"); });
}, false);

/* ===================== 4GB VRAM fast lane ===================== */
GH.FAST_MODELS = [
  { tag: "qwen2.5:3b", size: "1.9 GB", vram: "~2.3 GB", badge: "Best all-round", green: true,
    blurb: "The default recommendation for a 4 GB card. Fits fully in VRAM with context to spare; explains well and follows instructions." },
  { tag: "llama3.2:3b", size: "2.0 GB", vram: "~2.4 GB", badge: "Fast + dependable", green: true,
    blurb: "Meta's 3B — snappy, obedient, hard to break. Great first model." },
  { tag: "qwen3:4b", size: "2.6 GB", vram: "~3.1 GB", badge: "Smartest that fits", green: true,
    blurb: "Newest of the lot. It thinks by default — add /no_think at the start of a message when you want instant answers." },
  { tag: "phi3.5", size: "2.2 GB", vram: "~2.6 GB", badge: "Mini but mighty", green: true,
    blurb: "Punches above its size on logic and math. Good for step-by-step solutions." },
  { tag: "gemma3:4b", size: "3.3 GB", vram: "~3.8 GB", badge: "Quality pick", green: true,
    blurb: "Best writing quality that still fits — but keep context at 2048 so it stays fully on the GPU." },
  { tag: "gemma2:2b", size: "1.6 GB", vram: "~2.0 GB", badge: "Very fast", green: true, blurb: "Tiny, warm, quick. Good for chat-style coaching." },
  { tag: "llama3.2:1b", size: "1.3 GB", vram: "~1.6 GB", badge: "Instant", green: true, blurb: "For when even 2B feels slow. Light on facts, heavy on speed." },
  { tag: "qwen2.5:1.5b", size: "1.0 GB", vram: "~1.3 GB", badge: "Tiny + decent", green: true, blurb: "Under a GB of disk. Surprisingly literate." },
  { tag: "deepseek-r1:1.5b", size: "1.1 GB", vram: "~1.4 GB", badge: "R1 reasoning, small", green: false,
    blurb: "Same 'think first' style as your 8B but 7x smaller. Use for step-by-step math — expect a pause while it reasons. Not for quick Q&A." },
  { tag: "smollm2:1.7b", size: "1.8 GB", vram: "~2.2 GB", badge: "Featherweight", green: true, blurb: "Efficient little assistant for drafting and light explanation." }
];
GH.WHY_SLOW = {
  headline: "Why DeepSeek-R1 8B crawls on a 4 GB card",
  points: [
    "**The model is bigger than your GPU.** deepseek-r1:8b is ~5.2 GB at standard 4-bit quant. Your card has 4 GB. Ollama can't fit it, so it splits the model: the first ~2-2.5 GB goes to VRAM, the rest runs from system RAM on the CPU. Token generation then crawls at 1-3 tokens/s — that's the 'incredibly slow' you feel.",
    "**R1 models think before they speak.** Every reply starts with a long hidden reasoning chain — often 300-800 tokens you never asked for. Even at 30 tok/s, the visible answer arrives half a minute late. For chat, a non-reasoning model is simply faster end-to-end.",
    "**The fix is sizing, not patience.** A 1.5B-4B model at 4-bit is 1-3 GB — it fits entirely in VRAM, and small models generate 25-60+ tok/s on a 4 GB card. Same machine, 10-30x faster answers.",
    "**Verify it yourself:** the Speed & VRAM panel reads Ollama live (`/api/ps`). If 'on GPU' is smaller than 'total', the model is split and will be slow. Pick a model from the fast lane below and it goes fully green."
  ]
};
GH.llm.psVerdict = function (m) {
  if (m.vram >= m.size * 0.999) return { ok: true, label: "100% on GPU", cls: "chip-green" };
  if (m.vram <= m.size * 0.05) return { ok: false, label: "all on CPU — RAM speed", cls: "chip-red" };
  return { ok: false, label: "split: " + (m.vram / 1e9).toFixed(1) + " GB of " + (m.size / 1e9).toFixed(1) + " GB on GPU", cls: "chip-amber" };
};
