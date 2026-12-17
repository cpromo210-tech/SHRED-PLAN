# AGENTS.md: Shred Plan

Rules for every AI tool here: Claude Code, Codex and Antigravity (Gemini). Codex and Antigravity read this file automatically; Claude Code and Gemini also get a pointer in CLAUDE.md and GEMINI.md. Keep this file under 20 KB.

# Part 1: this app

## App notes (moved here from the old CLAUDE.md)

A fat-loss plan in one app: rotating batch-cook meal prep with macros and a priced grocery list, plus a calisthenics push, pull and legs program, with meal, weigh-in and workout logs.

- Live: https://cpromo210-tech.github.io/SHRED-PLAN/
- Owner: Nate (cpromo210-tech). It was built for his own cut. The Graphite redesign shipped Dec 10, 2026: five tabs (Today, Meals, Shop, Train, More) with sub-tabs. The tab router is the `ROUTE` table near the end of `index.html`.
- Read `HANDOFF.md` next for the current state, then `docs/DIRECTION.md` for where the app is going. DIRECTION wins where they differ.
- Shred is ONE app: meal prep and workouts together. Never split it, even if an older note suggests it (owner's decision, Dec 10, 2026).
- Long-term goal: anyone answers a short interview and gets their own meals, grocery list, cost and workouts. Built to sell on the App Store and Google Play. Market research is in the owner's vault: `Projects/Software/App Research/Meal Prep.md`, `Workout.md` and `00 Summary.md`.

### Recipes and the cookbook
The owner will upload a cookbook as the source library for more recipes. Until then, keep every current recipe, price, macro and exercise. Bug fixes, tests, the redesign and the data model are fine. When recipes are added, follow the copyright rule in `docs/DIRECTION.md`: no photos, no stories or headnotes, and every instruction rewritten in our own words.

### Saved data: never break it
- localStorage keys use the prefix `shred5` (`FV` and `TV` in the code are both `'shred5'`, as `shred5_<key>`). Three older plain keys are also used: `bf_log`, `intro_seen`, `tracker_today`.
- The grocery checklist state persists as `shred5_rck`.
- Do not rename any of these. Migrate old shapes if a field changes.

### Test
`npm install` once, then `npm test` (jsdom, `tests/app.test.js`). GitHub Actions runs it on every push. The tests seed old saved data and run the clock at 9:30 pm Texas time to catch UTC date bugs.

### Hard rules (every change)
1. The app is one self-contained file: `index.html` at the repo root. No build step, no external scripts except the Google Fonts link. It must work offline.
2. Never rename the localStorage prefix (see "Saved data" below). The owner's real data lives under it on his iPhone. Changing it wipes his app.
3. Never use `confirm()`, `alert()` or `prompt()`. iOS home-screen apps block them. Use two-tap in-page confirms and the toast with Undo.
4. Save on every change. If a save fails (storage full), show a loud red toast. Never fail silently.
5. Dates are local: build `YYYY-MM-DD` from `getFullYear/getMonth/getDate`. Never `toISOString()` (it gives the wrong day at night in Texas).
6. Inputs are 16px or larger so iPhone does not zoom.
7. Copy: plain words, sentence case, short active sentences. No em dashes, no en dashes, no middle dots, no emoji icons. Icons are inline lucide SVG paths.
8. Click handling is delegated through `data-a="action"` attributes. No inline `onclick`.
9. Never remove a feature the app already has unless the owner says so.
10. Any change to how it looks: take 390x844 screenshots (Playwright, deviceScaleFactor 2) and show the owner BEFORE shipping.
11. Run the tests before saying something works. Add a test for every new feature.
12. Never touch anything ADMT (the ADMT vault, admt-* repos, ADMT data).
13. Ask the owner before anything that costs money, creates an account, or changes DNS or settings.

### How to work and ship
- Work on a branch. Commit to `main` only when the owner says "ship".
- Before shipping, tag the current live version so it can be restored: `git tag keep-YYYYMMDD && git push origin --tags`.
- GitHub Pages publishes `index.html` from `main` within about a minute. The URL never changes, so the owner's Home Screen icon keeps working.
- After every ship, give the owner the live link and tell him to pull down to refresh once.
- Commit messages: short, what changed and why.

### Design system: Graphite (approved Nov 2026)
True black, graphite cards, one sand accent. Hanken Grotesk (Google Fonts, system fallback).
```
--bg:#000; --card:#131313; --card2:#1C1C1C; --line:#1F1F1F; --line2:#2E2E2E;
--txt:#F4F2EE; --mid:#8F8B84; --dim:#55524D; --sand:#DCC7A3; --ink:#16130E;
--warn:#E0A458; --bad:#E5675B
```
Cards: radius 22px, 1px border. Header: a small muted line, then a 28px sentence headline with a muted second line. Floating pill tab bar at the bottom (active tab is a light pill with icon and label; others icon only). Segmented pill controls. Minimum font 12px. Safe-area insets, theme-color and apple-mobile-web-app metas, `prefers-reduced-motion`, `:focus-visible`.
The owner's taste: professional, not cartoony, not "AI looking", likes black. Look at popular real apps for reference, not templates.

Where these app notes say "commit to main when the owner says ship", read it as: merge to `main` only on Nate's OK, after review.

# Part 2: rules shared by every repo

## Hard rules (these win over anything else in this file)
- No secrets in code. Keys, tokens and passwords live in Cloudflare or GitHub secrets, or in a local `.env` that git ignores. `.env.example` lists names only.
- Never commit to `main`. Work on a branch.
- Never deploy, publish or merge without Nate's OK.
- No real personal or patient data in files, tests or screenshots. Use made-up sample data.
- Don't delete files you didn't create without asking.
- Don't upgrade or add dependencies without saying why.
- Never force-push, and never rewrite history on a branch someone else uses.
- Plain words and short sentences in anything Nate reads. No em dashes.

## Session protocol
Claude Code, Codex and Antigravity (Gemini) all open this same folder and work on the same branch, one at a time. Use your own name below: `claude`, `codex` or `gemini`. Reading and reviewing need no turn. Run the commands from the top folder of this project.

Start, before any edit:
1. `node ../../Documents/Codex/SharedTools/project-turn.mjs start codex`. If it is refused, stop and tell Nate who has the turn. Never break a lock.
2. `git status`, then `git pull`. Unfinished changes you did not make belong to the last tool. Ask Nate before touching them.
3. Read the top entry of `HANDOFF.md`, and the brief in `docs/briefs/` if there is one.
4. Stay on the branch that is checked out, and do not make a second copy of the folder. Only if it is on `main`, make `work/<task>` and leave the folder on it.

Finish, every time, even if usage is about to run out:
1. Run the tests. Say so plainly if something fails.
2. Add a `HANDOFF.md` entry on top: date, tool, branch, what got done, what is half-done, exact next step, anything broken, commands to verify.
3. Commit only your own files, in small commits with clear messages. Push the branch. Never push `main`.
4. `node ../../Documents/Codex/SharedTools/project-turn.mjs finish codex`

If a tool stopped without finishing, Nate reopens that tool and asks it to finish its turn. Cloud tools cannot see the turn: there, use your own branch and open a pull request.

## Who does what
- **Claude Code:** plans, architecture, tricky bugs, security, writes the briefs, reviews and merges.
- **Codex:** well-defined coding tasks from a brief, plus tests and refactors.
- **Antigravity / Gemini:** bulk work from a brief: screens built from a spec, copy, docs, research, simple fixes.
- Every non-Claude change gets reviewed before it merges to `main`, by Claude Code or by a different tool than the one that wrote it.

## Versions and rollback
- `main` is the version that works. Work merges only after review, and only on Nate's OK.
- Before each merge to `main`, tag it: `git tag -a vYYYY.MM.DD-<short-name> -m "<what changed>"`, then push the tag.
- `v0-original` marks the starting point (2026-12-14).
- Undo a bad merge with `git revert <commit>` (safe, keeps history). Look at any saved version with `git checkout <tag>`.
- This laptop blocks pushes to `main` (a pre-push hook in each repo). When Nate has OK'd a merge: `ALLOW_MAIN_PUSH=1 git push origin main`. Never use that for anything else.
- Cloud tools are not covered by the laptop block, so in the cloud: push your branch and open a pull request. Never push to `main`.
