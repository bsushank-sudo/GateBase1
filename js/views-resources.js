/* GateBase v2 — views-resources.js: the zero-cost resource library with live links */
window.GH = window.GH || {};

GH.views.resources = function () {
  var html =
    '<div class="page-head"><div><h1>Resources</h1><p>The entire zero-cost stack: one spine per subject, every link live, library books for depth. Coaching: Rs 0.</p></div>' +
    '<span class="chip chip-green" style="padding:8px 14px">Total campaign: Rs 1,000-2,500</span></div>' +

    '<div class="callout mb14"><span class="c-ic">' + GH.icon("info", 16) + '</span><div><b>The rules that make free resources work:</b> one spine per subject (finish it — channel-hopping is procrastination in a productive costume); videos at 1.25-1.5x with a paused pen (attempt every example first); the textbook is for depth, not cover-to-cover; and PYQs on GATE Overflow after every single topic.</div></div>' +

    '<div class="section-title">Per-subject stack — click through, everything opens free</div>';

  /* subject cards from roadmap resources */
  GH.DATA.ROADMAP.filter(function (r) { return r.subjects.length; }).forEach(function (step) {
    html += '<div class="card" style="margin-bottom:14px">' +
      '<div class="card-head"><h2>' + step.title + '</h2><div class="row" style="gap:7px"><span class="chip chip-gray">' + step.phase + '</span><span class="chip chip-accent">' + step.marks + '</span></div></div>' +
      step.resources.map(function (r) {
        return (r.url ? '<a class="res-card" href="' + r.url + '" target="_blank" rel="noopener">' : '<div class="res-card">') +
          '<div class="res-ic">' + GH.icon(r.url ? "external" : "book", 16) + '</div>' +
          '<div class="res-main"><div class="res-name">' + r.name + '</div><div class="res-note">' + r.note + '</div></div>' +
          (r.url ? '<span class="res-go">' + GH.icon("external", 15) + '</span></a>' : '</div>');
      }).join("") + '</div>';
  });

  /* cross-cutting systems */
  html += '<div class="section-title">PYQ system — the curriculum itself</div><div class="grid g2">' +
    GH.DATA.PYQ.sources.map(function (s) {
      return '<a class="card tight" href="' + s.url + '" target="_blank" rel="noopener"><div class="row" style="align-items:flex-start"><div class="res-ic">' + GH.icon("external", 16) + '</div><div><div class="res-name">' + s.name + '</div><div class="res-note" style="margin-top:4px">' + s.detail + '</div></div></div></a>';
    }).join("") + '</div>';

  html += '<div class="section-title">Mock system</div><div class="grid g3">' +
    GH.DATA.PYQ.mockSystem.map(function (m) {
      var card = '<div class="card tight"><div class="res-name">' + m.name + '</div><p style="font-size:12.8px;margin-top:5px">' + m.detail + '</p>';
      if (m.url) card += '<a class="btn btn-ghost btn-sm mt14" style="margin-top:10px" href="' + m.url + '" target="_blank" rel="noopener">Open ' + GH.icon("external", 13) + '</a>';
      return card + '</div>';
    }).join("") + '</div>';

  /* cost ledger */
  html += '<div class="section-title">The cost ledger — family pays zero</div><div class="tbl-wrap"><table class="tbl">' +
    '<tr><th>Item</th><th>Cost</th><th>Why</th></tr>' +
    '<tr><td>Coaching / online course</td><td class="num-cell" style="color:var(--green)"><b>Rs 0</b></td><td style="color:var(--muted)">NPTEL + the free video stack + library books fully replace it</td></tr>' +
    '<tr><td>Study material & question banks</td><td class="num-cell" style="color:var(--green)"><b>Rs 0</b></td><td style="color:var(--muted)">Papers bundled in this app + GATE Overflow + GfG</td></tr>' +
    '<tr><td>GATE 2029 exam fee (SC category)</td><td class="num-cell">~Rs 1,000</td><td style="color:var(--muted)">Women/SC/ST/PwD pay half — verify in the Aug 2028 brochure</td></tr>' +
    '<tr><td>GATE 2030 backup (optional)</td><td class="num-cell">~Rs 1,000</td><td style="color:var(--muted)">Only if the 2029 score is below your target band</td></tr>' +
    '<tr><td>Optional NPTEL certificates</td><td class="num-cell">Rs 500 each</td><td style="color:var(--muted)">SC/ST/PwD half-price; purely optional resume proof</td></tr>' +
    '<tr><td><b>Total campaign</b></td><td class="num-cell"><b>Rs 1,000-2,500</b></td><td style="color:var(--muted)">Across three years; the only mandatory spend is the exam fee</td></tr>' +
    '</table></div>';

  /* official links */
  html += '<div class="section-title">Official links — always these, never coaching ads</div><div class="grid g3">' +
    GH.DATA.OFFICIAL_WATCH.map(function (o) {
      return '<a class="card tight" href="' + o.url + '" target="_blank" rel="noopener"><div class="row" style="align-items:flex-start"><div class="res-ic">' + GH.icon("external", 16) + '</div><div><div class="res-name" style="font-size:13px">' + o.name + '</div><div class="res-note" style="margin-top:4px">' + o.note + '</div></div></div></a>';
    }).join("") + '</div>';

  html += '<div class="section-title">The library is your bookshop</div><div class="card"><p style="font-size:13.5px">Older editions from the MRCE library or Hyderabad\u2019s used-book corridors at <b>Koti / Abids</b> cost nothing — an edition behind is irrelevant for GATE. Borrow list: Let Us C · a DS book (Reema Thareja / Padma Reddy) · Rosen (Discrete) · Morris Mano (Digital) · Hamacher (COA) · Linz (TOC) · Korth (DBMS) · Silberschatz (OS) · Forouzan (CN) · Grewal (Maths). Ask the librarian about the inter-library option for anything missing.</p></div>';
  return html;
};
