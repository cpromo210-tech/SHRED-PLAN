# Handoff: where Shred Plan stands (December 2026)

Read `CLAUDE.md` first.

## Status
- On GitHub with Pages live. Starter prompts 1 to 3 are done (Dec 10, 2026): repo, tests, Graphite redesign. Restore point for the pre-redesign v5: tag `keep-20261210`.
- `index.html` is Shred Plan v5 (about 371 KB, photos and fonts inlined).
- The month's grocery cost in the plan is $219.57.

## What v5 fixed on top of v4 (Nov 2026)
- Local dates, not UTC.
- A loud red toast ("NOT SAVED") when a save fails.
- Remove a logged meal.
- Delete a single weigh-in.
- "Delete last session" for workouts.
- Grocery checks persist (`rck`).
- 16px inputs on phones.
The look was not changed.

## What it does today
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

## Saved data
- `shred5_` keys from `Fs()`: `checks`, `custom`, `freezer`, `month`, `pantry`, `prices`.
- `shred5_` keys from `Ts()`: `rck` (grocery checks), `wo` (workouts), `wt` (weights).
- Older plain keys: `bf_log`, `intro_seen`, `tracker_today`.

## Known gaps and risks
- Built for one person's plan. A new user cannot set their own calories, macros, foods, budget or equipment. This is the biggest blocker to selling it.
- Meal prep and workouts share one file. They may work better as two apps, or one app with two clear halves. Decide after the market research.
- Tests: `npm test` covers every section, the logs, persistence, failed saves and local dates. CI runs them on every push.
- Some ALL CAPS emphasis words remain inside recipe and storage text (left alone under the recipe rule). Recipe emoji still sit in the data but are hidden.
- No account and no sync. Backup is not built yet; add it the same way as Wardrobe and Skincare.

## Next steps
See `docs/PROMPTS.md`, and the vault notes `Projects/Software/App Research/Meal Prep.md` and `Workout.md`.
