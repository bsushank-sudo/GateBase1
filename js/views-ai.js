/* GateBase v2.5 — views-ai.js: the AI Coach module — a clean, spacious Q&A view.
   The Opportunity Radar moved to Parallel Tracks (module separation): the coach
   answers, teaches and cross-checks; the Radar hunts. */
window.GH = window.GH || {};

GH.viewState.ai = GH.viewState.ai || {};

/* ---------- helpers for the provider bar ---------- */
GH.llmBarLabel = function () {
  var d = GH.llm.def();
  if (!GH.llm.active()) return { t: "Offline brain", sub: "no setup · always on" };
  return { t: d.label, sub: GH.state.llm.model || "pick a model" };
};

/* ---------- the module view ---------- */
GH.views.ai = function () {
  var act = GH.llm.active();
  var d = GH.llm.def();
  var mode = (GH.state.llm && GH.state.llm.mode) || "gate";
  var bar = GH.llmBarLabel();

  var head =
    '<div class="page-head coach-head"><div><h1>AI Coach</h1><p>Q&amp;A, teaching, progress check-ins — and cross-checking your Radar finds. Deep study-note answers come from a connected AI: local (free, private) or cloud.</p></div>' +
    '<span class="ai-status' + (act ? " on" : "") + '" id="aiMode" onclick="GH.ai.setupDrawer()" style="cursor:pointer"></span></div>';

  /* ---- provider bar (model-picker style) ---- */
  var providerMenu = GH.LLM_PROVIDERS.map(function (p) {
    var on = (GH.state.llm && GH.state.llm.provider) === p.id;
    var ic = p.kind === "local" ? "chip" : p.kind === "cloud" ? "cloud" : p.kind === "hosted" ? "grad" : "sparkles";
    return '<button class="dd-item' + (on ? " on" : "") + '" onclick="GH.llm.pickProvider(\'' + p.id + '\')">' +
      '<span class="dd-ic">' + GH.icon(ic, 15) + "</span>" +
      "<span><b>" + p.label + '</b><span class="dd-sub">' + p.sub + "</span></span>" +
      (on ? '<span class="chip chip-green" style="margin-left:auto">on</span>' : "") +
      "</button>";
  }).join("");

  var modelItems = "";
  if (act) {
    var models = GH.llm.viewState.models || [];
    if (!models.length && GH.state.llm.model) models = [GH.state.llm.model];
    modelItems = models.map(function (m) {
      var on = m === GH.state.llm.model;
      var fast = GH.FAST_MODELS.find(function (f) { return f.tag === m; });
      return '<button class="dd-item' + (on ? " on" : "") + '" onclick="GH.llm.setModel(\'' + m.replace(/'/g, "\\'") + '\');GH.refresh();GH.chat.updateMode();GH.chat.renderChips()">' +
        "<span><b>" + GH.esc(m) + "</b>" +
        (fast ? '<span class="dd-sub">' + fast.badge + " · " + fast.vram + " VRAM · fits 4 GB</span>" : "") +
        "</span>" + (on ? '<span class="chip chip-green" style="margin-left:auto">on</span>' : "") + "</button>";
    }).join("") +
      (d.engine === "ollama" ? '<div class="dd-sep"></div><button class="dd-item" onclick="GH.ai.speedDrawer()"><span class="dd-ic">' + GH.icon("zap", 15) + '</span><span><b>Fast lane for 4 GB VRAM</b><span class="dd-sub">models that fit your GPU + one-tap pull</span></span></button>' : "") +
      '<div class="dd-sep"></div><button class="dd-item" onclick="GH.llm.refreshModels(function(){GH.refresh()})"><span class="dd-ic">' + GH.icon("refresh", 15) + "</span><span><b>Refresh model list</b></span></button>";
  }

  var modeBtn = GH.llm.modes[mode] || GH.llm.modes.gate;
  var modeItems = ["gate", "jntuh", "both"].map(function (mk) {
    var mm = GH.llm.modes[mk];
    var on = mk === mode;
    return '<button class="dd-item' + (on ? " on" : "") + '" onclick="GH.llm.setMode(\'' + mk + '\');GH.refresh()"><span class="dd-ic">' + GH.icon(mm.icon, 15) + "</span><span><b>" + mm.label + "</b><span class='dd-sub'>" + mm.blurb + "</span></span>" + (on ? '<span class="chip chip-accent" style="margin-left:auto">on</span>' : "") + "</button>";
  }).join("");

  var bar2 =
    '<div class="llm-bar">' +
    '<div class="dd" id="ddProvider"><button class="dd-btn" onclick="GH.ddToggle(\'ddProvider\',event)">' + GH.icon(act ? (d.kind === "local" ? "chip" : d.kind === "cloud" ? "cloud" : "grad") : "sparkles", 15) + "<b>" + GH.esc(bar.t) + '</b><span class="dd-caret">' + GH.icon("chevD", 13) + "</span></button>" +
    '<div class="dd-menu">' + providerMenu + "</div></div>" +
    ((act && d.engine !== "gatebase") ? '<div class="dd" id="ddModel"><button class="dd-btn" onclick="GH.ddToggle(\'ddModel\',event)"><b>' + GH.esc(GH.state.llm.model || "Model") + '</b><span class="dd-caret">' + GH.icon("chevD", 13) + "</span></button>" +
      '<div class="dd-menu">' + modelItems + "</div></div>" : "") +
    '<div class="dd" id="ddMode"><button class="dd-btn" onclick="GH.ddToggle(\'ddMode\',event)"><b>' + modeBtn.label + '</b><span class="dd-caret">' + GH.icon("chevD", 13) + "</span></button>" +
    '<div class="dd-menu">' + modeItems + "</div></div>" +
    (act && d.id === "ollama" ? '<button class="btn btn-ghost btn-sm" onclick="GH.ai.speedDrawer()">' + GH.icon("zap", 14) + " Speed &amp; VRAM</button>" : "") +
    (act ? '<button class="btn btn-ghost btn-sm" onclick="GH.llm.disconnect();GH.refresh();GH.chat.updateMode();GH.chat.renderChips()">Disconnect</button>' : '<button class="btn btn-soft btn-sm" onclick="GH.ai.setupDrawer()">' + GH.icon("link", 14) + " Connect AI</button>") +
    "</div>";

  /* ---- conversation ---- */
  var log = (GH.state.chatLog || []).slice(-30);
  var msgs = log.map(function (m) {
    var links = "";
    if (m.links && m.links.length) {
      links = '<div class="msg-links">' + m.links.map(function (l) {
        return '<a class="m-link" href="' + GH.esc(l.url) + '" target="_blank" rel="noopener">' + GH.icon(l.icon || "external", 13) + " " + GH.esc(l.label) + "</a>";
      }).join("") + "</div>";
    }
    var think = "";
    if (m.think) think = '<details class="s-think-det"><summary>' + GH.icon("sparkles", 13) + " reasoned " + m.think.length + ' chars — show</summary><div class="th-b">' + GH.md(m.think) + "</div></details>";
    var meta = m.meta ? '<div class="s-meta">' + GH.esc(m.meta) + "</div>" : "";
    return '<div class="msg ' + (m.role === "user" ? "user" : "bot") + '">' + think + GH.chat.fmt(m.text) + links + meta + "</div>";
  }).join("");

  var chips = '<div class="chat-chips" id="aiChips"></div>';
  var composer =
    '<div class="chat-input">' +
    '<textarea id="aiInput" rows="1" placeholder="Ask anything — concepts, strategy, &quot;explain DS question 12&quot;…" onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();GH.chat.send()}" oninput="GH.chat.grow(this)"></textarea>' +
    '<button class="btn btn-primary chat-send" id="aiSend" onclick="GH.chat.send()" aria-label="Send">' + GH.icon("send", 17) + "</button>" +
    "</div>";

  var convo = '<div class="ai-chat-card">' +
    '<div class="chat-msgs" id="aiMsgs">' + msgs + "</div>" +
    chips + composer +
    "</div>";

  return head + bar2 + convo;
};

GH.after.ai = function () {
  GH.chat.bind();
  GH.chat.grow(document.getElementById("aiInput"));
  GH.chat.updateMode();
  GH.chat.scroll();
};

GH.chat.grow = function (el) {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = Math.min(140, el.scrollHeight) + "px";
};

/* ---------- pick a provider from the dropdown -> open its connect form ---------- */
GH.llm.pickProvider = function (pid) {
  document.querySelectorAll(".dd.open").forEach(function (d) { d.classList.remove("open"); });
  if (pid === "offline") { GH.llm.disconnect(); GH.refresh(); GH.chat.updateMode(); GH.chat.renderChips(); return; }
  GH.ai.connectForm(pid);
};

/* ================= the connect / setup drawer ================= */
GH.ai.setupDrawer = function () {
  var act = GH.llm.active();
  var html = "";

  html += '<div class="llm-hero"><b>Use a bigger brain — in 60 seconds</b><p>You do <b>not</b> host anything. A local AI runs on your own machine (this page talks to it straight from the browser); a cloud AI just needs a key. Your keys stay in your browser only.</p></div>';

  html += '<div class="llm-grid">';
  /* local */
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'ollama\')"><div class="llm-opt-ic">' + GH.icon("chip", 20) + "</div><div><b>Ollama</b><span>Free · private · your GPU. Best with the fast-lane models for 4 GB VRAM.</span></div>" + GH.icon("chevR", 16) + "</div>";
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'lmstudio\')"><div class="llm-opt-ic">' + GH.icon("chip", 20) + "</div><div><b>LM Studio</b><span>Free · private · friendly UI, one CORS toggle.</span></div>" + GH.icon("chevR", 16) + "</div>";
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'customlocal\')"><div class="llm-opt-ic">' + GH.icon("chip", 20) + "</div><div><b>Other local</b><span>llama.cpp, Jan, GPT4All, KoboldCpp, vLLM — any OpenAI-style local server.</span></div>" + GH.icon("chevR", 16) + "</div>";
  /* cloud */
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'gemini\')"><div class="llm-opt-ic cloud">' + GH.icon("cloud", 20) + "</div><div><b>Google Gemini</b><span>Free tier · Gemini 3 Pro &amp; Flash. Key from aistudio.google.com.</span></div>" + GH.icon("chevR", 16) + "</div>";
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'groq\')"><div class="llm-opt-ic cloud">' + GH.icon("cloud", 20) + "</div><div><b>Groq</b><span>Very fast cloud · generous free tier.</span></div>" + GH.icon("chevR", 16) + "</div>";
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'openrouter\')"><div class="llm-opt-ic cloud">' + GH.icon("cloud", 20) + "</div><div><b>OpenRouter</b><span>One key, hundreds of models incl. free ones.</span></div>" + GH.icon("chevR", 16) + "</div>";
  html += '<div class="llm-opt" onclick="GH.ai.connectForm(\'gatebase\')"><div class="llm-opt-ic site">' + GH.icon("grad", 20) + "</div><div><b>GateBase Cloud</b><span>This site's own server — no key, works right here in the preview.</span></div>" + GH.icon("chevR", 16) + "</div>";
  html += "</div>";

  html += '<div class="llm-or">or</div>';
  html += '<button class="btn btn-soft" style="width:100%" onclick="GH.ai.findLocal()">' + GH.icon("search", 16) + " Find local AI automatically</button>";
  html += '<p class="hint" style="text-align:center;margin-top:8px">Probes Ollama :11434, LM Studio :1234, llama.cpp :8080, Jan :1337, GPT4All :4891, KoboldCpp :5001, vLLM :8000</p>';

  if (act) {
    var d = GH.llm.def();
    html += '<div class="callout mt14"><span class="c-ic">' + GH.icon("check", 16) + "</span><div><b>Connected: " + d.label + " · " + GH.state.llm.model + "</b><br>Switch anytime from the top bar. <span class='link-plain' onclick='GH.closeDrawer();GH.ai.speedDrawer()'>Speed &amp; VRAM</span> shows what fits your GPU.</div></div>";
  }

  html += '<div class="mt14" style="font-size:12px;color:var(--muted)">How local works, no hosting: start the AI on your machine so the browser is allowed to call it — <code>OLLAMA_ORIGINS=* ollama serve</code> for Ollama, the CORS toggle for LM Studio — then come back and press Find. The app itself can even be a file you double-click.</div>';
  GH.drawer('<h2 class="drawer-title">' + GH.icon("sparkles", 20) + " Connect an AI</h2>", html);
};

/* ---------- one provider's connect form ---------- */
GH.ai.connectForm = function (pid) {
  var p = GH.providerDef(pid);
  if (!p) return;
  var isLocal = p.kind === "local";
  var baseVal = (GH.state.llm && GH.state.llm.provider === pid && GH.state.llm.base) || p.base;
  var keyVal = GH.llm.keyFor(pid) || "";
  var keyRow = p.needsKey || pid === "customapi"
    ? '<div class="field"><label>' + (p.keyLabel || "API key (optional for some endpoints)") + "</label>" +
      '<input id="llmKey" type="password" value="' + GH.esc(keyVal) + '" placeholder="' + (p.keyUrl ? "Paste your key — stored only in this browser" : "key (leave empty if none needed)") + '"></div>' +
      (p.keyUrl ? '<div class="hint" style="margin:-6px 0 10px"><a href="' + p.keyUrl + '" target="_blank" rel="noopener">Get a key ↗</a> — free tier is enough. It is saved in localStorage on your device only, never sent anywhere but ' + GH.esc(p.label) + ".</div>" : "")
    : "";
  var customBase = (pid === "customapi" || pid === "customlocal" || isLocal)
    ? '<div class="field"><label>Base URL' + (pid === "customapi" || pid === "customlocal" ? " (required)" : " (already correct for standard installs)") + "</label>" +
      '<input id="llmBase" value="' + GH.esc(baseVal) + '" placeholder="http://localhost:11434"></div>'
    : "";

  var body =
    '<div class="llm-form"><div class="llm-form-head"><span class="llm-opt-ic">' + GH.icon(p.kind === "local" ? "chip" : p.kind === "cloud" ? "cloud" : "grad", 20) + "</span><div><b>" + p.label + '</b><span>' + p.sub + "</span></div></div>" +
    '<div class="callout"><span class="c-ic">' + GH.icon("info", 16) + "</span><div>" + p.cors + "</div></div>" +
    customBase + keyRow +
    '<div id="llmTestOut" class="hint" style="min-height:20px"></div></div>';

  var actions =
    '<button class="btn btn-ghost" onclick="GH.ai.setupDrawer()">Back</button>' +
    '<button class="btn btn-soft" onclick="GH.ai.doTest(\'' + pid + '\')">Test</button>' +
    '<button class="btn btn-primary" onclick="GH.ai.doConnect(\'' + pid + '\')">' + GH.icon("check", 15) + " Connect</button>";
  GH.modal("Connect — " + p.label, body, actions);
};

GH.ai.doTest = function (pid) {
  var out = document.getElementById("llmTestOut");
  if (out) out.innerHTML = '<span class="spin" style="display:inline-flex">' + GH.icon("refresh", 14) + "</span> probing…";
  var p = GH.providerDef(pid);
  var base = (document.getElementById("llmBase") || {}).value || p.base;
  var keyEl = document.getElementById("llmKey");
  if (keyEl && keyEl.value.trim()) GH.llm.setKey(pid, keyEl.value.trim());
  GH.llm.test(pid, base, function (ok, info) {
    var out2 = document.getElementById("llmTestOut");
    if (!out2) return;
    out2.innerHTML = ok
      ? '<span style="color:var(--green)"><b>✓ ' + GH.esc(info) + "</b></span>"
      : '<span style="color:var(--red)">' + GH.esc(info) + "</span>";
  });
};

GH.ai.doConnect = function (pid) {
  var p = GH.providerDef(pid);
  var base = (document.getElementById("llmBase") || {}).value || p.base;
  var keyEl = document.getElementById("llmKey");
  if (keyEl && keyEl.value.trim()) GH.llm.setKey(pid, keyEl.value.trim());
  var out = document.getElementById("llmTestOut");
  if (out) out.innerHTML = "connecting…";
  if (pid === "customapi" || pid === "customlocal") {
    if (!base || !/^https?:\/\//.test(base)) { if (out) out.innerHTML = '<span style="color:var(--red)">Enter a valid base URL starting with http:// or https://</span>'; return; }
  }
  GH.llm.connect(pid, base, "", function (ok, info) {
    var out2 = document.getElementById("llmTestOut");
    if (ok) {
      GH.closeModal();
      GH.closeDrawer();
      GH.llm.refreshModels(function () { GH.refresh(); });
      GH.toast("Connected — " + p.label + (GH.state.llm.model ? " · " + GH.state.llm.model : ""), true);
      GH.chat.updateMode();
      GH.chat.renderChips();
      GH.chat.bot("Connected to **" + p.label + "**" + (GH.state.llm.model ? " with **" + GH.state.llm.model + "**" : "") + ". Ask me anything — I'll answer in full study-note style, grounded in your real app data.\n\n" + (pid === "ollama" ? "On a 4 GB GPU? Open **Speed &amp; VRAM** to see which models fit your card and pull one in a tap." : ""));
      GH.chat.scroll();
    } else if (out2) {
      out2.innerHTML = '<span style="color:var(--red)">' + GH.esc(info) + "</span>";
    }
  });
};

/* ---------- auto discovery ---------- */
GH.ai.findLocal = function () {
  var btn = document.querySelector(".llm-find-out");
  var html = '<div id="findOut" class="llm-find-out"><span class="spin" style="display:inline-flex">' + GH.icon("refresh", 15) + "</span> probing local ports…</div>";
  var holder = document.getElementById("findOut");
  if (holder) holder.remove();
  var dEl = document.getElementById("drawer");
  if (dEl) dEl.insertAdjacentHTML("beforeend", html);
  GH.llm.probeLocal(function (found) {
    var o = document.getElementById("findOut");
    if (!o) return;
    if (!found.length) {
      o.innerHTML = '<div class="callout warn"><span class="c-ic">' + GH.icon("alert", 16) + '</span><div><b>No local AI answered.</b> Start one first — Ollama: quit the tray app, run <code>OLLAMA_ORIGINS=* ollama serve</code> in a terminal, then press Find again.</div></div>';
      return;
    }
    o.innerHTML = '<div class="hint" style="margin-bottom:8px"><b>Found ' + found.length + ":</b></div>" + found.map(function (sp) {
      return '<div class="llm-opt" onclick="GH.closeDrawer();GH.ai.connectForm(\'' + sp.id + '\')"><div class="llm-opt-ic">' + GH.icon("chip", 18) + "</div><div><b>" + sp.label + "</b><span>listening on localhost:" + sp.port + "</span></div>" + GH.icon("chevR", 16) + "</div>";
    }).join("") + '<button class="btn btn-soft mt14" style="width:100%" onclick="GH.ai.connectForm(\'' + found[0].id + '\')">Connect to ' + found[0].label + "</button>";
  });
};

/* ================= Speed & VRAM drawer (4 GB fast lane) ================= */
GH.ai.speedDrawer = function () {
  GH.llm.cfg();
  var fast = GH.state.llm.fast;
  var installed = (GH.llm.viewState.models || []);
  var modelsHtml = GH.FAST_MODELS.map(function (f) {
    var have = installed.indexOf(f.tag) >= 0;
    var on = GH.state.llm.provider === "ollama" && GH.state.llm.model === f.tag;
    return '<div class="fm-item' + (on ? " on" : "") + '">' +
      '<div class="fm-main"><div class="fm-name"><b>' + f.tag + '</b> <span class="chip ' + (f.green ? "chip-green" : "chip-amber") + '">' + f.badge + "</span>" + (on ? ' <span class="chip chip-accent">active</span>' : "") + "</div>" +
      '<div class="fm-sub">' + f.blurb + "</div>" +
      '<div class="fm-meta"><span class="chip chip-gray">' + GH.icon("download", 12) + " " + f.size + '</span> <span class="chip chip-gray">≈' + f.vram + " in VRAM</span></div>" +
      (have ? '<div class="fm-have">' + GH.icon("check", 13) + " already installed</div>" : "") + "</div>" +
      '<div class="fm-act">' +
      (have
        ? (on ? '<span class="chip chip-green">in use</span>' : '<button class="btn btn-ghost btn-sm" onclick="GH.llm.setModel(\'' + f.tag + '\');GH.refresh()">Use</button>')
        : '<button class="btn btn-primary btn-sm" onclick="GH.llm.pullStart(\'' + f.tag + '\')">Pull ' + GH.icon("download", 13) + "</button>") +
      '<button class="btn btn-ghost btn-sm" onclick="GH.copyText(\'ollama pull ' + f.tag + '\',this)" title="Copy the terminal command">' + GH.icon("file", 13) + "</button>" +
      "</div></div>";
  }).join("");

  var speedHtml =
    '<div class="sp-row"><label>Answer length cap <span class="hint">shorter = faster replies</span></label><div class="sp-opts" data-k="numPredict">' +
    [256, 512, 768, 1024, 0].map(function (v) {
      return '<button class="sp-opt' + (fast.numPredict === v ? " on" : "") + '" onclick="GH.llm.setFast(\'numPredict\',' + v + ');GH.ai.speedDrawer()">' + (v ? v + " tok" : "off") + "</button>";
    }).join("") + "</div></div>" +
    '<div class="sp-row"><label>Context window <span class="hint">smaller = more VRAM headroom</span></label><div class="sp-opts">' +
    [1024, 2048, 4096, 8192].map(function (v) {
      return '<button class="sp-opt' + (fast.numCtx === v ? " on" : "") + '" onclick="GH.llm.setFast(\'numCtx\',' + v + ');GH.ai.speedDrawer()">' + v + "</button>";
    }).join("") + "</div></div>" +
    '<div class="sp-row"><label>Keep model loaded <span class="hint">avoids the reload pause</span></label><div class="sp-opts">' +
    [["5m", "5 min"], ["30m", "30 min"], ["1h", "1 hour"], ["-1", "always"]].map(function (v) {
      return '<button class="sp-opt' + (fast.keepAlive === v[0] ? " on" : "") + '" onclick="GH.llm.setFast(\'keepAlive\',\'' + v[0] + '\');GH.ai.speedDrawer()">' + v[1] + "</button>";
    }).join("") + "</div></div>" +
    '<div class="sp-row"><label>Hide reasoning chains <span class="hint">for R1-style models</span></label><div class="sp-opts">' +
    '<button class="sp-opt' + (fast.hideThink ? " on" : "") + '" onclick="GH.llm.setFast(\'hideThink\',true);GH.ai.speedDrawer()">Hide</button>' +
    '<button class="sp-opt' + (!fast.hideThink ? " on" : "") + '" onclick="GH.llm.setFast(\'hideThink\',false);GH.ai.speedDrawer()">Show</button></div></div>' +
    '<div class="sp-row"><label>Temperature <span class="hint">lower = more precise</span></label><div class="sp-opts">' +
    [0.4, 0.6, 0.8].map(function (v) {
      return '<button class="sp-opt' + (fast.temp === v ? " on" : "") + '" onclick="GH.llm.setFast(\'temp\',' + v + ');GH.ai.speedDrawer()">' + v + "</button>";
    }).join("") + "</div></div>";

  var why = GH.WHY_SLOW.points.map(function (p) { return "<li>" + GH.md(p) + "</li>"; }).join("");

  var html =
    '<div class="llm-hero"><b>' + GH.WHY_SLOW.headline + "</b><ul class='why-list'>" + why + "</ul></div>" +
    '<div class="section-title" style="margin-top:18px">Fast lane — models that fit 4 GB VRAM</div>' +
    '<div class="fm-list">' + modelsHtml + "</div>" +
    '<div id="pullOut"></div>' +
    '<div class="section-title" style="margin-top:22px">Live status — what\'s on your GPU right now</div>' +
    '<div id="psOut"><span class="hint">checking…</span></div>' +
    '<div class="section-title" style="margin-top:22px">Speed settings</div>' +
    speedHtml +
    '<p class="hint" style="margin-top:12px">These apply to Ollama (num_predict / num_ctx / keep_alive) and to cloud APIs (max_tokens). Context window applies to Ollama only.</p>';
  GH.drawer('<h2 class="drawer-title">' + GH.icon("zap", 20) + " Speed &amp; VRAM — the 4 GB fast lane</h2>", html);
  GH.llm.psStart();
};

GH.llm.psStart = function () {
  var out = document.getElementById("psOut");
  if (!out) return;
  GH.llm.ps(function (models) {
    var o = document.getElementById("psOut");
    if (!o) return;
    if (models === null) {
      o.innerHTML = '<div class="callout warn"><span class="c-ic">' + GH.icon("alert", 16) + '</span><div><b>Can\'t read /api/ps.</b> Update Ollama to 0.5.10+ to see the GPU/CPU split. Terminal alternative: <code>ollama ps</code> — the PROCESSOR column says who\'s doing the work.</div></div>';
      return;
    }
    if (!models.length) { o.innerHTML = '<span class="hint">No models loaded right now. The first message loads one (keep_alive holds it in VRAM for the next reply).</span>'; return; }
    o.innerHTML = models.map(function (m) {
      var v = GH.llm.psVerdict(m);
      return '<div class="ps-row"><div class="ps-main"><b>' + GH.esc(m.name) + "</b><span>" + (m.size / 1e9).toFixed(1) + " GB total · " + (m.vram / 1e9).toFixed(1) + " GB on GPU" + (m.expires ? " · unloads " + new Date(m.expires).toLocaleTimeString("en-IN") : "") + "</span></div>" +
        '<span class="chip ' + v.cls + '">' + v.label + "</span></div>";
    }).join("") + '<div class="row mt8" style="gap:8px"><button class="btn btn-ghost btn-sm" onclick="GH.llm.psStart()">' + GH.icon("refresh", 13) + ' Refresh</button><span class="hint">green = fully on GPU (fast). amber/red = split or on CPU (slow) — pick a smaller model from the fast lane.</span></div>';
  });
};

GH.llm.pullStart = function (tag) {
  var out = document.getElementById("pullOut");
  if (out) out.innerHTML = '<div class="pull-box"><b>Pulling ' + GH.esc(tag) + '…</b><div class="pull-bar"><i id="pullBar" style="width:0%"></i></div><span class="hint" id="pullTxt">starting…</span><br><span class="hint">First pull downloads the model (~' + (GH.FAST_MODELS.find(function (f) { return f.tag === tag; }) || {}).size + "). Later replies are instant.</span></div>";
  GH.llm.pull(tag, function (status, done, total) {
    var bar = document.getElementById("pullBar"), txt = document.getElementById("pullTxt");
    if (bar && total) bar.style.width = Math.round(100 * done / total) + "%";
    if (txt) txt.textContent = status + (total ? " · " + (done / 1e9).toFixed(1) + " / " + (total / 1e9).toFixed(1) + " GB" : "");
  }, function (ok, err) {
    var out2 = document.getElementById("pullOut");
    if (!out2) return;
    if (ok) {
      out2.innerHTML = '<div class="callout"><span class="c-ic">' + GH.icon("check", 16) + '</span><div><b>' + GH.esc(tag) + ' is ready.</b> Setting it active for the coach.</div></div>';
      GH.llm.setModel(tag);
      GH.llm.refreshModels(function () { GH.refresh(); GH.chat.updateMode(); });
      GH.toast(tag + " ready — set as your coach model", true);
    } else {
      out2.innerHTML = '<div class="callout warn"><span class="c-ic">' + GH.icon("alert", 16) + '</span><div><b>Pull failed:</b> ' + GH.esc(err || "is Ollama running?") + ' — or copy the command and run it in a terminal: <code>ollama pull ' + GH.esc(tag) + "</code></div></div>";
    }
  });
};
