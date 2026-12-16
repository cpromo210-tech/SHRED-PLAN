# Brief: README points every AI to AGENTS.md
Status: open
For: Codex
Branch: codex/readme-pointer

## Goal
The README tells anyone building on the app to start with `AGENTS.md`, not `CLAUDE.md`.

## Context
Read `AGENTS.md` (Session protocol) and the top of `HANDOFF.md` first. Only `README.md` and `HANDOFF.md` change. Do not touch `index.html`, tests or anything else.

## Steps
1. Follow the session protocol: check the lock, make branch `codex/readme-pointer` from `main`, set the lock to IN USE by Codex, commit and push.
2. In `README.md`, replace the line that starts with "- Building on it with Claude Code:" with:
   `- Building on it with any AI (Claude Code, Codex or Gemini): start with AGENTS.md, then HANDOFF.md.` (keep the file names in backticks).
3. Commit with the message "README: point every AI to AGENTS.md".
4. Add a HANDOFF.md entry on top and set the lock back to `STATUS: FREE`. Commit and push the branch.

## Done when
- [ ] `git diff main --stat` shows only README.md and HANDOFF.md
- [ ] `npm install && npm test` still passes
- [ ] Branch pushed, lock is FREE

## Out of scope
Any other wording, design or code change. Do not merge.
