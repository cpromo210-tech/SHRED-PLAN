# How Shred Plan works (plain English)

For Nate. Updated whenever the way the app works changes.

Shred Plan is one web page, `index.html`: meal prep with macros and a priced grocery list, plus a push, pull and legs workout plan, with logs.

- **Where your data lives:** only on your phone, in the browser's storage. Nothing is sent anywhere.
- **How it goes live:** when `main` changes on GitHub, GitHub Pages publishes it at https://cpromo210-tech.github.io/SHRED-PLAN/ within about a minute.
- **What each folder does:** `index.html` is the whole app (the tab router is the `ROUTE` table near the end). `tests/` checks it. `docs/` holds the plans.

## How the AIs share this repo
- Three tools can work here: Claude Code, Codex and Antigravity (Gemini). Each one reads `AGENTS.md` first.
- `HANDOFF.md` is the baton. Its first line says whether someone is working (`STATUS: IN USE ...`) or not (`STATUS: FREE`). The newest note is on top and always says the exact next step.
- Each tool works on its own branch (`claude/...`, `codex/...`, `gemini/...`). `main` only changes when you say OK.
- Every saved version before a merge gets a tag like `v2026.12.14-short-name`. `v0-original` is where everything started.
