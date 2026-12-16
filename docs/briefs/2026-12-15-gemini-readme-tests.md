# Brief: README says how to run the tests
Status: open (start only after the Codex brief is done and merged)
For: Gemini (Antigravity)
Branch: gemini/readme-tests

## Goal
The README has a short "Run the tests" section.

## Context
Read `AGENTS.md` (Session protocol) and the top of `HANDOFF.md` first. Only `README.md` and `HANDOFF.md` change.

## Steps
1. Follow the session protocol: `git pull`, check the lock, make branch `gemini/readme-tests` from `main`, set the lock to IN USE by Gemini, commit and push.
2. In `README.md`, add this section right before "## Where it's going":
   ```
   ## Run the tests
   `npm install` once, then `npm test`. Every line must say PASS.
   ```
3. Commit with the message "README: how to run the tests".
4. Add a HANDOFF.md entry on top and set the lock back to `STATUS: FREE`. Commit and push the branch.

## Done when
- [ ] `git diff main --stat` shows only README.md and HANDOFF.md
- [ ] `npm install && npm test` still passes
- [ ] Branch pushed, lock is FREE

## Out of scope
Anything else. Do not merge.
