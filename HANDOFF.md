Whose turn it is: run the turn command in AGENTS.md with `status`.

# HANDOFF (newest entry on top)

Each entry: date, tool, branch, what got done, what is half-done, exact next step, anything broken, commands to verify.

## 2026-12-16 Claude Code, branch claude/expo-foundation: one folder, one branch, take turns
- Done: Nate wants Claude Code, Codex and Antigravity to take turns in this folder, like Sunrush. `AGENTS.md` now uses one shared turn command in place of the STATUS line and separate branches.
- No app code changed. Older notes below may still mention the STATUS line. Ignore that part.
- Exact next step: the same as in the entry below.

## 2026-12-16 Claude Code, branch claude/expo-foundation
- Decision: Nate chose an Expo rebuild (Expo 58, React Native, TypeScript, Expo Router). The new app lives in `app/`. The live v5 `index.html` at the root is untouched and stays live until the Expo web build is ready to replace it.
- Done (Phase 1, foundation): design tokens (`app/src/theme/tokens.ts`, the only place for colors, type, spacing, radius, motion); shared components (Txt, Press with spring and haptics and 44px minimum, Card, Segmented, Screen, Meter, Loading/Empty/Error states, glass TabBar); data layer (`app/src/data/shred.ts`) that reads the v5 keys unchanged, with 6 tests; five tabs, Today shows real data. CI now typechecks, tests and builds the app.
- Data carry-over: on the web, AsyncStorage reads the same localStorage keys, so the Expo web build at the same URL sees the owner's v5 data. Native (App Store) builds need an export/import step, planned for a later phase.
- Half-done: Meals, Shop, Train and More are placeholders (sub-tabs work, content not moved yet). The app only reads data; logging comes in Phase 2.
- Exact next step: Phase 2 on Nate's OK: move each tab's content and the logging actions over, with saves and the red not-saved toast.
- Broken: nothing known. Not checked on a real iPhone or in Expo Go yet.
- Verify: `cd app && npm install && npm run typecheck && npm test && npm run build`

## 2026-12-14 Claude Code, branch setup/multi-agent
- Done: shared setup so Claude Code, Codex and Gemini can each continue this app: AGENTS.md (rules for all three), CLAUDE.md and GEMINI.md pointers, this lock line, docs/HOW-IT-WORKS.md, docs/DECISIONS.md, docs/briefs/, wider .gitignore and .env.example (names only). The old CLAUDE.md app notes now live in AGENTS.md Part 1, unchanged.
- Half-done: the local pre-push hook that blocks pushes to `main` comes in the next setup step.
- Exact next step: Nate reviews this branch. Merge to `main` only on his OK, then tag it.
- Broken: nothing known.
- Verify: `npm install && npm test`

---

# Earlier notes (before the shared setup)

Read `CLAUDE.md` first.

### Status
- On GitHub with Pages live. Starter prompts 1 to 3 are done (Dec 10, 2026): repo, tests, Graphite redesign. Restore point for the pre-redesign v5: tag `keep-20261210`.
- `index.html` is Shred Plan v5 (about 371 KB, photos and fonts inlined).
- The month's grocery cost in the plan is $219.57.

### What v5 fixed on top of v4 (Nov 2026)
- Local dates, not UTC.
- A loud red toast ("NOT SAVED") when a save fails.
- Remove a logged meal.
- Delete a single weigh-in.
- "Delete last session" for workouts.
- Grocery checks persist (`rck`).
- 16px inputs on phones.
The look was not changed.

### What it does today
Five tabs, each with sub-tabs: Today (Today, Log), Meals (Plan, Recipes, Bank, Prep, Targets), Shop (List, Kitchen, Prices, Storage), Train (Program, Extras), More (Hacks, Tactics, About). Delete-type buttons need two taps.

**Meal prep side**
- Rotating weekly batch-cook menus (Shawarma, Chilli Crisp, Elotes, Steak Bowl, Korean BBQ, Jalapeno Wrap, Saturday treats), with calories and macros per meal.
- Step-by-step prep guide.
- Grocery list with real prices and checkboxes, a pantry list, and price tracking.
- Kitchen tools, storage and freezer times, hacks, month plan and a today view.
- A meal log with custom meals, plus weigh-ins and a body-fat log.

**Workout side**
- A calisthenics program for a pull-up bar, dip bar and floor.
- Push, pull and legs, about 14 to 16 sets per muscle a week, with abs every session and recovery built in.
- Exercise lists with sets, reps and rest targets, plus progressive-overload and science notes.
- A session log with "delete last session".

### Saved data
- `shred5_` keys from `Fs()`: `checks`, `custom`, `freezer`, `month`, `pantry`, `prices`.
- `shred5_` keys from `Ts()`: `rck` (grocery checks), `wo` (workouts), `wt` (weights).
- Older plain keys: `bf_log`, `intro_seen`, `tracker_today`.

### Known gaps and risks
- Built for one person's plan. A new user cannot set their own calories, macros, foods, budget or equipment. This is the biggest blocker to selling it.
- Meal prep and workouts share one file. They may work better as two apps, or one app with two clear halves. Decide after the market research.
- Tests: `npm test` covers every section, the logs, persistence, failed saves and local dates. CI runs them on every push.
- Some ALL CAPS emphasis words remain inside recipe and storage text (left alone under the recipe rule). Recipe emoji still sit in the data but are hidden.
- No account and no sync. Backup is not built yet; add it the same way as Wardrobe and Skincare.

### Next steps
See `docs/PROMPTS.md`, and the vault notes `Projects/Software/App Research/Meal Prep.md` and `Workout.md`.
