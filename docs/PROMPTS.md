# Starter prompts for Claude Code: Shred Plan

Paste these one at a time into Claude Code on your laptop. Each one ends with you approving. Nothing ships until you say "ship".

Live link: https://cpromo210-tech.github.io/SHRED-PLAN/

## 1. Put it on GitHub and make it live
```
The Shred Plan app (meal prep plus workouts) is in my vault at Desktop/Vaults/NIWSOL/02-Projects/Software/Shred Plan. It holds index.html (Shred Plan v5), CLAUDE.md, HANDOFF.md, README.md and docs/PROMPTS.md. 1) Create a new public GitHub repo cpromo210-tech/SHRED-PLAN. Ask me first if you need me to log in. 2) Copy those files into it, add an empty .nojekyll, commit and push to main. 3) Turn on GitHub Pages from main, root folder. 4) Wait for the Pages build, open https://cpromo210-tech.github.io/SHRED-PLAN/ and screenshot it to prove it loads. 5) Give me the link. Do not change index.html.
```

## 2. Add tests, then fix only what they prove broken
```
Read CLAUDE.md and HANDOFF.md in SHRED-PLAN. Work on a branch. Add package.json (jsdom), tests/app.test.js and a GitHub Actions workflow that runs npm test on every push, set up the same way as the Wardrobe- and SKINCARE repos. Cover: every tab renders with zero console errors, the meal log adds and removes, weigh-ins add and delete, delete last session, grocery checkboxes persist after reload, a failed save shows the red warning, and dates are local. Keep the shred5 keys and seed old data in the tests. Run the tests, then fix only what they show is broken. Report what you found. Do not ship until I say ship.
```

## 3. Redesign in Graphite (preview first)
```
Read CLAUDE.md, HANDOFF.md and the vault notes Projects/Software/App Research/Meal Prep.md and Workout.md. Work on a branch. Redesign Shred Plan in the Graphite design system in CLAUDE.md (same as the live Skincare and Wardrobe apps), keeping every feature, every recipe and every price, and every shred5 saved key. Merge the 12 nav buttons into at most five tabs (for example Today, Meals, Shop, Train, More), with sub-sections inside. No emoji icons, no em dashes. Take 390x844 screenshots of every tab and show me before changing anything else. Do not ship until I say ship.
```

