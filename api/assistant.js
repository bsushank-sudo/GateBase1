// GateBase Cloud — Vercel serverless function (same contract as the preview's /api/assistant).
// POST { messages:[{role,content}], mode:"gate"|"jntuh"|"both" }  ->  { reply }
// GET (health check used by the app's "Test")                     ->  { ok:true }
//
// The AI key NEVER ships with the repo. If you want the "GateBase Cloud"
// provider to answer on your deployment, set these env vars on Vercel
// (Project → Settings → Environment Variables):
//   GATEBASE_AI_BASE_URL  e.g. https://generativelanguage.googleapis.com/v1beta/openai
//                          or https://api.openrouter.ai/api/v1  (anything OpenAI-compatible)
//   GATEBASE_AI_KEY       your secret key (stays server-side)
//   GATEBASE_AI_MODEL     e.g. gemini-2.0-flash / gpt-4o-mini / any model id
// Without them the function answers with a friendly explanation and the app's
// offline brain + your own local/cloud providers keep working.

const BASE_PROMPT = `You are the AI Tutor inside "GATE 2029 Mission Control" - a personal study app for a first-year B.Tech CSE student (2026-2030 batch, MRCE Hyderabad, SC category, low-income family, zero-budget constraint).

Critical context you must respect:
- Target: GATE CSE February 2029 - the student's first ELIGIBLE attempt (GATE requires 3rd year+; a Feb 2028 attempt is NOT possible; instead the real GATE 2028 paper is solved at home in May 2028 as a diagnostic).
- Goal: "foolproof prepared by 6th semester" = syllabus 100% complete by 15 Dec 2028, every subject PYQ test at 65%+, 12-15 mocks in Jan 2029, final mocks scoring 55-65.
- Targets (SC category): floor 45-50, working 60-65, stretch 70+ raw marks.
- Study order (dependency-driven): C Programming (Sem 1) -> Data Structures + Digital Logic + Discrete (Sem 2) -> Algorithms + COA + Maths trio (2027) -> TOC + DBMS (Sem 4) -> OS + CN (mid-2028) -> Compiler (Sem 5). Aptitude: 20 min daily from Sem 1.
- Resources are strictly zero-cost: NPTEL/SWAYAM, Gate Smashers & Neso Academy (YouTube), GATE Overflow for PYQs, library textbooks. Never recommend paid courses or paid test series.
- Parallel track: DevSecOps fresher skills (Linux, Python, networking) scheduled around GATE with a hard taper - full pause Jan-Feb 2029, resume March 2029. Scholarships (MEXT Japan, GKS Korea, DAAD Germany) are filed AFTER GATE results (MEXT: Apr-Jun 2029).
- Backup: GATE Feb 2030 (8th sem) is a structural revision-cycle backup.
- JNTUH R25: 8-9 CGPA target via repeated models + unit-wise important topics (40 CIE + 60 SEE, best-2-of-3 with CBT, either-or in SEE).`;

function systemFor(mode) {
  const style = `ANSWER STYLE - write like top-tier study notes, not a chat snippet:
- Open with a one-line direct answer, then develop it properly.
- Structure with short markdown headings, bold key terms, bullet lists, tables when comparing, and worked examples with numbers.
- For concepts: definition, intuition, a tiny worked example, how GATE frames it as a question, and the classic trap.
- Thorough beats terse: a good answer is 250-700 words. Never a bare 2-5 line reply. Never pad - every line must teach.
- End complex answers with a 1-line takeaway or a check-question.`;
  if (mode === "jntuh")
    return `${BASE_PROMPT}\n${style}\nFOCUS MODE: JNTUH semesters - R25 pattern, repeated models, unit-wise important topics, 8-9 CGPA. If the question is clearly GATE, answer briefly and note the GATE mode toggle.`;
  if (mode === "both")
    return `${BASE_PROMPT}\n${style}\nFOCUS MODE: both, GATE first - semester answers should respect the GATE calendar (hard pause Jan-Feb 2029).`;
  return `${BASE_PROMPT}\n${style}\nFOCUS MODE: GATE CSE 2029. If the question is clearly about semester exams/CGPA, answer briefly and note the JNTUH toggle exists.`;
}

const NOT_CONFIGURED = `**The site's shared server brain isn't configured on this deployment.**

This is the built-in "GateBase Cloud" provider. On the hosted preview it answers out of the box; on a private deployment the site owner enables it with three environment variables on Vercel (\`GATEBASE_AI_BASE_URL\`, \`GATEBASE_AI_KEY\`, \`GATEBASE_AI_MODEL\`) — see the repo README.

You don't need it, though. Two better options in the top bar:

- **Local AI (free, private)** — press *Connect AI* → *Ollama*. Runs on your own machine; nothing leaves it.
- **Your own cloud key** — *Connect AI* → *Google Gemini* (free tier) / OpenRouter / Groq. The key is stored only in your browser.

The offline brain keeps answering either way — grounded in your real GateBase data.`;

module.exports = async (req, res) => {
  // health check used by the app's connect "Test"
  if (req.method === "GET") return res.status(200).json({ ok: true });

  if (req.method !== "POST")
    return res.status(405).json({ error: "Use POST" });

  let body = {};
  try { body = req.body || {}; } catch (_) { /* keep {} */ }
  const messages = Array.isArray(body && body.messages) ? body.messages : [];
  const mode = typeof (body && body.mode) === "string" ? body.mode : "gate";

  const base = process.env.GATEBASE_AI_BASE_URL;
  const key = process.env.GATEBASE_AI_KEY;
  const model = process.env.GATEBASE_AI_MODEL;

  if (!base || !key) return res.status(200).json({ reply: NOT_CONFIGURED });
  if (!messages.length)
    return res.status(400).json({ error: "No messages provided" });

  try {
    const r = await fetch(base.replace(/\/$/, "") + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: model || "gemini-2.0-flash",
        messages: [
          { role: "system", content: systemFor(mode) },
          ...messages.slice(-12).map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, 4000),
          })),
        ],
        temperature: 0.6,
        max_tokens: 1600,
      }),
    });
    if (!r.ok) {
      const t = await r.text().catch(() => "");
      return res.status(502).json({ error: "Upstream " + r.status + (t ? " — " + t.slice(0, 200) : "") });
    }
    const j = await r.json();
    const reply = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!reply) return res.status(502).json({ error: "Empty completion" });
    return res.status(200).json({ reply });
  } catch (err) {
    return res
      .status(502)
      .json({ error: (err && err.message) || "AI service unavailable" });
  }
};
