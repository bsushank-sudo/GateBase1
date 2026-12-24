# GateBase — GATE 2029 Mission Control

[![Live on Vercel](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white)](https://gatebase-sand.vercel.app)

**Live Site:** https://gatebase-sand.vercel.app

A 100% static study OS for one student's GATE CSE 2029 campaign: dashboard, 16-step roadmap, syllabus tracker, PYQ vault (2016–2026 papers + baked answer keys), the 500 Route strategy module, JNTUH R25 semester command center, parallel-tracks (DevSecOps / scholarships) radar, resources, progress analytics — and an **AI Coach** that answers grounded in your real in-app data.

No build step. No database. No tracking. All progress lives in `localStorage` in your browser (export/import from Settings).

---

## Deploy on Vercel from a private GitHub repo (~3 minutes)

1. **Push this folder to a private GitHub repo** (the `.git` history is already inside if you unzipped `gatebase-github-repo.zip`):

   ```bash
   cd gatebase-repo
   git remote add origin https://github.com/<your-user>/gatebase.git
   git push -u origin main
   ```

   (Create the empty private repo first at github.com/new — no README, no license.)

2. **Import on Vercel:** vercel.com → *Add New… → Project* → import the `gatebase` repo → **Deploy**. No framework preset needed — Vercel auto-detects a static site; `vercel.json` and `api/assistant.js` are picked up automatically.

3. That's it. Your private URL is live (`https://<project>.vercel.app`). Private repos work fine on the free **Hobby** plan.

> Every later `git push` to `main` auto-deploys. Change the cache-bust `?v=` numbers in `index.html` when you want all visitors to get fresh JS/CSS immediately.

## Optional: turn on "GateBase Cloud" (server-side AI, key stays secret)

The app's *GateBase Cloud* provider posts to `/api/assistant` (the Vercel function in `api/`). Out of the box it replies with guidance. To make it a real tutor without exposing a key in browser JS, set these in **Project → Settings → Environment Variables**:

| Variable | Example |
|---|---|
| `GATEBASE_AI_BASE_URL` | `https://generativelanguage.googleapis.com/v1beta/openai` (or `https://api.openrouter.ai/api/v1`) |
| `GATEBASE_AI_KEY` | your secret key — never committed to the repo |
| `GATEBASE_AI_MODEL` | `gemini-2.0-flash`, `gpt-4o-mini`, … |

Redeploy once and the provider answers in full study-note style.

You can equally skip this entirely: the AI Coach also works with **local models** (Ollama, LM Studio, llama.cpp, Jan, GPT4All, KoboldCpp, vLLM — auto-discovered, no hosting needed) or **your own cloud key** (Gemini / OpenAI / OpenRouter / Groq / DeepSeek / Mistral / xAI / Claude) stored only in your browser.

## Run locally (no hosting at all)

- Double-click `index.html`, or
- `START-HERE-WINDOWS.bat` / `START-HERE-MAC.command` / `START-HERE-LINUX.sh`
- To use a local Ollama from the browser: quit the Ollama tray app and run `OLLAMA_ORIGINS=* ollama serve`, then *Connect AI → Find local AI automatically*. `START-AI-*` launchers do all of this for you.

## Layout

```
index.html            the app shell (nav, drawers, modals)
style.css             design system, light + dark, mobile pass (v2.6)
manifest.webmanifest  installable app manifest + icons/
js/                   data (core/plan/jntuh/route500/opps/questions…) + views + llm client
pyq/                  GATE CSE papers 2016–2026 (S1/S2 where split)
api/assistant.js      Vercel serverless function — GateBase Cloud provider
vercel.json           cache headers + function config
```

## Notes

- Your API keys (if you paste any into the app) live in `localStorage` on your device only — never in this repo.
- All personal study state is per-browser; use Settings → Export to move devices.
